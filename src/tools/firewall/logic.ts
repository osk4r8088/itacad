import type { Source } from '../../shared/schema';
import { maskOf, parseIpv4, type Ipv4 } from '../subnet/logic';

/**
 * An ordered firewall rule set: the first rule that matches a packet decides, and a packet no rule
 * matches gets the default policy. A stateful firewall first checks its connection table: a packet
 * that answers a connection the rules accepted passes without being checked against the rules.
 */

export type Action = 'accept' | 'drop' | 'reject';
export type Protocol = 'tcp' | 'udp' | 'icmp';

export interface Rule {
  id: string;
  action: Action;
  /** Address block as "a.b.c.d/n", or undefined for any. */
  src?: string;
  dst?: string;
  proto?: Protocol;
  /** Destination port; only for TCP and UDP. */
  port?: number;
  about: string;
}

export interface Packet {
  src: Ipv4;
  srcPort?: number;
  dst: Ipv4;
  proto: Protocol;
  port?: number;
}

export const DEFAULT_POLICY: Action = 'drop';

export const ACTION_LABEL: Record<Action, string> = { accept: 'Accept', drop: 'Drop', reject: 'Reject' };
export const CHECK_LABEL: Record<Check, string> = {
  match: 'matches',
  source: 'source differs',
  destination: 'destination differs',
  protocol: 'protocol differs',
  port: 'port differs',
};


export const RULES: Rule[] = [
  { id: 'ssh', action: 'accept', src: '10.0.9.0/24', dst: '192.0.2.80/32', proto: 'tcp', port: 22, about: 'Admins may log in to the web server with SSH' },
  { id: 'https', action: 'accept', dst: '192.0.2.80/32', proto: 'tcp', port: 443, about: 'Everyone may reach the website' },
  { id: 'db', action: 'accept', src: '192.0.2.80/32', dst: '10.0.5.20/32', proto: 'tcp', port: 5432, about: 'The web server may query the database' },
  { id: 'servers', action: 'reject', dst: '10.0.5.0/24', about: 'Nobody else reaches the server zone' },
  { id: 'web-out', action: 'accept', src: '10.0.0.0/8', proto: 'tcp', port: 443, about: 'Office clients may open websites' },
  { id: 'dns-out', action: 'accept', src: '10.0.0.0/8', dst: '192.0.2.53/32', proto: 'udp', port: 53, about: 'Office clients may ask the DNS resolver' },
];

const parseBlock = (cidr: string): { network: Ipv4; prefix: number } => {
  const [a, n] = cidr.split('/');
  const network = parseIpv4(a);
  if (network === undefined) throw new Error(`bad block ${cidr}`);
  return { network, prefix: Number(n) };
};

const inBlock = (address: Ipv4, cidr: string | undefined) => {
  if (cidr === undefined) return true;
  const { network, prefix } = parseBlock(cidr);
  return ((address & maskOf(prefix)) >>> 0) === network;
};

/** Why a rule does or does not match: the first field that differs, or 'match'. */
export type Check = 'match' | 'source' | 'destination' | 'protocol' | 'port';

export function check(rule: Rule, p: Packet): Check {
  if (!inBlock(p.src, rule.src)) return 'source';
  if (!inBlock(p.dst, rule.dst)) return 'destination';
  if (rule.proto !== undefined && rule.proto !== p.proto) return 'protocol';
  if (rule.port !== undefined && rule.port !== p.port) return 'port';
  return 'match';
}

export interface Verdict {
  action: Action;
  /** The deciding rule, the default policy, or the connection table. */
  by: string | 'default' | 'established';
  /** Per rule in the order given: its check, or 'skipped' after the deciding rule. */
  checks: (Check | 'skipped')[];
}

/** First match over the rules as given, without connection state. */
export function firstMatch(p: Packet, rules: Rule[]): Verdict {
  const checks: (Check | 'skipped')[] = [];
  let decided: Rule | undefined;
  for (const r of rules) {
    if (decided) {
      checks.push('skipped');
      continue;
    }
    const c = check(r, p);
    checks.push(c);
    if (c === 'match') decided = r;
  }
  return decided ? { action: decided.action, by: decided.id, checks } : { action: DEFAULT_POLICY, by: 'default', checks };
}

/** The packet the other side sent to open the connection this packet would answer. */
export const opening = (p: Packet): Packet | undefined =>
  p.proto === 'icmp' || p.srcPort === undefined || p.port === undefined ? undefined : { src: p.dst, srcPort: p.port, dst: p.src, proto: p.proto, port: p.srcPort };

export function evaluate(p: Packet, rules: Rule[], stateful: boolean): Verdict {
  const open = opening(p);
  if (stateful && open && firstMatch(open, rules).action === 'accept') return { action: 'accept', by: 'established', checks: rules.map(() => 'skipped') };
  return firstMatch(p, rules);
}

export interface Example {
  label: string;
  src: string;
  srcPort?: number;
  dst: string;
  proto: Protocol;
  port?: number;
}

export const EXAMPLES: Example[] = [
  { label: 'Visitor opens the website', src: '198.51.100.25', srcPort: 50544, dst: '192.0.2.80', proto: 'tcp', port: 443 },
  { label: 'Visitor tries SSH', src: '198.51.100.25', srcPort: 50545, dst: '192.0.2.80', proto: 'tcp', port: 22 },
  { label: 'Admin logs in with SSH', src: '10.0.9.7', srcPort: 49800, dst: '192.0.2.80', proto: 'tcp', port: 22 },
  { label: 'Web server queries the database', src: '192.0.2.80', srcPort: 41000, dst: '10.0.5.20', proto: 'tcp', port: 5432 },
  { label: 'Office client tries the database', src: '10.0.1.15', srcPort: 51001, dst: '10.0.5.20', proto: 'tcp', port: 5432 },
  { label: 'Office client opens a web page', src: '10.0.1.15', srcPort: 51000, dst: '198.51.100.25', proto: 'tcp', port: 443 },
  { label: 'The answer to the office client', src: '198.51.100.25', srcPort: 443, dst: '10.0.1.15', proto: 'tcp', port: 51000 },
];

export const SOURCES: Source[] = [
  { spec: 'NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy (2009)', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final', section: 'Sections 2.1 and 4', note: 'packet filtering, stateful inspection, rule sets and default deny' },
  { spec: 'nftables wiki', url: 'https://wiki.nftables.org/', note: 'rule evaluation in chains, base chain policies, connection tracking states' },
  { rfc: 792, note: 'ICMP Destination Unreachable, sent when a packet is rejected' },
  { rfc: 9293, section: '3.10.7.1', note: 'the RST a host sends for a refused TCP connection' },
  { rfc: 5737, note: 'documentation addresses used in the example' },
];
