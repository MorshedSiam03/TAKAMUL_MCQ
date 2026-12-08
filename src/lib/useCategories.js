import { useEffect, useState } from 'react';
import categoryConfig from '../data/categories.json';

// Exam sections and questions are managed in the SVTC admin panel (Admin → MCQ Exams) and read from
// the SVTC API. The app shows something at once, in this order of preference:
//   1. the last copy downloaded from the API (kept in localStorage, so it also works offline)
//   2. the question banks bundled in src/data (first visit, or if the API cannot be reached)
// and then swaps in the fresh list from the API when it arrives.
const API_URL = (import.meta.env.VITE_SVTC_API_URL || 'https://svtc-api.deshmedicalbd.com').replace(/\/$/, '');
const SOURCE_URL = `${API_URL}/api/mcq/public`;
const CACHE_KEY = 'takamul_mcq_sections_v1';
const TIMEOUT_MS = 15000;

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

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    return isUsable(cached?.sections) ? cached.sections : null;
  } catch {
    return null;
  }
}

function writeCache(sections) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), sections }));
  } catch {
    // Storage full or blocked (private mode): the app still works, it just re-downloads next time.
  }
}

// Started once, when the app loads, and shared by every component that asks.
let request = null;
function loadRemote() {
  request ??= (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(SOURCE_URL, { signal: controller.signal });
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
  })().catch((error) => {
    console.warn('Could not load exam sections from SVTC, using the saved copy:', error.message);
    return null;
  });
  return request;
}

/** { categories, loading }: loading is true until the API has answered (or failed). */
export default function useCategories() {
  const [state, setState] = useState(() => ({ categories: readCache() ?? bundledCategories, loading: true }));

  useEffect(() => {
    let active = true;
    loadRemote().then((sections) => {
      if (active) setState((current) => ({ categories: sections ?? current.categories, loading: false }));
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
