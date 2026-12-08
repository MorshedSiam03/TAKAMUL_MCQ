// Builds one file with every exam section and its questions, for the SVTC admin panel's
// "Import" button (Admin → MCQ Exams → Import). Run once to move the question banks online:
//   node scripts/export-for-svtc.mjs            -> mcq-export.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dataDir = path.join(root, 'src', 'data');
const BOM = String.fromCharCode(0xfeff);
const readJson = (file) => {
  const text = fs.readFileSync(file, 'utf8');
  return JSON.parse(text.startsWith(BOM) ? text.slice(1) : text);
};

const categories = readJson(path.join(dataDir, 'categories.json'));
const sections = categories.map(({ questionFile, ...category }) => ({
  ...category,
  questions: readJson(path.join(dataDir, questionFile)),
}));

const out = path.join(root, process.argv[2] || 'mcq-export.json');
fs.writeFileSync(out, JSON.stringify({ sections }));
const total = sections.reduce((n, s) => n + s.questions.length, 0);
console.log(`Wrote ${sections.length} sections, ${total} questions -> ${out} (${(fs.statSync(out).size / 1024 / 1024).toFixed(2)} MB)`);
