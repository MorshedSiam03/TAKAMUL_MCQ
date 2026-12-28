import catalog from 'virtual:exam-catalog';

// NFC makes the two ways of typing য়, ড় and ঢ় the same; joiners and punctuation are ignored.
const normalize = (text) =>
  text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim();

const occupations = catalog.occupations.map(([english, bangla, exams]) => ({
  english,
  bangla,
  exams,
  text: normalize(`${english} ${bangla}`),
}));

export const newTrades = catalog.trades;

export const matchesSearch = (text, term) => {
  const haystack = normalize(text);
  return normalize(term).split(' ').every((word) => haystack.includes(word));
};

/** Occupations whose English or Bangla name has every word of the term; names that start with it as a whole word come first. */
export function searchOccupations(term) {
  const wanted = normalize(term);
  if (!wanted) return [];
  const words = wanted.split(' ');
  const rank = ({ english, bangla }) => {
    const names = [normalize(english), normalize(bangla)];
    if (names.some((name) => `${name} `.startsWith(`${wanted} `))) return 0;
    return names.some((name) => name.startsWith(wanted)) ? 1 : 2;
  };
  return occupations
    .filter(({ text }) => words.every((word) => text.includes(word)))
    .sort((a, b) => rank(a) - rank(b));
}
