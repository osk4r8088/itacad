import { describe, expect, it } from 'vitest';
import { parseIpv4 } from '../subnet/logic';
import { EXAMPLES, ROUTES, agreeingBits, covers, lookup } from './logic';

const ip = (s: string) => parseIpv4(s)!;
const winner = (dest: string, routes = ROUTES) => lookup(ip(dest), routes)?.id;
const without = (...ids: string[]) => ROUTES.filter((r) => !ids.includes(r.id));

describe('longest prefix match', () => {
  it('picks the most specific covering route', () => {
    expect(winner('198.51.100.25')).toBe('default');
    expect(winner('10.5.1.1')).toBe('corp');
    expect(winner('10.20.7.9')).toBe('site');
    expect(winner('10.20.30.40')).toBe('lab');
    expect(winner('10.20.30.200')).toBe('lab-printer');
    expect(winner('192.0.2.77')).toBe('core-link');
  });

  it('does not depend on the order of the table', () => {
    const reversed = [...ROUTES].reverse();
    for (const e of EXAMPLES) expect(winner(e.destination, reversed)).toBe(winner(e.destination));
  });

  it('falls back to the next shorter prefix when a route is removed', () => {
    expect(winner('10.20.30.200', without('lab-printer'))).toBe('lab');
    expect(winner('10.20.30.40', without('lab'))).toBe('site');
    expect(winner('10.20.7.9', without('site'))).toBe('corp');
    expect(winner('10.5.1.1', without('corp'))).toBe('default');
  });

  it('finds no route without a default route', () => {
    expect(winner('198.51.100.25', without('default'))).toBeUndefined();
  });

  it('counts agreeing leading bits up to the prefix length', () => {
    const site = ROUTES.find((r) => r.id === 'site')!;
    expect(covers(site, ip('10.20.7.9'))).toBe(true);
    expect(agreeingBits(site, ip('10.20.7.9'))).toBe(16);
    // 10.21.x.x differs from 10.20.x.x in bit 15: 0001 0100 vs 0001 0101
    expect(agreeingBits(site, ip('10.21.0.1'))).toBe(15);
    expect(covers(site, ip('10.21.0.1'))).toBe(false);
    const def = ROUTES.find((r) => r.id === 'default')!;
    expect(agreeingBits(def, ip('198.51.100.25'))).toBe(0);
    expect(covers(def, ip('198.51.100.25'))).toBe(true);
  });

  it('gives every example a different winner', () => {
    const winners = EXAMPLES.map((e) => winner(e.destination));
    expect(new Set(winners).size).toBe(EXAMPLES.length);
  });
});
