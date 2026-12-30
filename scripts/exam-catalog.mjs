// Reads the lists in data-import and the published trade files. Used by vite.config.js (to build the
// site's search and exam list) and by scripts/validate-questions.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('..', import.meta.url));
export const importDir = path.join(root, 'data-import');
export const tradesDir = path.join(root, 'public', 'trades');
export const tradeFile = (id) => path.join(tradesDir, String(id), 'questions.json');

const readText = (file) => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');

export function readCsv(name) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const text = readText(path.join(importDir, name));
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n') {
      rows.push([...row, cell]);
      row = [];
      cell = '';
    } else if (ch !== '\r') cell += ch;
  }
  if (cell || row.length) rows.push([...row, cell]);

  const [header, ...body] = rows.filter((r) => r.some((c) => c.trim()));
  return body.map((r) => Object.fromEntries(header.map((key, i) => [key.trim(), (r[i] ?? '').trim()])));
}

export const readTradeFile = (id) => JSON.parse(readText(tradeFile(id)));

/**
 * trades: new trades that are finished (status "done" in progress.csv and a question file on disk).
 * occupations: [english, bangla, exam ids to try in order]. An id is a category id or "trade-<id>".
 */
export function buildCatalog() {
  const links = readCsv('category-links.csv');
  const byTrade = new Map(links.filter((l) => l.trade_id).map((l) => [l.trade_id, l.category_id]));
  const byOccupation = new Map(
    links.flatMap((l) => l.occupation_nos.split(' ').filter(Boolean).map((no) => [no, l.category_id])),
  );
  const tradeOf = new Map(readCsv('occupation-trade-map.csv').map((m) => [m.no, m.trade_id]));

  const trades = readCsv('progress.csv')
    .filter((p) => p.status === 'done' && fs.existsSync(tradeFile(p.trade_id)))
    .map((p) => {
      const { questions, ...info } = readTradeFile(p.trade_id);
      return {
        id: `trade-${p.trade_id}`,
        tradeId: p.trade_id,
        title: info.title || p.trade_name,
        headerTitle: info.headerTitle || p.trade_name,
        description: info.description || '',
        image: info.image || '/icon.svg',
        questionCount: info.questionCount || 15,
        totalQuestions: questions.length,
      };
    });

  // Occupations that show the exam of their trade under their own name (exam-names.csv).
  const ownNames = readCsv('exam-names.csv').flatMap((n) => {
    const trade = trades.find((t) => t.tradeId === tradeOf.get(n.occupation_no));
    if (!trade) return [];
    return [{ ...trade, id: `occupation-${n.occupation_no}`, title: n.title, headerTitle: n.header_title, description: n.description }];
  });
  const ownIds = new Set(ownNames.map((n) => n.id));

  const occupations = readCsv('occupations.csv').map((o) => {
    const tradeId = tradeOf.get(o.no);
    const own = `occupation-${o.no}`;
    const exams = [ownIds.has(own) && own, byOccupation.get(o.no), byTrade.get(tradeId) ?? `trade-${tradeId}`].filter(Boolean);
    return [o.english_name, o.bangla_name, [...new Set(exams)]];
  });

  // Exams already imported into SVTC (svtc-exams.csv): hiding or deleting one there also takes it off the site.
  const inSvtc = new Set(readCsv('svtc-exams.csv').map((e) => e.exam_id));
  const exams = [...trades, ...ownNames].map((t) => ({ ...t, inSvtc: inSvtc.has(t.id) }));

  return { trades: exams, occupations };
}
