import { useId, useState } from 'react';
import { t } from '../../i18n/lang';
import { SourceList } from '../../shared/components/SourceList';
import { formatIpv4, parseIpv4, toBits, type Ipv4 } from '../subnet/logic';
import { EXAMPLES, ROUTES, SOURCES, agreeingBits, covers, formatRoute, lookup, type Route } from './logic';

/** 32 bits in four octets. Bits within the route's prefix are marked as agreeing or as the first difference. */
function Bits({ value, prefix, agree }: { value: Ipv4; prefix: number; agree: number }) {
  const bits = toBits(value);
  return (
    <td className="bits" aria-hidden="true">
      {[0, 1, 2, 3].map((octet) => (
        <span key={octet} className="octet">
          {bits
            .slice(octet * 8, octet * 8 + 8)
            .split('')
            .map((b, i) => {
              const pos = octet * 8 + i;
              const kind = pos >= prefix ? 'host' : pos < agree ? 'net' : pos === agree ? 'miss' : 'host';
              return (
                <span key={pos} className={`bit ${kind}${pos === prefix && prefix > 0 ? ' edge' : ''}`}>
                  {b}
                </span>
              );
            })}
        </span>
      ))}
    </td>
  );
}

const nextHop = (r: Route) => (r.via === undefined ? t('directly connected') : formatIpv4(r.via));

/** Longest prefix match: one destination against a small routing table, bit by bit. */
export default function RoutingTool() {
  const [text, setText] = useState(EXAMPLES[2].destination);
  const [off, setOff] = useState<string[]>([]);
  const inputId = useId();
  const errorId = useId();

  const destination = parseIpv4(text);
  const enabled = ROUTES.filter((r) => !off.includes(r.id));
  const winner = destination === undefined ? undefined : lookup(destination, enabled);
  const toggle = (id: string) => setOff(off.includes(id) ? off.filter((x) => x !== id) : [...off, id]);

  return (
    <div className="index tool routing-tool">
      <h1>{t('Routing table lookup')}</h1>
      <p className="lead">{t('Enter a destination address and see how a router compares it with every route, bit by bit. Of all routes that match, the one with the longest prefix wins. Switch routes off to see which one takes over.')}</p>

      <div className="tool-input">
        <div className="field">
          <label htmlFor={inputId}>{t('Destination address')}</label>
          <input
            id={inputId}
            className="mono"
            value={text}
            onChange={(e) => setText(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={destination === undefined}
            aria-describedby={destination === undefined ? errorId : undefined}
          />
        </div>
        <p className="examples small">
          {t('Examples:')}{' '}
          {EXAMPLES.map((ex) => (
            <button key={ex.destination} type="button" className="link-button" onClick={() => setText(ex.destination)}>
              {t(ex.label)}
            </button>
          ))}
        </p>
      </div>

      {destination === undefined && (
        <p id={errorId} className="notice" role="alert">
          {t('"{text}" is not an IPv4 address: four numbers from 0 to 255, separated by dots, without leading zeros.', { text })}
        </p>
      )}

      {destination !== undefined && (
        <>
          <section aria-labelledby="h-compare">
            <h2 id="h-compare">{t('Every route, bit by bit')}</h2>
            <div className="table-scroll">
              <table className="bit-table routing-table">
                <tbody>
                  <tr>
                    <th scope="row">{t('Destination')}</th>
                    <Bits value={destination} prefix={32} agree={32} />
                    <td className="mono">{formatIpv4(destination)}</td>
                  </tr>
                  {ROUTES.map((r) => {
                    const on = !off.includes(r.id);
                    const agree = agreeingBits(r, destination);
                    const match = covers(r, destination);
                    return (
                      <tr key={r.id} className={`${r === winner ? 'is-winner' : ''}${on ? '' : ' is-off'}`}>
                        <th scope="row">
                          <label className="routing-route">
                            <input type="checkbox" checked={on} onChange={() => toggle(r.id)} />
                            <span className="mono">{formatRoute(r)}</span>
                          </label>
                        </th>
                        <Bits value={r.network} prefix={r.prefix} agree={agree} />
                        <td>
                          {!on
                            ? t('switched off')
                            : match
                              ? r === winner
                                ? t('matches {n} bits, longest: wins', { n: r.prefix })
                                : t('matches {n} bits', { n: r.prefix })
                              : t('differs at bit {n} from the left', { n: agree + 1 })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="legend small">
              <span className="bit net">1</span> {t('prefix bits that agree with the destination')} <span className="bit miss">0</span> {t('first bit that differs')} <span className="bit host">0</span> {t('bits after the prefix, not compared')}
            </p>
          </section>

          <section aria-labelledby="h-result">
            <h2 id="h-result">{t('Result')}</h2>
            {winner ? (
              <table className="kv">
                <tbody>
                  <tr>
                    <th scope="row">{t('Winning route')}</th>
                    <td className="mono">{formatRoute(winner)}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t('Meaning')}</th>
                    <td>{t(winner.about)}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t('Next hop')}</th>
                    <td className="mono">{nextHop(winner)}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t('Interface')}</th>
                    <td className="mono">{winner.iface}</td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <p className="notice">{t('No route matches. The router drops the packet and returns ICMP Destination Unreachable (network unreachable) to the sender.')}</p>
            )}
          </section>
        </>
      )}

      <section aria-labelledby="h-table">
        <h2 id="h-table">{t('The routing table')}</h2>
        <div className="table-scroll">
          <table className="kv routing-list">
            <thead>
              <tr>
                <th scope="col">{t('Route')}</th>
                <th scope="col">{t('Next hop')}</th>
                <th scope="col">{t('Interface')}</th>
                <th scope="col">{t('Meaning')}</th>
              </tr>
            </thead>
            <tbody>
              {ROUTES.map((r) => (
                <tr key={r.id}>
                  <td className="mono">{formatRoute(r)}</td>
                  <td className="mono">{nextHop(r)}</td>
                  <td className="mono">{r.iface}</td>
                  <td>{t(r.about)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="prose">
        <h2>How it works</h2>
        <p>
          A route says: destinations whose first n bits equal this network go to this next hop. For each packet the router compares the destination address with the network of every route, but only over the route&apos;s prefix length. Every route whose prefix bits all agree is a match. A /0 route compares no bits at all, so the default route matches every destination.
        </p>
        <p>
          When several routes match, the one with the longest prefix wins, because it describes the destination most precisely. The order of the routes in the table does not matter. That lets a network announce one large block, such as 10.0.0.0/8, and still send parts of it elsewhere with more specific routes, down to a single host with a /32.
        </p>
        <p>
          Routers do not walk through the table route by route as this page does. They keep the routes in a tree of prefixes (a trie), or in special memory (TCAM) that compares all routes at once, so a lookup takes the same short time whether the table holds ten routes or the close to a million of the global internet table. IPv6 uses the same rule with 128-bit addresses.
        </p>
      </div>

      <section aria-labelledby="h-sources">
        <h2 id="h-sources">{t('Sources')}</h2>
        <SourceList sources={SOURCES} />
      </section>
    </div>
  );
}
