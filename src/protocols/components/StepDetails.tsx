import { t } from '../../i18n/lang';
import type { Exchange, OsiLayer, Step } from '../../shared/schema';
import { osiName } from '../../shared/layers';
import type { Selection } from '../../shared/components/PacketView';
import { useMemo } from 'react';
import { MATCHER } from '../../basics/terms/matcher';
import { linkStepDetails } from '../../basics/terms/exchange';
import { LinkedProse } from '../../basics/terms/LinkedText';
import { SourceLink } from '../../shared/components/SourceList';

/** OSI layers carried in the first capture of a step, as "1 Physical", "2 Data Link", ... */
function osiLayers(step: Step): string[] {
  const present = new Set(step.captures[0].layers.flatMap((l) => l.def.osi));
  return ([1, 2, 3, 4, 5, 6, 7] as OsiLayer[]).filter((o) => present.has(o)).map((o) => `${o} ${osiName(o)}`);
}

/** For exchanges that chain protocols: every fact learned so far, the new ones marked, the rest still unknown. */
function KnownSoFar({ exchange, index }: { exchange: Exchange; index: number }) {
  // A label can be learned again later with a new value (for example a poisoned ARP cache entry): show the latest.
  const facts = new Map<string, { value?: string; at: number; changes: number }>();
  exchange.steps.forEach((s, i) => {
    for (const l of s.learned ?? []) {
      const f = facts.get(l.label) ?? { at: i, changes: -1 };
      if (i <= index) facts.set(l.label, { value: l.value, at: i, changes: f.changes + 1 });
      else if (!facts.has(l.label)) facts.set(l.label, { at: i, changes: -1 });
    }
  });
  if (facts.size === 0) return null;
  return (
    <div className="known">
      <h3>{t('Known so far')}</h3>
      <dl>
        {[...facts].map(([label, f]) => (
          <div key={label} className={f.value === undefined ? 'unknown' : f.at === index ? (f.changes > 0 ? 'new changed' : 'new') : ''}>
            <dt>{label}</dt>
            <dd className="mono">
              {f.value ?? t('not yet known')}
              {f.value !== undefined && f.at === index && f.changes > 0 && <span className="changed-tag"> ({t('changed')})</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface Props {
  exchange: Exchange;
  step: Step;
  index: number;
  /** Page id for the key term links: "protocols/<id>" or "learn/<id>". */
  page: string;
  onSelectField: (s: Selection) => void;
}

export function StepDetails({ exchange, step, index, page, onSelectField }: Props) {
  const name = (id: string) => exchange.participants.find((p) => p.id === id)?.label ?? id;
  const layers = step.captures[0].layers;
  const fieldName = (layer: string, field: string) => {
    const def = layers.find((l) => l.def.id === layer)?.def;
    const f = def && [...def.fields, ...(def.trailer ?? [])].find((x) => x.id === field);
    return f ? `${def.name.replace(/ header$/, '')}: ${f.name}` : `${layer}.${field}`;
  };
  const d = step.details;
  const linked = useMemo(() => linkStepDetails(d, MATCHER, page), [d, page]);

  return (
    <div className="step-details">
      <h2>
        {t('Step {n}: {label}', { n: index + 1, label: step.label })}
      </h2>
      <p className="muted">
        {t('{from} to {to}', { from: name(step.from), to: name(step.to) })}
        {step.states && (
          <>
            {' '}
            &middot; {t('state after this step:')}{' '}
            {Object.entries(step.states)
              .map(([id, s]) => `${name(id)} ${s}`)
              .join(', ')}
          </>
        )}
      </p>
      <p className="muted osi-line">{t('OSI layers:')} {osiLayers(step).join(', ')}</p>
      <KnownSoFar exchange={exchange} index={index} />

      <h3>{t('In this step')}</h3>
      <LinkedProse paragraphs={linked.what} />
      <h3>{t('Why it works this way')}</h3>
      <LinkedProse paragraphs={linked.why} />

      {d.keyFields.length > 0 && (
        <>
          <h3>{t('Fields that matter')}</h3>
          <ul className="key-fields">
            {d.keyFields.map((k) => (
              <li key={`${k.layer}.${k.field}`}>
                <button type="button" className="chip" onClick={() => onSelectField({ layer: k.layer, field: k.field })}>
                  {fieldName(k.layer, k.field)}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {d.typical && (
        <>
          <h3>{t('Typical values')}</h3>
          <LinkedProse paragraphs={linked.typical!} />
        </>
      )}
      {d.wrong && (
        <>
          <h3>{t('What can go wrong')}</h3>
          <LinkedProse paragraphs={linked.wrong!} />
        </>
      )}
      {d.insight && (
        <div className="insight">
          <h3>{t('Insight')}</h3>
          <LinkedProse paragraphs={linked.insight!} />
        </div>
      )}

      <p className="step-sources muted">
        {t('Sources:')}{' '}
        {step.sources.map((s, i) => (
          <span key={i}>
            {i > 0 && ', '}
            <SourceLink source={s} />
          </span>
        ))}
      </p>
    </div>
  );
}
