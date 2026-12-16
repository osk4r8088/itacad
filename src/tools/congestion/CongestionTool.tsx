import { useId, useMemo, useState } from 'react';
import { t } from '../../i18n/lang';
import { SourceList } from '../../shared/components/SourceList';
import StepButtons from '../../basics/figures/StepButtons';
import { DEFAULTS, PHASE_LABEL, SOURCES, simulate, utilization, type Round } from './logic';

const W = 680;
const H = 280;
const PAD = { left: 40, right: 74, top: 14, bottom: 30 };

function explain(r: Round, next: Round | undefined): string {
  if (r.event === 'timeout')
    return t('The retransmission timer expired: no ACKs came back at all. TCP sets ssthresh to half the window ({s}) and starts again from one segment in slow start.', { s: next?.ssthresh ?? Math.max(Math.floor(r.cwnd / 2), 2) });
  if (r.event === 'dupacks')
    return t('The window of {c} segments is more than the path holds, so one segment is lost. Three duplicate ACKs reveal it: fast retransmit sends it again, and fast recovery halves the window to {s} instead of starting over.', { c: r.cwnd, s: next?.cwnd ?? Math.max(Math.floor(r.cwnd / 2), 2) });
  if (r.phase === 'slow-start') return t('Slow start: every ACK adds one segment, so the window doubles each round trip until it reaches ssthresh.');
  return t('Congestion avoidance: the window grows by one segment per round trip, probing carefully for more capacity.');
}

