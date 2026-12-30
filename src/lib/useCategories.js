import { useEffect, useMemo, useState } from 'react';
import categoryConfig from '../data/categories.json';
import { newTrades } from './occupationSearch';
import { TRADE_CACHE } from './tradeCache';

// Exam sections and questions are managed in the SVTC admin panel (Admin → MCQ Exams) and read from
// the SVTC API. The app shows something at once, in this order of preference:
//   1. the last copy downloaded from the API (kept in the browser's cache storage, so it also works offline)
//   2. the question banks bundled in src/data (first visit, or if the API cannot be reached)
// and then swaps in the fresh list from the API when it arrives.
// New exam trades (public/trades) are added to that list without their questions: see lib/tradeExam.js.
// One that was imported into SVTC (inSvtc) comes from there, under the same id; its file is used only until a list
// from SVTC with these exams has arrived.
const API_URL = (import.meta.env.VITE_SVTC_API_URL || 'https://svtc-api.deshmedicalbd.com').replace(/\/$/, '');
const SOURCE_URL = `${API_URL}/api/mcq/public`;
const OLD_CACHE_KEY = 'takamul_mcq_sections_v1'; // localStorage, until the list outgrew its limit
const CACHE_URL = '/saved/svtc-sections.json'; // only a name in the cache, not a file on the site
// Generous, because the full list is large and older devices are often on slow connections.
const TIMEOUT_MS = 60000;
const MAX_ATTEMPTS = 2;

const questionBanks = import.meta.glob(['../data/*.json', '!../data/categories.json'], {
  eager: true,
  import: 'default',
});

const bundledCategories = categoryConfig.map(({ questionFile, ...category }) => ({
  ...category,
  questions: questionBanks[`../data/${questionFile}`] ?? [],
}));

const isUsable = (sections) =>
  Array.isArray(sections) &&
  sections.length > 0 &&
  sections.every((s) => s && typeof s.id === 'string' && Array.isArray(s.questions));

// Some old banks lost their Bangla text and hold only "?????". They are left out here, wherever they come from;
// their trades get new question files instead.
const isReadable = (category) => !category.questions.every((q) => /\?{3,}/.test(q.question));

async function readCache() {
  try {
    const saved = await (await caches.open(TRADE_CACHE)).match(CACHE_URL);
    const sections = saved ? await saved.json() : JSON.parse(localStorage.getItem(OLD_CACHE_KEY))?.sections;
    return isUsable(sections) ? sections : null;
  } catch {
    return null;
  }
}

async function writeCache(sections) {
  try {
    const copy = new Response(JSON.stringify(sections), { headers: { 'Content-Type': 'application/json' } });
    await (await caches.open(TRADE_CACHE)).put(CACHE_URL, copy);
    localStorage.removeItem(OLD_CACHE_KEY);
  } catch {
    // Storage full or blocked (private mode): the app still works, it just re-downloads next time.
  }
}

async function fetchSections() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    // no-cache: always check with the server. A hard reload does not bypass the HTTP cache for this request.
    const response = await fetch(SOURCE_URL, { signal: controller.signal, cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { sections } = await response.json();
    // Hidden or empty sections never reach the site; an empty list means something is wrong, so keep what we have.
    const usable = isUsable(sections) ? sections.filter((s) => s.questions.length > 0) : null;
    if (!usable?.length) throw new Error('No sections in the response');
    writeCache(usable);
    return usable;
  } finally {
    clearTimeout(timer);
  }
}

// Started once, when the app loads, and shared by every component that asks.
let request = null;
function loadRemote() {
  request ??= (async () => {
    for (let attempt = 1; ; attempt += 1) {
      try {
        return await fetchSections();
      } catch (error) {
        if (attempt >= MAX_ATTEMPTS) throw error;
      }
    }
  })().catch((error) => {
    console.warn('Could not load exam sections from SVTC, using the saved copy:', error.message);
    return null;
  });
  return request;
}

/** { categories, loading }: loading is true until the API has answered (or failed). */
export default function useCategories() {
  const [state, setState] = useState({ categories: bundledCategories, loading: true });

  useEffect(() => {
    let active = true;
    readCache().then((sections) => {
      if (active && sections) setState((current) => (current.loading ? { ...current, categories: sections } : current));
    });
    loadRemote().then((sections) => {
      if (active) setState((current) => ({ categories: sections ?? current.categories, loading: false }));
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const ids = new Set(state.categories.map((category) => category.id));
    const svtcHasTrades = newTrades.some((trade) => trade.inSvtc && ids.has(trade.id));
    const fromFiles = newTrades.filter((trade) => !ids.has(trade.id) && !(trade.inSvtc && svtcHasTrades));
    return [...state.categories.filter(isReadable), ...fromFiles];
  }, [state.categories]);
  return { categories, loading: state.loading };
}
