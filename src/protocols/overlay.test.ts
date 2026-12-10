import { describe, expect, it } from 'vitest';
import { CATALOG } from './catalog';
import { applyOverlay, texts } from './overlay';

const translated = CATALOG.filter((e) => e.de);

describe.each(translated.map((e) => [e.id, e] as const))('German overlay %s', (_id, entry) => {
  it('translates every text of the exchange, and nothing else', async () => {
    const [ex, de] = await Promise.all([entry.load(), entry.de!()]);
    const en = texts(ex);
    expect([...en].filter((s) => !(s in de)), 'missing').toEqual([]);
    // A key that no longer appears in English means the English text changed: update the German one.
    expect(Object.keys(de).filter((k) => !en.has(k)), 'stale').toEqual([]);
  });

  it('has no empty texts and no em dashes', async () => {
    for (const v of Object.values(await entry.de!())) {
      expect(v.trim()).not.toBe('');
      expect(v).not.toContain('—');
    }
  });

  it('changes only texts', async () => {
    const ex = await entry.load();
    const de = applyOverlay(ex, await entry.de!());
    expect(de.steps.map((s) => [s.id, s.info, s.states, s.captures.length])).toEqual(ex.steps.map((s) => [s.id, s.info, s.states, s.captures.length]));
    expect(de.steps[0].captures[0].layers[0].bytes).toBe(ex.steps[0].captures[0].layers[0].bytes);
  });
});
