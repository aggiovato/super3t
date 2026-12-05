/** Text as a search compares it: lowercase, accents dropped (ñ kept), spaces folded. */
const fold = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/n\u0303/g, 'ñ')
    .replace(/\p{M}/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Whether `texts` answer a search: every word of `query` found among them, in any order, case and
 * accents aside ("codigo tren" finds "Descifra el código del tren rival"). An empty search keeps all.
 */
export function matchesSearch(query: string, ...texts: string[]): boolean {
  const words = fold(query).split(' ').filter(Boolean);
  const haystack = fold(texts.join(' '));
  return words.every((word) => haystack.includes(word));
}
