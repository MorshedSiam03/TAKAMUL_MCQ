// Makes the files for SVTC admin > MCQ Exams > Import from the finished trades in public/trades.
//   node scripts/export-trades-for-svtc.mjs
// Writes mcq-upload/svtc-import-1.json, -2.json, ... The import accepts at most 10 MB at a time.
// The section ids are the exam ids of the site, so the SVTC version takes the place of the file (src/lib/useCategories.js).
import fs from 'node:fs';
import path from 'node:path';
import { buildCatalog, readTradeFile, root } from './exam-catalog.mjs';

const MAX_BYTES = 6_000_000;

const sections = buildCatalog().trades.map(({ id, tradeId, title, headerTitle, description, image, questionCount }) => ({
  id, title, headerTitle, description, image, imageAlt: title, icon: '', questionCount,
  questions: readTradeFile(tradeId).questions.map(({ question, options, answer, image: picture, imageAlt }) => ({
    question, options, answer, ...(picture && { image: picture, imageAlt }),
  })),
}));

const parts = [];
let size = Infinity;
for (const section of sections) {
  const bytes = Buffer.byteLength(JSON.stringify(section));
  if (size + bytes > MAX_BYTES) {
    parts.push([]);
    size = 0;
  }
  parts.at(-1).push(section);
  size += bytes;
}
parts.forEach((part, i) => {
  const file = path.join(root, 'mcq-upload', `svtc-import-${i + 1}.json`);
  fs.writeFileSync(file, `${JSON.stringify({ sections: part })}\n`);
  console.log(`${path.relative(root, file)}: ${part.length} exams, ${(fs.statSync(file).size / 1e6).toFixed(1)} MB`);
});
