// Checks the question files of NEW trades (public/trades/<trade_id>/questions.json) against CLAUDE.md.
// Locked categories are never checked.
//   npm run validate-questions               all new trades that have a file
//   npm run validate-questions -- 37 4       only these trades
//   npm run validate-questions -- 37 --done  if it passes, mark it "done" in progress.csv (this publishes it)
import fs from 'node:fs';
import path from 'node:path';
import { importDir, readCsv, readTradeFile, root, tradeFile, tradesDir } from './exam-catalog.mjs';

const MIN_QUESTIONS = 100;
const QUESTION_WORDS = [70, 80];
const OPTION_WORDS = [20, 40];
const MAX_OPTION_GAP = 3;
const MAX_POSITION_GAP = 2; // most-used minus least-used correct position
const NEAR_DUPLICATE = 0.5; // share of three-word runs two questions have in common
const MIX = { safety: 20, problem: 25, task: 20, tools: 15, picture: 20 }; // per 100 questions

const args = process.argv.slice(2);
const markDone = args.includes('--done');
const progress = readCsv('progress.csv');
const locked = new Set(progress.filter((p) => p.status === 'locked').map((p) => p.trade_id));
const asked = args.filter((a) => !a.startsWith('--'));
const ids = asked.length
  ? asked
  : fs.existsSync(tradesDir)
    ? fs.readdirSync(tradesDir).filter((id) => fs.existsSync(tradeFile(id)))
    : [];

// A word is anything between spaces that has a letter or digit, so a lone dash is not counted.
const words = (text) => String(text).normalize('NFC').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
const plain = (text) => words(text).map((w) => w.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, ''));

function shingles(text) {
  const list = plain(text);
  return new Set(list.slice(0, -2).map((_, i) => list.slice(i, i + 3).join(' ')));
}

function similarity(a, b) {
  let shared = 0;
  for (const item of a) if (b.has(item)) shared += 1;
  return shared / (a.size + b.size - shared || 1);
}

const isPng = (file) => fs.readFileSync(file).subarray(0, 8).toString('hex') === '89504e470d0a1a0a';

