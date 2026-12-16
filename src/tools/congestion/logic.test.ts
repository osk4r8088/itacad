import { describe, expect, it } from 'vitest';
import { DEFAULTS, halve, simulate, utilization } from './logic';

const cwnds = (p = DEFAULTS) => simulate(p).map((r) => r.cwnd);

describe('congestion control model', () => {
  it('doubles in slow start and hands over at ssthresh', () => {
    const c = cwnds({ ...DEFAULTS, capacity: 1000, ssthresh: 64, rounds: 8 });
    expect(c).toEqual([10, 20, 40, 64, 65, 66, 67, 68]);
  });

  it('halves after three duplicate ACKs and continues in congestion avoidance', () => {
    const rounds = simulate({ ...DEFAULTS, capacity: 40, rounds: 6 });
    // 10, 20, 40 fit; 64 is too much: loss, ssthresh 32, cwnd 32, then +1 per round
    expect(rounds.map((r) => r.cwnd)).toEqual([10, 20, 40, 64, 32, 33]);
    expect(rounds[3].event).toBe('dupacks');
    expect(rounds[4]).toMatchObject({ ssthresh: 32, phase: 'avoidance' });
  });

  it('settles into a sawtooth below the capacity', () => {
    const rounds = simulate({ ...DEFAULTS, capacity: 40, rounds: 60 });
    const losses = rounds.filter((r) => r.event === 'dupacks').map((r) => r.cwnd);
    expect(losses.slice(1).every((c) => c === 41)).toBe(true);
    expect(Math.min(...rounds.slice(10).map((r) => r.cwnd))).toBe(20);
  });

  it('falls back to one segment and slow start after a timeout', () => {
    const rounds = simulate({ ...DEFAULTS, capacity: 1000, timeouts: [3], rounds: 8 });
    expect(rounds[3]).toMatchObject({ event: 'timeout', cwnd: 64, delivered: 0 });
    expect(rounds.slice(4).map((r) => [r.cwnd, r.ssthresh, r.phase])).toEqual([
      [1, 32, 'slow-start'],
      [2, 32, 'slow-start'],
      [4, 32, 'slow-start'],
      [8, 32, 'slow-start'],
    ]);
  });

  it('never sets ssthresh below two segments', () => {
    expect(halve(1)).toBe(2);
    expect(halve(3)).toBe(2);
    expect(halve(9)).toBe(4);
  });

  it('uses a large share of the path once it has settled', () => {
    const u = utilization(simulate({ ...DEFAULTS, rounds: 200 }), DEFAULTS.capacity);
    expect(u).toBeGreaterThan(0.7);
    expect(u).toBeLessThan(0.8);
  });
});
