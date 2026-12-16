import { describe, expect, it } from 'vitest';
import { fragment, send, totalLength } from './logic';

describe('fragmentation', () => {
  it('splits a 1500-octet IPv4 packet for a 1400 link on 8-octet boundaries', () => {
    const f = fragment([{ offset: 0, data: 1480, more: false }], 1400, 'ipv4');
    expect(f).toEqual([
      { offset: 0, data: 1376, more: true },
      { offset: 1376, data: 104, more: false },
    ]);
    expect(f.map((x) => totalLength(x, 'ipv4'))).toEqual([1396, 124]);
    expect(f.every((x) => x.offset % 8 === 0)).toBe(true);
  });

  it('fragments fragments again on a smaller link, keeping offsets and MF', () => {
    const out = send(1500, [1500, 1400, 1280], 'ipv4', false);
    if (out.kind !== 'fragmented') throw new Error();
    const last = out.perLink[2];
    expect(last.reduce((s, f) => s + f.data, 0)).toBe(1480);
    expect(last.filter((f) => !f.more)).toHaveLength(1);
    expect(last[last.length - 1].more).toBe(false);
    expect(last.every((f) => totalLength(f, 'ipv4') <= 1280)).toBe(true);
    expect(last.map((f) => f.offset)).toEqual([0, 1256, 1376]);
  });

  it('leaves packets that fit alone', () => {
    const out = send(1200, [1500, 1400, 1280], 'ipv4', false);
    if (out.kind !== 'fragmented') throw new Error();
    expect(out.perLink.every((l) => l.length === 1)).toBe(true);
  });
});

describe('Path MTU Discovery', () => {
  it('lowers the size step by step from ICMP messages until it fits', () => {
    const out = send(1500, [1500, 1492, 1400], 'ipv4-df', false);
    expect(out).toEqual({
      kind: 'pmtud',
      attempts: [
        { size: 1500, droppedBefore: 1, icmpArrived: true },
        { size: 1492, droppedBefore: 2, icmpArrived: true },
        { size: 1400 },
      ],
      pathMtu: 1400,
      delivered: true,
    });
  });

  it('never sends more than the first link carries', () => {
    const out = send(9000, [1500, 1500, 1500], 'ipv6', false);
    expect(out.kind === 'pmtud' && out.attempts).toEqual([{ size: 1500 }]);
  });

  it('runs into a black hole when ICMP is blocked', () => {
    const out = send(1500, [1500, 1400, 1500], 'ipv6', true);
    expect(out.kind === 'pmtud' && out.delivered).toBe(false);
    expect(out.kind === 'pmtud' && out.attempts.every((a) => a.size === 1500 && a.icmpArrived === false)).toBe(true);
  });
});
