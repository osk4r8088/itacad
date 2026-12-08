import { de } from './de';

export type Lang = 'en' | 'de';

// The language comes from the address (#/de/... for German) and is set by the router before each
// render, so links and texts can read it without passing it through every component.
let current: Lang = 'en';

export const lang = (): Lang => current;

/** Splits a hash into its language and the hash without the language prefix. */
export function splitLang(hash: string): { lang: Lang; hash: string } {
  const m = /^#\/?de(\/|$)/.exec(hash);
  return m ? { lang: 'de', hash: `#/${hash.slice(m[0].length)}` } : { lang: 'en', hash };
}

export function setLangFromHash(hash: string): void {
  current = splitLang(hash).lang;
  document.documentElement.lang = current;
}

/** Adds the language prefix of `to` (default: the current language) to an English hash. */
export const localize = (hash: string, to: Lang = current): string => (to === 'de' ? hash.replace(/^#\/?/, '#/de/') : hash);

/**
 * Translates a UI string. The English text is the key; `{name}` placeholders are filled from `vars`.
 * Missing German entries fall back to English (a test checks that every literal key has one).
 */
export function t(en: string, vars?: Record<string, string | number>): string {
  const text = current === 'de' ? (de[en] ?? en) : en;
  return vars ? text.replace(/\{(\w+)\}/g, (all: string, k: string) => (k in vars ? String(vars[k]) : all)) : text;
}