/** TCP congestion window over round trips: slow start, congestion avoidance, losses and timeouts. */
export default function CongestionTool() {
  const [capacity, setCapacity] = useState(DEFAULTS.capacity);
  const [ssthresh, setSsthresh] = useState(DEFAULTS.ssthresh);
  const [initial, setInitial] = useState(DEFAULTS.initial);
  const [timeouts, setTimeouts] = useState<number[]>([]);
  const [at, setAt] = useState(3);
  const ids = { cap: useId(), ss: useId(), iw: useId() };

  const rounds = useMemo(() => simulate({ ...DEFAULTS, capacity, ssthresh, initial, timeouts }), [capacity, ssthresh, initial, timeouts]);
  const r = rounds[at];
  const maxY = Math.ceil((Math.max(capacity, ...rounds.map((x) => x.cwnd)) * 1.15) / 10) * 10;
  const x = (round: number) => PAD.left + (round / rounds.length) * (W - PAD.left - PAD.right);
  const y = (v: number) => PAD.top + (1 - Math.min(v, maxY) / maxY) * (H - PAD.top - PAD.bottom);
  const step = (get: (r: Round) => number) => rounds.map((q, i) => `${i === 0 ? 'M' : 'L'}${x(q.round)},${y(get(q))} L${x(q.round + 1)},${y(get(q))}`).join(' ');
  const last = rounds[rounds.length - 1];
  const ticks = Array.from({ length: maxY / 10 + 1 }, (_, i) => i * 10).filter((v) => v % (maxY > 100 ? 40 : 20) === 0);

  return (
    <div className="index tool congestion-tool">
      <h1>{t('TCP congestion control')}</h1>
      <p className="lead">{t('How fast may a TCP sender send? It does not know the path, so it probes: the congestion window grows until a segment is lost, then shrinks. Change the path and add timeouts to see slow start, congestion avoidance and the sawtooth they make.')}</p>

      <div className="tool-input">
        <div className="field">
          <label htmlFor={ids.cap}>{t('Path holds {n} segments per round trip', { n: capacity })}</label>
          <input id={ids.cap} type="range" min={10} max={100} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor={ids.ss}>{t('Initial ssthresh {n} segments', { n: ssthresh })}</label>
          <input id={ids.ss} type="range" min={4} max={128} value={ssthresh} onChange={(e) => setSsthresh(Number(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor={ids.iw}>{t('Initial window')}</label>
          <select id={ids.iw} value={initial} onChange={(e) => setInitial(Number(e.target.value))}>
            <option value={1}>{t('1 segment (classic)')}</option>
            <option value={4}>{t('4 segments (RFC 5681 upper bound)')}</option>
            <option value={10}>{t('10 segments (RFC 6928, common today)')}</option>
          </select>
        </div>
      </div>

      <section aria-labelledby="h-chart">
        <h2 id="h-chart">{t('Congestion window per round trip')}</h2>
        <svg className="cc-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('Line chart of the congestion window and ssthresh over {n} round trips', { n: rounds.length })}>
          {ticks.map((v) => (
            <g key={v}>
              <line className="cc-grid" x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)} />
              <text className="cc-axis" x={PAD.left - 6} y={y(v) + 4} textAnchor="end">
                {v}
              </text>
            </g>
          ))}
          {rounds
            .filter((q) => q.round % 10 === 0)
            .map((q) => (
              <text key={q.round} className="cc-axis" x={x(q.round)} y={H - 10} textAnchor="middle">
                {q.round}
              </text>
            ))}
          <line className="cc-capacity" x1={PAD.left} x2={W - PAD.right} y1={y(capacity)} y2={y(capacity)} />
          <text className="cc-label" x={W - PAD.right + 6} y={y(capacity) + 4}>
            {t('path')}
          </text>
          <path className="cc-ssthresh" d={step((q) => q.ssthresh)} />
          {last.ssthresh <= maxY && (
            <text className="cc-label" x={W - PAD.right + 6} y={y(last.ssthresh) + (Math.abs(last.ssthresh - capacity) < maxY / 14 ? 16 : 4)}>
              ssthresh
            </text>
          )}
          <path className="cc-cwnd" d={step((q) => q.cwnd)} />
          <text className="cc-label cc-label-cwnd" x={W - PAD.right + 6} y={y(last.cwnd) - 6}>
            cwnd
          </text>
          {rounds
            .filter((q) => q.event)
            .map((q) =>
              q.event === 'timeout' ? (
                <rect key={q.round} className="cc-timeout" x={x(q.round + 0.5) - 5} y={y(q.cwnd) - 5} width={10} height={10} />
              ) : (
                <circle key={q.round} className="cc-loss" cx={x(q.round + 0.5)} cy={y(q.cwnd)} r={5} />
              ),
            )}
          <line className="cc-cursor" x1={x(at + 0.5)} x2={x(at + 0.5)} y1={PAD.top} y2={H - PAD.bottom} />
          {rounds.map((q) => (
            <rect key={q.round} className="cc-hit" x={x(q.round)} y={PAD.top} width={x(1) - x(0)} height={H - PAD.top - PAD.bottom} onClick={() => setAt(q.round)}>
              <title>{t('Round {r}: cwnd {c}, ssthresh {s}', { r: q.round, c: q.cwnd, s: q.ssthresh })}</title>
            </rect>
          ))}
        </svg>
        <p className="legend small">
          {t('x: round trips, y: segments. Select a round in the chart or step through it. A circle marks a loss found by three duplicate ACKs, a square a timeout.')}
        </p>

        <StepButtons value={at} max={rounds.length - 1} onChange={setAt}>
          <span className="mono">{t('Round {n}', { n: at })}</span>
        </StepButtons>
        <dl className="bits-readings" aria-live="polite">
          <div>
            <dt>cwnd</dt>
            <dd className="mono">{t('{n} segments', { n: r.cwnd })}</dd>
          </div>
          <div>
            <dt>ssthresh</dt>
            <dd className="mono">{t('{n} segments', { n: r.ssthresh })}</dd>
          </div>
          <div>
            <dt>{t('Phase')}</dt>
            <dd>{t(PHASE_LABEL[r.phase])}</dd>
          </div>
          <div>
            <dt>{t('Path used over all rounds')}</dt>
            <dd className="mono">{Math.round(utilization(rounds, capacity) * 100)} %</dd>
          </div>
        </dl>
        <p className="bits-note">{explain(r, rounds[at + 1])}</p>
        <div className="vm-presets">
          <button type="button" className="chip" onClick={() => setTimeouts(timeouts.includes(at) ? timeouts.filter((v) => v !== at) : [...timeouts, at])}>
            {timeouts.includes(at) ? t('Remove the timeout in round {n}', { n: at }) : t('Let the timer expire in round {n}', { n: at })}
          </button>
          {timeouts.length > 0 && (
            <button type="button" className="link-button" onClick={() => setTimeouts([])}>
              {t('Remove all timeouts')}
            </button>
          )}
        </div>
        <details>
          <summary>{t('All rounds as a table')}</summary>
          <div className="table-scroll">
            <table className="kv">
              <thead>
                <tr>
                  <th scope="col">{t('Round')}</th>
                  <th scope="col">cwnd</th>
                  <th scope="col">ssthresh</th>
                  <th scope="col">{t('Phase')}</th>
                  <th scope="col">{t('Event')}</th>
                </tr>
              </thead>
              <tbody>
                {rounds.map((q) => (
                  <tr key={q.round}>
                    <td>{q.round}</td>
                    <td className="mono">{q.cwnd}</td>
                    <td className="mono">{q.ssthresh}</td>
                    <td>{t(PHASE_LABEL[q.phase])}</td>
                    <td>{q.event === 'timeout' ? t('Timeout') : q.event === 'dupacks' ? t('Three duplicate ACKs') : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>

      <div className="prose">
        <h2>How it works</h2>
        <p>
          A TCP sender may have at most as much unacknowledged data in flight as the smaller of two windows allows: the receiver&apos;s window, which protects the receiver, and the congestion window (cwnd), which protects the network. Nobody tells the sender how much the path can carry, so it estimates. It starts small, raises cwnd as ACKs come back, and treats a lost segment as the sign that a queue somewhere overflowed.
        </p>
        <p>
          In <strong>slow start</strong>, each ACK adds one segment to cwnd, so the window doubles every round trip: slow only compared to sending everything at once. When cwnd reaches the slow start threshold (ssthresh), <strong>congestion avoidance</strong> takes over and adds just one segment per round trip. A loss that three duplicate ACKs reveal means data still flows, so TCP retransmits the missing segment at once (fast retransmit), sets ssthresh to half the data in flight and continues from there (fast recovery). A timeout means nothing came back at all; TCP sets ssthresh the same way but restarts from one segment.
        </p>
        <p>
          The result is the sawtooth: the window climbs past what the path holds, loses a segment, halves, and climbs again, so on average a single connection uses about three quarters of the path. This model follows Reno as RFC 5681 describes it, one step per round trip, with the path as a fixed number of segments; fast recovery therefore shows as an immediate halving, without the brief inflation of the window while the lost segment is repaired. Most systems today use CUBIC (RFC 9438), which grows along a cubic curve and reduces the window by less, and some use BBR, which measures bandwidth and delay instead of waiting for losses. The idea of probing and backing off is the same.
        </p>
      </div>

      <section aria-labelledby="h-sources">
        <h2 id="h-sources">{t('Sources')}</h2>
        <SourceList sources={SOURCES} />
      </section>
    </div>
  );
}
