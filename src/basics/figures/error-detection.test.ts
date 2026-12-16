import { describe, expect, it } from 'vitest';
import { METHODS, PRESETS, SENT, detects, flipBits, formatCheck, parity } from './error-detection';

const method = (id: string) => METHODS.find((m) => m.id === id)!;
const caught = (flips: Parameters<typeof flipBits>[1]) => METHODS.filter((m) => detects(m, flipBits(SENT, flips))).map((m) => m.id);

describe('error detection figure', () => {
  it('computes the check values of the message', () => {
    expect(Array.from(SENT)).toEqual([0x44, 0x61, 0x74, 0x61]);
    expect(parity(SENT)).toBe(0);
    // 0x4461 + 0x7461 = 0xb8c2, one's complement 0x473d
    expect(formatCheck(method('internet'), method('internet').compute(SENT))).toBe('0x473d');
    expect(method('crc32').compute(Uint8Array.from([0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39]))).toBe(0xcbf43926);
  });

  it('detects nothing when nothing changed', () => {
    expect(caught([])).toEqual([]);
  });

  it('shows what each preset claims', () => {
    const [one, two, cancel, burst] = PRESETS;
    expect(caught(one.flips)).toEqual(['parity', 'internet', 'crc32']);
    expect(caught(two.flips)).toEqual(['internet', 'crc32']);
    expect(caught(cancel.flips)).toEqual(['crc32']);
    expect(caught(burst.flips)).toEqual(['internet', 'crc32']);
  });

  it('flips back to the original', () => {
    expect(Array.from(flipBits(flipBits(SENT, [[2, 5]]), [[2, 5]]))).toEqual(Array.from(SENT));
  });
});
