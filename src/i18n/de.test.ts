import { describe, expect, it } from 'vitest';
import { de } from './de';
import { LEVELS } from '../shared/levels';
import { OSI_LAYERS, TCPIP_LAYERS } from '../shared/layers';
import { SECTIONS } from '../app/sections';
import { SECTION_INFO, TOOLS } from '../tools/registry';
import { ATTACKS, CHARSETS } from '../tools/passwords/generate';
import { DICTIONARY_NAMES, PATTERN_NAMES, SCORE_NAMES } from '../tools/passwords/names';
import { BASES } from '../tools/numbers/logic';
import { CATEGORIES, RANGES } from '../tools/ports/data';
import { GROUPS as DNS_GROUPS } from '../tools/dns-records/types';
import { GROUPS } from '../protocols/catalog';
import { KIND_LABELS } from '../search/schema';

const sources = import.meta.glob(['../**/*.{ts,tsx}', '!../**/*.test.ts', '!./de.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

/** Every string literal passed to t() or its alias tr(). */
const literalKeys = new Set(
  Object.values(sources).flatMap((code) => [...code.matchAll(/\bt[r]?\(\s*'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'"))),
);

/** UI strings that reach t() through a variable. */
const dataKeys = [
  ...Object.values(LEVELS).flatMap((l) => [l.name, l.about]),
  ...Object.values(OSI_LAYERS).map((l) => l.about),
  ...Object.values(TCPIP_LAYERS).map((l) => l.about),
  ...SECTIONS.flatMap((s) => [s.label, s.title, s.about, s.unit]),
  ...Object.values(SECTION_INFO).flatMap((s) => [s.title, s.about]),
  ...GROUPS,
  ...Object.values(KIND_LABELS),
  // Tool cards and the labels tool pages take from their data files.
  ...TOOLS.flatMap((e) => [e.title, e.summary]),
  ...Object.values(CHARSETS).map((c) => c.label),
  ...ATTACKS.flatMap((a) => [a.label, a.about]),
  ...Object.values(PATTERN_NAMES),
  ...SCORE_NAMES,
  ...Object.values(DICTIONARY_NAMES),
  ...BASES.map((b) => b.name),
  ...CATEGORIES,
  ...Object.values(RANGES).flatMap((r) => [r.name, r.span, r.about]),
  ...DNS_GROUPS,
];

describe('German UI strings', () => {
  it('has a translation for every key', () => {
    const missing = [...literalKeys, ...dataKeys].filter((k) => !(k in de));
    expect(missing).toEqual([]);
  });

  it('has no unused translations', () => {
    const used = new Set([...literalKeys, ...dataKeys]);
    expect(Object.keys(de).filter((k) => !used.has(k))).toEqual([]);
  });

  it('keeps the placeholders and avoids em dashes', () => {
    for (const [en, text] of Object.entries(de)) {
      const names = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
      expect(names(text), en).toEqual(names(en));
      expect(text, en).not.toContain('—');
    }
  });
});
