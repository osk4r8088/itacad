import { useState } from 'react';
import { t } from '../../i18n/lang';
import { HOSTS, age, hostById, send, type Delivery, type Table } from './switching';

/** A frame crossing a switch while the MAC address table fills. */
export default function SwitchLearning() {
  const [table, setTable] = useState<Table>({});
  const [from, setFrom] = useState('A');
  const [to, setTo] = useState('C');
  const [last, setLast] = useState<{ d: Delivery; from: string; to: string } | undefined>(undefined);
  const [count, setCount] = useState(0);

  const go = () => {
    if (from === to) return;
    const d = send(table, from, to);
    setTable(d.table);
    setLast({ d, from, to });
    setCount(count + 1);
  };

  const portState = (port: number) => {
    if (!last) return '';
    if (port === last.d.inPort) return 'is-in';
    if (last.d.outPorts.includes(port)) return last.d.flooded ? 'is-flood' : 'is-out';
    return '';
  };

  return (
    <div className="sw-figure">
      <div className="sw-controls">
        <div className="vm-choice" role="group" aria-label={t('Sender')}>
          <span>{t('From')}</span>
          {HOSTS.map((h) => (
            <button key={h.id} type="button" className="chip" aria-pressed={from === h.id} onClick={() => setFrom(h.id)}>
              {h.id}
            </button>
          ))}
        </div>
        <div className="vm-choice" role="group" aria-label={t('Destination')}>
          <span>{t('To')}</span>
          {[...HOSTS.map((h) => h.id), 'broadcast'].map((id) => (
            <button key={id} type="button" className="chip" aria-pressed={to === id} disabled={id === from} onClick={() => setTo(id)}>
              {id === 'broadcast' ? t('Broadcast') : id}
            </button>
          ))}
        </div>
        <button type="button" className="chip sw-send" onClick={go} disabled={from === to}>
          {t('Send frame')}
        </button>
      </div>

      <div className="sw-diagram" aria-hidden="true">
        <div className="sw-box">Switch</div>
        <div className="sw-ports">
          {HOSTS.map((h) => {
            const s = portState(h.port);
            const took = last?.d.accepted.includes(h.id);
            return (
              <div key={h.id} className={`sw-port ${s}`}>
                <span className="sw-port-no">{t('Port {n}', { n: h.port })}</span>
                <span className="sw-link" />
                <span className={`sw-host${took ? ' is-took' : s === 'is-flood' ? ' is-dropped' : ''}`}>
                  <strong>{h.id}</strong>
                  <span className="mono">{h.mac.slice(-5)}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="sw-result" aria-live="polite">
        {last ? <Outcome {...last} /> : t('The table is empty: the switch has not seen any frame yet. Send one.')}
      </p>

      <table className="vm-table is-active sw-table">
        <caption>{t('MAC address table')}</caption>
        <thead>
          <tr>
            <th scope="col">{t('MAC address')}</th>
            <th scope="col">{t('Port')}</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(table).length === 0 ? (
            <tr>
              <td colSpan={2}>{t('empty')}</td>
            </tr>
          ) : (
            Object.entries(table)
              .sort((a, b) => a[1] - b[1])
              .map(([mac, port]) => (
                <tr key={mac} className={last?.d.learned.mac === mac && last.d.learned.isNew ? 'is-hit' : undefined}>
                  <td className="mono">{mac}</td>
                  <td className="mono">{port}</td>
                </tr>
              ))
          )}
        </tbody>
      </table>
      <div className="sw-controls">
        <button
          type="button"
          className="link-button"
          onClick={() => {
            setTable(age());
            setLast(undefined);
          }}
        >
          {t('Let a few quiet minutes pass (entries age out)')}
        </button>
        <span className="sw-count">{count === 1 ? t('1 frame sent') : t('{n} frames sent', { n: count })}</span>
      </div>
      <p className="vm-note">{t('One switch, one VLAN and one host per port. The addresses are invented, from the range for locally administered addresses.')}</p>
    </div>
  );
}

function Outcome({ d, from, to }: { d: Delivery; from: string; to: string }) {
  const src = hostById(from);
  const learned = <>{d.learned.isNew ? t('The switch learns that {mac} is on port {port}.', { mac: src.mac, port: src.port }) : t('It already knew {mac} on port {port} and refreshes the entry.', { mac: src.mac, port: src.port })} </>;
  if (to === 'broadcast')
    return (
      <>
        {learned}
        {t('A broadcast always goes out of all other ports: {ports}. Every other host takes it in.', { ports: d.outPorts.join(', ') })}
      </>
    );
  const dst = hostById(to);
  if (d.flooded)
    return (
      <>
        {learned}
        {t('{mac} is not in the table yet, so the switch floods the frame out of ports {ports}. Only {host} takes it in; the others see a destination that is not theirs and drop it.', { mac: dst.mac, ports: d.outPorts.join(', '), host: to })}
      </>
    );
  return (
    <>
      {learned}
      {t('{mac} is in the table on port {port}, so the frame goes out of that one port only. The other hosts never see it.', { mac: dst.mac, port: dst.port })}
    </>
  );
}
