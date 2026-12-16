import type { Source } from '../../shared/schema';

/**
 * One packet from Host A to Host B across three links with their own MTUs. With IPv4 and DF not
 * set, routers fragment (RFC 791); with DF set, and always with IPv6, the router that cannot
 * forward drops the packet and reports the MTU in ICMP, and the sender retries smaller (Path MTU
 * Discovery, RFC 1191 and RFC 8201). Sizes are octets of the whole IP packet.
 */

export type Mode = 'ipv4' | 'ipv4-df' | 'ipv6';

export const HEADER: Record<Mode, number> = { ipv4: 20, 'ipv4-df': 20, ipv6: 40 };
export const MODE_LABEL: Record<Mode, string> = { ipv4: 'IPv4, DF not set', 'ipv4-df': 'IPv4, DF set', ipv6: 'IPv6' };

/** MTUs offered for each link, all valid for IPv6 (at least 1280, RFC 8200 section 5). */
export const MTUS = [1280, 1400, 1420, 1492, 1500, 9000];
export const MTU_NOTE: Record<number, string> = {
  1280: 'IPv6 minimum',
  1400: 'some tunnels',
  1420: 'WireGuard over IPv6',
  1492: 'PPPoE (DSL)',
  1500: 'Ethernet',
  9000: 'jumbo frames',
};

export interface Fragment {
  /** Position of this fragment's data in the original payload, in octets. */
  offset: number;
  data: number;
  more: boolean;
}

export const totalLength = (f: Fragment, mode: Mode) => HEADER[mode] + f.data;

/** Split fragments that do not fit the MTU; every fragment but the last carries a multiple of 8 octets. */
export function fragment(frags: Fragment[], mtu: number, mode: Mode): Fragment[] {
  const max = Math.floor((mtu - HEADER[mode]) / 8) * 8;
  return frags.flatMap((f) => {
    if (totalLength(f, mode) <= mtu) return [f];
    const out: Fragment[] = [];
    for (let done = 0; done < f.data; done += max) {
      const data = Math.min(max, f.data - done);
      out.push({ offset: f.offset + done, data, more: done + data < f.data || f.more });
    }
    return out;
  });
}

export interface Attempt {
  size: number;
  /** Index of the link that was too small, or undefined if the packet arrived. */
  droppedBefore?: number;
  /** Whether the ICMP message about the drop reached the sender. */
  icmpArrived?: boolean;
}

export type Outcome =
  | { kind: 'fragmented'; perLink: Fragment[][] }
  | { kind: 'pmtud'; attempts: Attempt[]; pathMtu: number; delivered: boolean };

/**
 * The sender never sends more than its own link's MTU. With fragmentation allowed, each router
 * fragments for the next link; otherwise each too-large attempt is answered with ICMP, unless
 * a firewall drops it, which leaves the sender retrying the same size (a black hole).
 */
export function send(size: number, mtus: number[], mode: Mode, icmpBlocked: boolean): Outcome {
  if (mode === 'ipv4') {
    const perLink: Fragment[][] = [];
    let frags: Fragment[] = [{ offset: 0, data: size - HEADER[mode], more: false }];
    for (const mtu of mtus) {
      frags = fragment(frags, mtu, mode);
      perLink.push(frags);
    }
    return { kind: 'fragmented', perLink };
  }
  const attempts: Attempt[] = [];
  let current = Math.min(size, mtus[0]);
  for (;;) {
    const hop = mtus.findIndex((m) => m < current);
    if (hop === -1) {
      attempts.push({ size: current });
      return { kind: 'pmtud', attempts, pathMtu: Math.min(...mtus), delivered: true };
    }
    attempts.push({ size: current, droppedBefore: hop, icmpArrived: !icmpBlocked });
    if (icmpBlocked) {
      attempts.push({ size: current, droppedBefore: hop, icmpArrived: false });
      return { kind: 'pmtud', attempts, pathMtu: Math.min(...mtus), delivered: false };
    }
    current = mtus[hop];
  }
}

export const SOURCES: Source[] = [
  { rfc: 791, section: '2.3 and 3.2', note: 'fragmentation and reassembly, the DF and MF flags, offsets in units of 8 octets' },
  { rfc: 792, note: 'Destination Unreachable, code 4: fragmentation needed and DF set' },
  { rfc: 1191, note: 'Path MTU Discovery for IPv4, the next-hop MTU in the ICMP message' },
  { rfc: 8200, section: '5', note: 'IPv6: routers never fragment, every link carries at least 1280 octets' },
  { rfc: 4443, section: '3.2', note: 'ICMPv6 Packet Too Big' },
  { rfc: 8201, note: 'Path MTU Discovery for IPv6' },
  { rfc: 2923, section: '2.1', note: 'black holes when ICMP is filtered' },
  { rfc: 4821, note: 'Packetization Layer Path MTU Discovery, which works without ICMP' },
  { rfc: 8900, note: 'IP fragmentation considered fragile' },
];
