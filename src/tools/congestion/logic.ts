import type { Source } from '../../shared/schema';

/**
 * TCP congestion control in the style of RFC 5681 (Reno), one step per round trip, counted in
 * full-sized segments. The sender always has data and fills its window. The path holds
 * `capacity` segments per round trip (bandwidth-delay product plus the bottleneck queue); a
 * window larger than that loses a segment, which three duplicate ACKs reveal. Timeouts are
 * added by hand.
 */

export type Phase = 'slow-start' | 'avoidance';
export type Event = 'dupacks' | 'timeout';

export const PHASE_LABEL: Record<Phase, string> = { 'slow-start': 'Slow start', avoidance: 'Congestion avoidance' };

export interface Round {
  round: number;
  /** Congestion window in segments for this round trip. */
  cwnd: number;
  ssthresh: number;
  phase: Phase;
  /** What happened to this round's window, if anything. */
  event?: Event;
  /** Segments delivered in this round. */
  delivered: number;
}

export interface Params {
  /** Initial window in segments. */
  initial: number;
  /** Initial slow start threshold in segments. */
  ssthresh: number;
  /** Segments the path can carry per round trip before one is lost. */
  capacity: number;
  /** Rounds in which the retransmission timer expires. */
  timeouts: number[];
  rounds: number;
}

export const DEFAULTS: Params = { initial: 10, ssthresh: 64, capacity: 40, timeouts: [], rounds: 40 };

/** RFC 5681, equation 4: half the data in flight, but at least two segments. */
export const halve = (flight: number) => Math.max(Math.floor(flight / 2), 2);

export function simulate(p: Params): Round[] {
  const out: Round[] = [];
  let cwnd = p.initial;
  let ssthresh = p.ssthresh;
  for (let round = 0; round < p.rounds; round++) {
    const phase: Phase = cwnd < ssthresh ? 'slow-start' : 'avoidance';
    if (p.timeouts.includes(round)) {
      out.push({ round, cwnd, ssthresh, phase, event: 'timeout', delivered: 0 });
      ssthresh = halve(cwnd);
      cwnd = 1;
      continue;
    }
    if (cwnd > p.capacity) {
      out.push({ round, cwnd, ssthresh, phase, event: 'dupacks', delivered: cwnd - 1 });
      ssthresh = halve(cwnd);
      cwnd = ssthresh;
      continue;
    }
    out.push({ round, cwnd, ssthresh, phase, delivered: cwnd });
    // Slow start grows by one segment per ACK, doubling per round trip, and hands over at ssthresh.
    cwnd = phase === 'slow-start' ? Math.min(cwnd * 2, Math.max(ssthresh, cwnd + 1)) : cwnd + 1;
  }
  return out;
}

/** Share of the path's capacity that was used, over all rounds. */
export const utilization = (rounds: Round[], capacity: number) => rounds.reduce((s, r) => s + Math.min(r.delivered, capacity), 0) / (rounds.length * capacity);

export const SOURCES: Source[] = [
  { rfc: 5681, section: '3.1', note: 'slow start and congestion avoidance; equation 4: ssthresh = max(FlightSize / 2, 2 * SMSS); after a timeout, cwnd = 1 segment' },
  { rfc: 5681, section: '3.2', note: 'fast retransmit and fast recovery after three duplicate ACKs' },
  { rfc: 6928, note: 'an initial window of ten segments' },
  { rfc: 6298, note: 'the retransmission timer' },
  { rfc: 9438, note: 'CUBIC, the default congestion control in Linux, Windows and macOS' },
  { rfc: 9293, section: '3.8', note: 'TCP data communication: windows and retransmission' },
];