function check(id, credits) {
  const errors = [];
  const warnings = [];
  const row = progress.find((p) => p.trade_id === id);
  if (!row) return { errors: [`trade ${id} is not in progress.csv`], warnings };
  if (locked.has(id)) return { errors: [`trade ${id} is locked: it already has questions and must not get a new file`], warnings };
  if (!fs.existsSync(tradeFile(id))) return { errors: [`no file at ${path.relative(root, tradeFile(id))}`], warnings };

  let data;
  try {
    data = readTradeFile(id);
  } catch (error) {
    return { errors: [`the file is not valid JSON: ${error.message}`], warnings };
  }
  for (const key of ['title', 'headerTitle', 'description']) if (!data[key]) errors.push(`"${key}" is missing`);
  const questions = Array.isArray(data.questions) ? data.questions : [];
  if (questions.length < MIN_QUESTIONS) errors.push(`${questions.length} questions, at least ${MIN_QUESTIONS} needed`);

  const positions = [0, 0, 0, 0];
  const topics = {};
  const seen = [];
  let pictures = 0;

  questions.forEach((q, index) => {
    const at = `Q${index + 1}`;
    if (typeof q?.question !== 'string') {
      errors.push(`${at}: "question" is missing`);
      return;
    }
    const length = words(q.question).length;
    if (length < QUESTION_WORDS[0] || length > QUESTION_WORDS[1]) {
      errors.push(`${at}: question has ${length} words, must be ${QUESTION_WORDS.join('-')}`);
    }

    const options = Array.isArray(q.options) ? q.options : [];
    if (options.length !== 4) errors.push(`${at}: ${options.length} options, must be 4`);
    const lengths = options.map((option) => words(option).length);
    lengths.forEach((n, i) => {
      if (n < OPTION_WORDS[0] || n > OPTION_WORDS[1]) {
        errors.push(`${at}: option ${i + 1} has ${n} words, must be ${OPTION_WORDS.join('-')}`);
      }
    });
    if (lengths.length && Math.max(...lengths) - Math.min(...lengths) > MAX_OPTION_GAP) {
      errors.push(`${at}: option lengths ${lengths.join('/')} differ by more than ${MAX_OPTION_GAP} words`);
    }
    if (new Set(options.map((option) => plain(option).join(' '))).size !== options.length) {
      errors.push(`${at}: two options are the same`);
    }
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= options.length) {
      errors.push(`${at}: answer ${JSON.stringify(q.answer)} is not one of the options (use 0 to 3)`);
    } else if (q.answer < 4) positions[q.answer] += 1;

    const own = shingles(q.question);
    seen.forEach((other, i) => {
      const score = similarity(own, other);
      if (score >= NEAR_DUPLICATE) errors.push(`${at}: ${Math.round(score * 100)}% the same as Q${i + 1}`);
    });
    seen.push(own);

    topics[q.topic] = (topics[q.topic] ?? 0) + 1;
    if (q.image) {
      pictures += 1;
      const prefix = `/trades/${id}/`;
      const name = String(q.image).slice(prefix.length);
      const file = path.join(tradesDir, id, name);
      if (!String(q.image).startsWith(prefix) || !/^img-\d+\.png$/.test(name)) {
        errors.push(`${at}: image must look like ${prefix}img-001.png, not ${q.image}`);
      } else if (!fs.existsSync(file)) errors.push(`${at}: image file ${name} is missing`);
      else {
        if (!isPng(file)) errors.push(`${at}: ${name} is not a real PNG`);
        else if (fs.readFileSync(file).readUInt32BE(16) > 800) warnings.push(`${at}: ${name} is wider than 800 px`);
        if (fs.statSync(file).size > 160 * 1024) warnings.push(`${at}: ${name} is larger than about 150 KB`);
        if (!credits.has(`${id}/${name}`)) warnings.push(`${at}: ${name} is not in image-credits.csv`);
      }
    }
  });

  if (Math.max(...positions) - Math.min(...positions) > MAX_POSITION_GAP) {
    errors.push(`correct answers are not spread evenly over the 4 positions: ${positions.join('/')}`);
  }
  for (const [topic, share] of Object.entries(MIX)) {
    const wanted = Math.round((share * questions.length) / 100);
    if (Math.abs((topics[topic] ?? 0) - wanted) > 3) {
      warnings.push(`topic "${topic}": ${topics[topic] ?? 0} questions, about ${wanted} wanted`);
    }
  }
  return { errors, warnings, questions: questions.length, pictures };
}

function saveProgress(id, result) {
  const file = path.join(importDir, 'progress.csv');
  const lines = fs.readFileSync(file, 'utf8').split('\n').map((line) => {
    if (!line.startsWith(`${id},`)) return line;
    const name = progress.find((p) => p.trade_id === id).trade_name;
    return [id, name, 'done', result.questions, result.pictures].join(',');
  });
  fs.writeFileSync(file, lines.join('\n'));
}

if (ids.length === 0) console.log('No new trade files yet, nothing to check.');
const credits = new Set(readCsv('image-credits.csv').map((c) => `${c.trade_id}/${c.file}`));
let failed = false;
for (const id of ids) {
  const result = check(id, credits);
  const name = progress.find((p) => p.trade_id === id)?.trade_name ?? '';
  console.log(`${result.errors.length ? 'FAIL' : 'PASS'}  ${id} ${name}`);
  result.errors.forEach((e) => console.log(`  error: ${e}`));
  result.warnings.forEach((w) => console.log(`  warning: ${w}`));
  if (result.errors.length) failed = true;
  else if (markDone) {
    saveProgress(id, result);
    console.log('  marked "done" in progress.csv');
  }
}
process.exitCode = failed ? 1 : 0;
