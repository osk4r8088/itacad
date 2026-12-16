import { useId, useState } from 'react';
import { t } from '../../i18n/lang';
import { SourceList } from '../../shared/components/SourceList';
import { HEADER, MODE_LABEL, MTUS, MTU_NOTE, SOURCES, send, totalLength, type Mode } from './logic';

const NODES = ['Host A', 'R1', 'R2', 'Host B'];
const parseSize = (s: string) => (/^\d{2,5}$/.test(s.trim()) ? Number(s) : undefined);

/** One packet across three links with different MTUs: fragmentation, or Path MTU Discovery with ICMP. */
export default function MtuTool() {
  const [text, setText] = useState('1500');
  const [mode, setMode] = useState<Mode>('ipv4');
  const [mtus, setMtus] = useState([1500, 1492, 1400]);
  const [blocked, setBlocked] = useState(false);
  const ids = { size: useId(), mode: useId(), blocked: useId(), err: useId() };

  const size = parseSize(text);
  const valid = size !== undefined && size > HEADER[mode] + 8 && size <= 65535;
  const out = valid ? send(size, mtus, mode, blocked) : undefined;
  const icmpName = mode === 'ipv6' ? t('ICMPv6 Packet Too Big') : t('ICMP Destination Unreachable, fragmentation needed');

  return (
    <div className="index tool mtu-tool">
      <h1>{t('MTU and fragmentation')}</h1>
      <p className="lead">{t('Send one packet across three links with different MTUs. With IPv4 and DF not set, routers cut it into fragments; with DF set, and always with IPv6, they drop it and tell the sender the size that fits.')}</p>

      <div className="tool-input">
        <div className="field">
          <label htmlFor={ids.size}>{t('Packet size in octets, IP header included')}</label>
          <input id={ids.size} className="mono" value={text} onChange={(e) => setText(e.target.value)} inputMode="numeric" aria-invalid={!valid} aria-describedby={valid ? undefined : ids.err} />
        </div>
        <div className="field">
          <label htmlFor={ids.mode}>{t('Protocol')}</label>
          <select id={ids.mode} value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
            {(Object.keys(MODE_LABEL) as Mode[]).map((m) => (
              <option key={m} value={m}>
                {t(MODE_LABEL[m])}
              </option>
            ))}
          </select>
        </div>
        {mtus.map((mtu, i) => (
          <div className="field" key={i}>
            <label htmlFor={`${ids.size}-link${i}`}>{t('MTU of link {n}', { n: i + 1 })}</label>
            <select id={`${ids.size}-link${i}`} value={mtu} onChange={(e) => setMtus(mtus.map((m, j) => (j === i ? Number(e.target.value) : m)))}>
              {MTUS.map((m) => (
                <option key={m} value={m}>
                  {m} ({t(MTU_NOTE[m])})
                </option>
              ))}
            </select>
          </div>
        ))}
        <label className="mtu-blocked" htmlFor={ids.blocked}>
          <input id={ids.blocked} type="checkbox" checked={blocked} disabled={mode === 'ipv4'} onChange={(e) => setBlocked(e.target.checked)} /> {t('A firewall on the way drops all ICMP')}
        </label>
      </div>

      {!valid && (
        <p id={ids.err} className="notice" role="alert">
          {t('Enter a packet size larger than the header, up to 65535 octets.')}
        </p>
      )}

      <section aria-labelledby="h-path">
        <h2 id="h-path">{t('The path')}</h2>
        <ol className="mtu-path">
          {NODES.map((n, i) => (
            <li key={n}>
              <span className="mtu-node">{n}</span>
              {i < mtus.length && (
                <span className={`mtu-link${mtus[i] === Math.min(...mtus) ? ' is-bottleneck' : ''}`}>
                  {t('link {n}', { n: i + 1 })}: <span className="mono">{mtus[i]}</span>
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {out && (
        <section aria-labelledby="h-result" aria-live="polite">
          <h2 id="h-result">{t('What happens')}</h2>
          {out.kind === 'fragmented' ? (
            <>
              <p>
                {out.perLink[out.perLink.length - 1].length === 1
                  ? t('The packet fits every link and arrives in one piece.')
                  : t('The packet arrives as {n} fragments. Host B keeps them until all are there and puts the payload back together by offset; if one is lost, the whole packet is lost.', { n: out.perLink[out.perLink.length - 1].length })}
              </p>
              {out.perLink.map((frags, i) => (
                <div key={i} className="table-scroll">
                  <table className="kv mtu-frags">
                    <caption>{t('On link {n} (MTU {mtu}), sent by {node}', { n: i + 1, mtu: mtus[i], node: NODES[i] })}</caption>
                    <thead>
                      <tr>
                        <th scope="col">Total Length</th>
                        <th scope="col">Fragment Offset</th>
                        <th scope="col">MF</th>
                        <th scope="col">{t('Payload octets')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {frags.map((f) => (
                        <tr key={f.offset}>
                          <td className="mono">{totalLength(f, mode)}</td>
                          <td className="mono">
                            {f.offset / 8} <span className="muted">({t('= octet {n}', { n: f.offset })})</span>
                          </td>
                          <td className="mono">{f.more ? 1 : 0}</td>
                          <td className="mono">{t('{from} to {to}', { from: f.offset, to: f.offset + f.data - 1 })}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </>
          ) : (
            <>
              <ol className="mtu-attempts">
                {out.attempts.map((a, i) => (
                  <li key={i}>
                    {a.droppedBefore === undefined
                      ? t('Host A sends {size} octets. The packet fits every link and arrives.', { size: a.size })
                      : a.icmpArrived
                        ? t('Host A sends {size} octets. {router} cannot forward it onto link {n} (MTU {mtu}), drops it and sends {icmp} with MTU {mtu}. Host A lowers its path MTU.', { size: a.size, router: NODES[a.droppedBefore], n: a.droppedBefore + 1, mtu: mtus[a.droppedBefore], icmp: icmpName })
                        : t('Host A sends {size} octets. {router} drops it and sends {icmp}, but the firewall drops that message. Host A hears nothing and sends the same size again.', { size: a.size, router: NODES[a.droppedBefore], icmp: icmpName })}
                  </li>
                ))}
              </ol>
              <p className={out.delivered ? '' : 'notice'}>
                {out.delivered
                  ? t('Path MTU: {mtu} octets. Host A remembers it for this destination and sends no larger packets there.', { mtu: out.pathMtu })
                  : t('A black hole: the connection is set up with small packets, then hangs as soon as full-size packets are sent. Without ICMP, only Packetization Layer PMTUD (RFC 4821) or a lowered MSS gets through.')}
              </p>
            </>
          )}
        </section>
      )}

      <div className="prose">
        <h2>How it works</h2>
        <p>
          The MTU (maximum transmission unit) is the largest IP packet a link can carry in one frame: 1500 octets on Ethernet, less where a tunnel or PPPoE adds its own header. The smallest MTU on a path, the path MTU, decides how large packets can be end to end. The sender only knows the MTU of its own link.
        </p>
        <p>
          In IPv4 with the Don&apos;t Fragment flag clear, a router that meets a packet too large for the next link splits it. Every fragment gets a copy of the header with the same Identification, a Fragment Offset that counts in units of 8 octets, and the More Fragments flag on all but the last. Fragments are only put back together at the destination, so a later router may split them again. Fragmentation costs work, and losing one fragment loses the whole packet, so it is avoided wherever possible.
        </p>
        <p>
          Path MTU Discovery avoids it: the sender sets DF (IPv6 routers never fragment at all), and a router that cannot forward the packet drops it and returns an ICMP message with the MTU of the next link. The sender lowers its packet size for that destination and tries again; TCP sends smaller segments. This only works if the ICMP messages come back. Firewalls that drop all ICMP cause black holes, which is why many routers also clamp the TCP MSS on tunnels.
        </p>
      </div>

      <section aria-labelledby="h-sources">
        <h2 id="h-sources">{t('Sources')}</h2>
        <SourceList sources={SOURCES} />
      </section>
    </div>
  );
}
