import { useId, useState } from 'react';
import { t } from '../../i18n/lang';
import { SourceList } from '../../shared/components/SourceList';
import { formatIpv4, parseIpv4 } from '../subnet/logic';
import { ACTION_LABEL, CHECK_LABEL, DEFAULT_POLICY, EXAMPLES, RULES, SOURCES, evaluate, type Example, type Protocol, type Rule } from './logic';

const proto = (r: Rule) => (r.proto === undefined ? t('any') : r.port === undefined ? r.proto.toUpperCase() : `${r.proto.toUpperCase()} ${r.port}`);
const parsePort = (s: string) => (/^\d{1,5}$/.test(s.trim()) && Number(s) <= 65535 ? Number(s) : undefined);

/** A packet against an ordered firewall rule set: first match, default policy, and the connection table. */
export default function FirewallTool() {
  const [order, setOrder] = useState(RULES.map((r) => r.id));
  const [off, setOff] = useState<string[]>([]);
  const [stateful, setStateful] = useState(true);
  const [form, setForm] = useState<Example>(EXAMPLES[0]);
  const ids = { src: useId(), srcPort: useId(), dst: useId(), proto: useId(), port: useId(), stateful: useId() };

  const rules = order.map((id) => RULES.find((r) => r.id === id)!).filter((r) => !off.includes(r.id));
  const src = parseIpv4(form.src);
  const dst = parseIpv4(form.dst);
  const ports = form.proto !== 'icmp';
  const valid = src !== undefined && dst !== undefined && (!ports || (form.port !== undefined && form.srcPort !== undefined));
  const verdict = valid ? evaluate({ src, dst, proto: form.proto, srcPort: ports ? form.srcPort : undefined, port: ports ? form.port : undefined }, rules, stateful) : undefined;

  const move = (id: string, by: -1 | 1) => {
    const i = order.indexOf(id);
    const j = i + by;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[i], next[j]] = [next[j], next[i]];
    setOrder(next);
  };
  const set = (patch: Partial<Example>) => setForm({ ...form, ...patch });
  const decidingRule = verdict && verdict.by !== 'default' && verdict.by !== 'established' ? RULES.find((r) => r.id === verdict.by) : undefined;

  return (
    <div className="index tool firewall-tool">
      <h1>{t('Firewall rule evaluator')}</h1>
      <p className="lead">{t('Send a packet through a firewall and see which rule decides. The rules are checked from the top, the first one that matches wins, and a packet no rule matches gets the default policy. Reorder or switch off rules to see what changes.')}</p>

      <div className="tool-input firewall-input">
        <div className="field">
          <label htmlFor={ids.src}>{t('Source address')}</label>
          <input id={ids.src} className="mono" value={form.src} onChange={(e) => set({ src: e.target.value })} aria-invalid={src === undefined} spellCheck={false} autoComplete="off" />
        </div>
        <div className="field">
          <label htmlFor={ids.srcPort}>{t('Source port')}</label>
          <input id={ids.srcPort} className="mono" value={form.srcPort ?? ''} disabled={!ports} onChange={(e) => set({ srcPort: parsePort(e.target.value) })} inputMode="numeric" />
        </div>
        <div className="field">
          <label htmlFor={ids.dst}>{t('Destination address')}</label>
          <input id={ids.dst} className="mono" value={form.dst} onChange={(e) => set({ dst: e.target.value })} aria-invalid={dst === undefined} spellCheck={false} autoComplete="off" />
        </div>
        <div className="field">
          <label htmlFor={ids.proto}>{t('Protocol')}</label>
          <select id={ids.proto} value={form.proto} onChange={(e) => set({ proto: e.target.value as Protocol })}>
            <option value="tcp">TCP</option>
            <option value="udp">UDP</option>
            <option value="icmp">ICMP</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor={ids.port}>{t('Destination port')}</label>
          <input id={ids.port} className="mono" value={form.port ?? ''} disabled={!ports} onChange={(e) => set({ port: parsePort(e.target.value) })} inputMode="numeric" />
        </div>
        <p className="examples small">
          {t('Examples:')}{' '}
          {EXAMPLES.map((ex) => (
            <button key={ex.label} type="button" className="link-button" onClick={() => setForm(ex)}>
              {t(ex.label)}
            </button>
          ))}
        </p>
        <label className="firewall-stateful" htmlFor={ids.stateful}>
          <input id={ids.stateful} type="checkbox" checked={stateful} onChange={(e) => setStateful(e.target.checked)} /> {t('Stateful: answers to accepted connections pass through the connection table')}
        </label>
      </div>

      {!valid && (
        <p className="notice" role="alert">
          {t('Enter two IPv4 addresses and, for TCP and UDP, both ports (0 to 65535).')}
        </p>
      )}

      <section aria-labelledby="h-rules">
        <h2 id="h-rules">{t('Rules, checked from the top')}</h2>
        <div className="table-scroll">
          <table className="kv firewall-rules">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">{t('Action')}</th>
                <th scope="col">{t('Source')}</th>
                <th scope="col">{t('Destination')}</th>
                <th scope="col">{t('Protocol')}</th>
                <th scope="col">{t('This packet')}</th>
              </tr>
            </thead>
            <tbody>
              {order.map((id, i) => {
                const r = RULES.find((x) => x.id === id)!;
                const on = !off.includes(id);
                const c = verdict && on ? verdict.checks[rules.indexOf(r)] : undefined;
                return (
                  <tr key={id} className={`${verdict?.by === id ? 'is-decider' : ''}${on ? '' : ' is-off'}`}>
                    <td>
                      <span className="firewall-controls">
                        <input type="checkbox" checked={on} onChange={() => setOff(on ? [...off, id] : off.filter((x) => x !== id))} aria-label={t('Rule {n} on', { n: i + 1 })} />
                        {i + 1}
                        <button type="button" className="chip" onClick={() => move(id, -1)} disabled={i === 0} aria-label={t('Move rule {n} up', { n: i + 1 })}>
                          ↑
                        </button>
                        <button type="button" className="chip" onClick={() => move(id, 1)} disabled={i === order.length - 1} aria-label={t('Move rule {n} down', { n: i + 1 })}>
                          ↓
                        </button>
                      </span>
                    </td>
                    <td className={`firewall-action is-${r.action}`}>{t(ACTION_LABEL[r.action])}</td>
                    <td className="mono" data-label={t('Source')}>{r.src ?? t('any')}</td>
                    <td className="mono" data-label={t('Destination')}>{r.dst ?? t('any')}</td>
                    <td className="mono" data-label={t('Protocol')}>{proto(r)}</td>
                    <td className="firewall-check">{!on ? t('switched off') : c === undefined ? '' : c === 'skipped' ? t('not checked') : t(CHECK_LABEL[c])}</td>
                  </tr>
                );
              })}
              <tr className={verdict?.by === 'default' ? 'is-decider' : ''}>
                <td />
                <td className={`firewall-action is-${DEFAULT_POLICY}`}>{t(ACTION_LABEL[DEFAULT_POLICY])}</td>
                <td colSpan={3}>{t('Default policy: everything no rule matched')}</td>
                <td className="firewall-check">{verdict?.by === 'default' ? t('applies') : ''}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {verdict && (
        <section aria-labelledby="h-verdict" aria-live="polite">
          <h2 id="h-verdict">{t('Result')}</h2>
          <p className={`firewall-verdict is-${verdict.action}`}>
            <strong>{t(ACTION_LABEL[verdict.action])}</strong>
            {': '}
            {verdict.by === 'established'
              ? t('the packet answers a connection that {host} opened and the rules accepted, so it passes through the connection table without checking the rules.', { host: formatIpv4(dst!) })
              : verdict.by === 'default'
                ? t('no rule matched, so the default policy decides. The sender hears nothing and waits until it times out.')
                : verdict.action === 'reject'
                  ? t('rule {n}: {about}. The sender gets a TCP RST or ICMP Destination Unreachable and reports the connection as refused at once.', { n: order.indexOf(verdict.by) + 1, about: t(decidingRule!.about) })
                  : t('rule {n}: {about}.', { n: order.indexOf(verdict.by) + 1, about: t(decidingRule!.about) })}
          </p>
        </section>
      )}

      <div className="prose">
        <h2>How it works</h2>
        <p>
          The firewall compares the packet with one rule after the other. A rule matches when every field it names agrees with the packet: the source and destination are inside its address blocks, and protocol and destination port are the same. Fields a rule leaves out match anything. The first matching rule decides; the rules below it are not looked at. Unlike routing, where the most specific route wins, a firewall takes the first match, so a broad rule placed too high shadows the narrower rules beneath it. Try moving rule 4 to the top: the web server can no longer reach the database.
        </p>
        <p>
          A stateful firewall checks its connection table before the rules. The office client&apos;s request to a web server was accepted by a rule, so the firewall recorded the connection, and the answer from port 443 passes without a rule of its own. Switch stateful off and the answer falls through to the default policy: a stateless filter would need an extra rule that lets in TCP from port 443 to any high port, which is far wider than needed. A packet that only pretends to be an answer, for a connection the rules never accepted, finds no entry and is checked against the rules like any other.
        </p>
        <p>
          Real firewalls add more fields (interfaces, direction, source ports, connection states as rule conditions), but the evaluation is the same. This model treats the connection as established as soon as the opening packet would pass the rules; real connection tracking also follows TCP states and removes idle entries after a timeout.
        </p>
      </div>

      <section aria-labelledby="h-sources">
        <h2 id="h-sources">{t('Sources')}</h2>
        <SourceList sources={SOURCES} />
      </section>
    </div>
  );
}
