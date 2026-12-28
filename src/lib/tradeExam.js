import { TRADE_CACHE } from './tradeCache';

const loaded = new Map();

const openCache = async () => ('caches' in window ? caches.open(TRADE_CACHE).catch(() => null) : null);

const isQuestion = (q) =>
  q && typeof q.question === 'string' && Array.isArray(q.options) && Number.isInteger(q.answer) && q.answer in q.options;

async function readQuestions(response) {
  const { questions } = await response.json();
  if (!Array.isArray(questions) || questions.length === 0 || !questions.every(isQuestion)) {
    throw new Error('The question file is not valid');
  }
  return questions;
}

async function savePictures(cache, questions) {
  const urls = [...new Set(questions.map((q) => q.image).filter(Boolean))];
  await Promise.all(
    urls.map(async (url) => {
      try {
        const response = await fetch(url, { cache: 'no-cache' });
        if (response.ok && response.headers.get('content-type')?.startsWith('image/')) await cache.put(url, response);
      } catch {
        // Offline or interrupted: it is tried again the next time this exam is opened.
      }
    }),
  );
}

/** Loads one trade's questions the first time its exam opens. Uses the saved copy when the network fails. */
export async function loadTradeQuestions(tradeId) {
  if (loaded.has(tradeId)) return loaded.get(tradeId);

  const url = `/trades/${tradeId}/questions.json`;
  const cache = await openCache();
  let questions;
  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const copy = response.clone();
    questions = await readQuestions(response);
    await cache?.put(url, copy).catch(() => {});
  } catch (error) {
    const saved = await cache?.match(url);
    if (!saved) throw error;
    questions = await readQuestions(saved);
  }

  loaded.set(tradeId, questions);
  if (cache) savePictures(cache, questions);
  return questions;
}
