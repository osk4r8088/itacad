import type { Source } from '../../shared/schema';
import { formatIpv4, maskOf, parseIpv4, type Ipv4 } from '../subnet/logic';

/**
 * Longest prefix match on a small IPv4 routing table: every route whose prefix covers the
 * destination matches, and the one with the longest prefix wins (RFC 1812, section 5.2.4.3).
 */

export interface Route {
  id: string;
  network: Ipv4;
  prefix: number;
  /** Next-hop router, or undefined for a directly connected network. */
  via?: Ipv4;
  iface: string;
  /** What the route stands for, in a few words. */
  about: string;
}

const route = (id: string, cidr: string, iface: string, about: string, via?: string): Route => {
  const [net, len] = cidr.split('/');
  const network = parseIpv4(net);
  const prefix = Number(len);
  if (network === undefined || ((network & ~maskOf(prefix)) >>> 0) !== 0) throw new Error(`bad route ${cidr}`);
  return { id, network, prefix, iface, about, via: via === undefined ? undefined : parseIpv4(via) };
};

/** The routing table of a company's edge router. Next hops are in documentation and private ranges. */
export const ROUTES: Route[] = [
  route('default', '0.0.0.0/0', 'wan0', 'Default route to the provider', '203.0.113.1'),
  route('wan', '203.0.113.0/24', 'wan0', 'Link network to the provider'),
  route('corp', '10.0.0.0/8', 'core0', 'All company networks, via the core router', '192.0.2.2'),
  route('site', '10.20.0.0/16', 'vpn0', 'Branch office, through a VPN tunnel', '192.0.2.3'),
  route('lab', '10.20.30.0/24', 'lab0', 'Lab network in the branch, directly connected'),
  route('lab-printer', '10.20.30.200/32', 'core0', 'Host route: one printer, reached via the core router', '192.0.2.2'),
  route('core-link', '192.0.2.0/24', 'core0', 'Link network to the core and VPN routers'),
];

export const covers = (r: Route, destination: Ipv4): boolean => ((destination & maskOf(r.prefix)) >>> 0) === r.network;

/** How many leading bits of the destination agree with the route's network, at most its prefix length. */
export function agreeingBits(r: Route, destination: Ipv4): number {
  const diff = (destination ^ r.network) >>> 0;
  const leading = diff === 0 ? 32 : Math.clz32(diff);
  return Math.min(leading, r.prefix);
}

/** The winning route among the enabled ones, or undefined when none covers the destination. */
export function lookup(destination: Ipv4, routes: Route[]): Route | undefined {
  let best: Route | undefined;
  for (const r of routes) if (covers(r, destination) && (!best || r.prefix > best.prefix)) best = r;
  return best;
}

export const formatRoute = (r: Route) => `${formatIpv4(r.network)}/${r.prefix}`;

export interface Example {
  destination: string;
  label: string;
}

export const EXAMPLES: Example[] = [
  { destination: '198.51.100.25', label: 'A server on the internet' },
  { destination: '10.5.1.1', label: 'A company network' },
  { destination: '10.20.7.9', label: 'The branch office' },
  { destination: '10.20.30.40', label: 'The lab' },
  { destination: '10.20.30.200', label: 'The printer' },
];

export const SOURCES: Source[] = [
  { rfc: 1812, section: '5.2.4.3', note: 'next hop calculation: the longest matching route wins' },
  { rfc: 4632, section: '5.1', note: 'CIDR: more specific routes take precedence over aggregates' },
  { rfc: 1122, section: '3.3.1', note: 'routing in hosts: directly connected or through a gateway' },
  { rfc: 792, note: 'ICMP Destination Unreachable when no route matches' },
  { rfc: 5737, note: 'documentation addresses used in the example' },
  { rfc: 1918, note: 'private addresses of the company networks' },
];
