import { t } from '../../i18n/lang';
import type { LayerInstance, StructInstance } from '../schema';
import { osiName, tcpipName } from '../layers';
import { byteRange, segments } from '../lib/layout';
import { Prose } from './Prose';
import { SourceLink, SourceList } from './SourceList';

function HexDump({ bytes, highlight, label }: { bytes: Uint8Array; highlight?: [number, number]; label: string }) {
  if (bytes.length === 0) return null;
  const lines: number[] = [];
  for (let i = 0; i < bytes.length; i += 16) lines.push(i);
  return (
    <figure className="hex">
      <figcaption className="muted small">{label}</figcaption>
      <pre>
        {lines.map((start) => (
          <div key={start}>
            <span className="hex-offset">{start.toString(16).padStart(4, '0')}</span>
            {Array.from(bytes.subarray(start, start + 16), (b, i) => {
              const at = start + i;
              const on = highlight && at >= highlight[0] && at < highlight[1];
              return (
                <span key={i} className={on ? 'hex-on' : undefined}>
                  {' '}
                  {b.toString(16).padStart(2, '0')}
                </span>
              );
            })}
          </div>
        ))}
      </pre>
    </figure>
  );
}

function OptionCard({ item }: { item: StructInstance }) {
  return (
    <li className="option">
      <strong>{item.def.name}</strong>
      <Prose text={item.def.about} />
      <table>
        <tbody>
          {item.def.fields.map((f) => (
            <tr key={f.id}>
              <th scope="row">{f.name}</th>
              <td className="mono">{item.values[f.id].display}</td>
              <td className="muted">{f.about}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted">
        Source:{' '}
        {item.def.sources.map((s, i) => (
          <SourceLink key={i} source={s} />
        ))}
      </p>
    </li>
  );
}

export function FieldInfo({ inst, fieldId, onClose }: { inst: LayerInstance; fieldId: string; onClose: () => void }) {
  const seg = segments(inst, 0).find((s) => s.id === fieldId);
  if (!seg || !seg.field || !seg.value) return null;
  const { field, value } = seg;
  const size = value.bits % 8 === 0 ? t('{bits} bits ({octets} octets)', { bits: value.bits, octets: value.bits / 8 }) : t('{bits} bits', { bits: value.bits });

  return (
    <div className="info">
      <div className="info-head">
        <h3>{field.name}</h3>
        <button type="button" className="link-button" onClick={onClose}>
          {t('About the {name} layer', { name: inst.def.short })}
        </button>
      </div>
      <dl className="facts">
        <dt>{t('Value')}</dt>
        <dd className="mono value">{value.display}</dd>
        <dt>{t('Size')}</dt>
        <dd>
          {size}
          {field.bits === 'variable' && ` ${t('in this packet (variable)')}`}
        </dd>
        <dt>{t('Position')}</dt>
        <dd>
          {(seg.inTrailer ? t('trailer, bit {bit} (octet {octet}', { bit: seg.start, octet: Math.floor(seg.start / 8) }) : t('bit {bit} (octet {octet}', { bit: seg.start, octet: Math.floor(seg.start / 8) }))}
          {seg.start % 8 ? t(', bit {n} within it', { n: seg.start % 8 }) : ''})
        </dd>
      </dl>
      {value.note && <p className="note">{value.note}</p>}
      {value.unverified && (
        <p className="unverified-note">
          <strong>{t('Not verified:')}</strong> {value.unverified}
        </p>
      )}
      <Prose text={field.about} />
      {field.source && (
        <p className="small muted">
          {t('Source:')} <SourceLink source={field.source} />
        </p>
      )}
      {value.items && (
        <>
          <h4>{t('Contents')}</h4>
          <ol className="options">
            {value.items.map((it, i) => (
              <OptionCard key={i} item={it} />
            ))}
          </ol>
        </>
      )}
      <HexDump
        bytes={seg.inTrailer ? inst.trailerBytes! : inst.bytes}
        highlight={byteRange(seg)}
        label={(seg.inTrailer ? t('Trailer octets, highlighted: octets containing this field') : t('Header octets, highlighted: octets containing this field'))}
      />
    </div>
  );
}

export function LayerInfo({ layer }: { layer: LayerInstance }) {
  const def = layer.def;
  const osi = [...def.osi].sort((a, b) => b - a);
  return (
    <div className="info">
      <h3>{def.name}</h3>
      <p className="muted small">
        {t('OSI layer {n} ({names})', { n: osi.join(t(' and ')), names: osi.map(osiName).join(', ') })} &middot; {t('TCP/IP: {name} layer', { name: tcpipName(def.tcpip) })}
      </p>
      <Prose text={def.about} />
      {def.osiNote && (
        <p className="note">
          <strong>{t('Layer mapping:')}</strong> {def.osiNote}
        </p>
      )}
      <p className="muted small">{t('Click a field in the diagram for details.')}</p>
      <SourceList sources={def.sources} />
      <HexDump bytes={layer.bytes} label={t('Header octets ({n})', { n: layer.bytes.length })} />
      {layer.trailerBytes && layer.trailerBytes.length > 0 && <HexDump bytes={layer.trailerBytes} label={t('Trailer octets ({n})', { n: layer.trailerBytes.length })} />}
    </div>
  );
}
