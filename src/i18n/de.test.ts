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
import { OWNER_LABEL } from '../basics/figures/responsibility-data';
import { ALL as KERNEL_PARTS } from '../basics/figures/KernelBoundary';
import { STAGE_LABEL } from '../basics/figures/boot';
import { FAULT_LABELS } from '../basics/figures/cert-chain';
import { LAYOUTS, REGIONS } from '../basics/figures/zones';
import { DAYS } from '../basics/figures/backup-week';
import { SCENARIOS as LOST_UPDATE_SCENARIOS } from '../basics/figures/lost-update';
import { STAGES as BUILD_STAGES } from '../basics/figures/SourceToProgram';
import { PARTS as COMPUTER_PARTS } from '../basics/figures/ComputerDiagram';
import { EXAMPLES as LZ77_EXAMPLES } from '../basics/figures/lz77';
import { PRESETS as BYTE_PRESETS } from '../basics/figures/bits';
import { PAGE_TABLES, presets as pagingPresets } from '../basics/figures/paging';
import { ACTION_LABEL, CHECK_LABEL, EXAMPLES as FIREWALL_EXAMPLES, RULES as FIREWALL_RULES } from '../tools/firewall/logic';
import { PHASE_LABEL } from '../tools/congestion/logic';
import { MODE_LABEL, MTU_NOTE } from '../tools/mtu/logic';
import { METHODS as CHECK_METHODS, PRESETS as CHECK_PRESETS } from '../basics/figures/error-detection';
import { EXAMPLES as ROUTING_EXAMPLES, ROUTES } from '../tools/routing/logic';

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
  // Labels the Basics figures take from their data.
  ...Object.values(OWNER_LABEL),
  ...KERNEL_PARTS.map((p) => p.label),
  ...Object.values(STAGE_LABEL),
  ...FAULT_LABELS.map((f) => f.label),
  ...LAYOUTS.map((l) => l.label),
  ...REGIONS,
  ...DAYS,
  ...LOST_UPDATE_SCENARIOS.map((s) => s.title),
  ...BUILD_STAGES.flatMap((s) => [s.title, s.tool]),
  ...COMPUTER_PARTS.flatMap((p) => [p.label, p.sub]),
  ...LZ77_EXAMPLES.map((e) => e.label),
  ...BYTE_PRESETS.map((p) => p.label).filter((l) => /[a-z]/i.test(l)),
  ...CHECK_METHODS.map((m) => m.label),
  ...CHECK_PRESETS.flatMap((p) => [p.label, p.about]),
  ...(['A', 'B'] as const).flatMap((p) => [...PAGE_TABLES[p].map((e) => e.what), ...pagingPresets(p).map((x) => x.label)]),
  'Kernel',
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
  ...Object.values(PHASE_LABEL),
  ...Object.values(MODE_LABEL),
  ...Object.values(MTU_NOTE),
  ...ROUTING_EXAMPLES.map((e) => e.label),
  ...ROUTES.map((r) => r.about),
  ...Object.values(ACTION_LABEL),
  ...Object.values(CHECK_LABEL),
  ...FIREWALL_EXAMPLES.map((e) => e.label),
  ...FIREWALL_RULES.map((r) => r.about),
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
