import { describe, expect, it } from 'vitest';
import { parseIpv4 } from '../subnet/logic';
import { EXAMPLES, RULES, evaluate, firstMatch, opening, type Example, type Packet } from './logic';

const packet = (e: Example): Packet => ({ src: parseIpv4(e.src)!, srcPort: e.srcPort, dst: parseIpv4(e.dst)!, proto: e.proto, port: e.port });
const ex = (label: string) => packet(EXAMPLES.find((e) => e.label === label)!);
const decide = (label: string, rules = RULES, stateful = true) => {
  const v = evaluate(ex(label), rules, stateful);
  return `${v.action} by ${v.by}`;
};

describe('firewall rule evaluation', () => {
  it('decides each example by the rule the page describes', () => {
    expect(decide('Visitor opens the website')).toBe('accept by https');
    expect(decide('Visitor tries SSH')).toBe('drop by default');
    expect(decide('Admin logs in with SSH')).toBe('accept by ssh');
    expect(decide('Web server queries the database')).toBe('accept by db');
    expect(decide('Office client tries the database')).toBe('reject by servers');
    expect(decide('Office client opens a web page')).toBe('accept by web-out');
  });

  it('lets answers through only when stateful', () => {
    expect(decide('The answer to the office client', RULES, true)).toBe('accept by established');
    expect(decide('The answer to the office client', RULES, false)).toBe('drop by default');
  });

  it('accepts no answer to a connection the rules would not have allowed', () => {
    // A forged "answer" from port 22 to the visitor: the visitor's SSH attempt was dropped.
    const forged: Packet = { src: parseIpv4('192.0.2.80')!, srcPort: 22, dst: parseIpv4('198.51.100.25')!, proto: 'tcp', port: 50545 };
    expect(evaluate(forged, RULES, true).by).not.toBe('established');
  });

  it('lets a broad rule shadow a narrower one placed below it', () => {
    const servers = RULES.find((r) => r.id === 'servers')!;
    const moved = [servers, ...RULES.filter((r) => r !== servers)];
    expect(decide('Web server queries the database', moved)).toBe('reject by servers');
  });

  it('reports why each rule did not match, and skips the rules after the decision', () => {
    const v = firstMatch(ex('Web server queries the database'), RULES);
    expect(v.checks).toEqual(['source', 'destination', 'match', 'skipped', 'skipped', 'skipped']);
  });

  it('finds the opening packet of an answer', () => {
    expect(opening(ex('The answer to the office client'))).toEqual(ex('Office client opens a web page'));
  });
});
