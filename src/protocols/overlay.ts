import type { Capture, Exchange, FieldValue, StructInstance } from '../shared/schema';

/**
 * German content of an exchange: the English text is the key, as in src/i18n/de.ts.
 * Field values, the flow table info column, state names, header definitions and
 * sources are not part of it.
 */
export type Overlay = Record<string, string>;

type Tr = (en: string) => string;

const opt = (s: string | undefined, tr: Tr) => (s === undefined ? s : tr(s));

function value(v: FieldValue, tr: Tr): FieldValue {
  return { ...v, note: opt(v.note, tr), unverified: opt(v.unverified, tr), items: v.items?.map((i) => struct(i, tr)) };
}

function struct<S extends StructInstance>(s: S, tr: Tr): S {
  const values = Object.fromEntries(Object.entries(s.values).map(([k, v]) => [k, value(v, tr)]));
  return { ...s, summary: opt(s.summary, tr), values };
}

function capture(c: Capture, tr: Tr): Capture {
  return { ...c, note: opt(c.note, tr), layers: c.layers.map((l) => struct(l, tr)) };
}

/** Returns the exchange with every translatable text passed through tr. */
export function mapTexts(ex: Exchange, tr: Tr): Exchange {
  return {
    ...ex,
    summary: tr(ex.summary),
    scenario: tr(ex.scenario),
    intro: tr(ex.intro),
    participants: ex.participants.map((p) => ({ ...p, label: tr(p.label), note: opt(p.note, tr) })),
    links: ex.links.map((l) => ({ ...l, label: tr(l.label) })),
    categories: ex.categories.map((c) => ({ ...c, label: tr(c.label) })),
    phases: ex.phases?.map((p) => ({ ...p, label: tr(p.label), about: tr(p.about) })),
    steps: ex.steps.map((s) => ({
      ...s,
      label: tr(s.label),
      details: {
        ...s.details,
        what: tr(s.details.what),
        why: tr(s.details.why),
        typical: opt(s.details.typical, tr),
        wrong: opt(s.details.wrong, tr),
        insight: opt(s.details.insight, tr),
      },
      captures: s.captures.map((c) => capture(c, tr)),
      learned: s.learned?.map((l) => ({ ...l, label: tr(l.label) })),
    })),
  };
}

/** The exchange in German. A text missing from the overlay stays English (the tests prevent that). */
export const applyOverlay = (ex: Exchange, de: Overlay): Exchange => mapTexts(ex, (en) => de[en] ?? en);

/** Every translatable text of an exchange, for the tests. Texts without a lowercase letter (SYN, FIN, ACK) stay as they are. */
export function texts(ex: Exchange): Set<string> {
  const all = new Set<string>();
  mapTexts(ex, (en) => (/[a-z]/.test(en) && all.add(en), en));
  return all;
}
