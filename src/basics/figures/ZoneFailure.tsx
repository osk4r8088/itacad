import { useState } from 'react';
import { t } from '../../i18n/lang';
import { LAYOUTS, REGIONS, ZONES, deploy, evaluate, zoneId, type Layout, type Sizing } from './zones';

// A function, so the labels follow the language of the page.
const statusLabel = (s: 'up' | 'overloaded' | 'failed-over' | 'down') => ({ up: t('Up'), overloaded: t('Up, but overloaded'), 'failed-over': t('Up in region 2'), down: t('Down') })[s];

/** Two regions with three zones each: place the application, switch zones off and see what survives. */
export default function ZoneFailure() {
  const [layout, setLayout] = useState<Layout>('two-zones');
  const [sizing, setSizing] = useState<Sizing>('one-spare');
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const d = deploy(layout);
  const o = evaluate(layout, sizing, failed);
  const flip = (z: string) => {
    const next = new Set(failed);
    if (next.has(z)) next.delete(z);
    else next.add(z);
    setFailed(next);
  };

  return (
    <div className="zn-figure">
      <div className="zn-controls" role="group" aria-label={t('Where the application runs')}>
        <span>{t('Runs in')}</span>
        {LAYOUTS.map((l) => (
          <button key={l.id} type="button" className="chip" aria-pressed={layout === l.id} onClick={() => setLayout(l.id)}>
            {t(l.label)}
          </button>
        ))}
      </div>
      <div className="zn-controls" role="group" aria-label={t('How the copies are sized')}>
        <span>{t('Each copy is sized')}</span>
        <button type="button" className="chip" aria-pressed={sizing === 'just-enough'} disabled={layout === 'one-zone'} onClick={() => setSizing('just-enough')}>
          {t('just for its share')}
        </button>
        <button type="button" className="chip" aria-pressed={sizing === 'one-spare'} disabled={layout === 'one-zone'} onClick={() => setSizing('one-spare')}>
          {t('to cover a lost zone')}
        </button>
      </div>

      <div className="zn-regions">
        {REGIONS.map((name, r) => (
          <div key={name} className="zn-region">
            <span className="zn-region-name">{t(name)}</span>
            <div className="zn-zones">
              {ZONES.map((z) => {
                const id = zoneId(r, z);
                const role = d.active.includes(id) ? 'active' : d.standby.includes(id) ? 'standby' : 'unused';
                const out = failed.has(id);
                const serving = o.serving.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    className={`zn-zone is-${role}${out ? ' is-out' : ''}${serving ? ' is-serving' : ''}`}
                    aria-pressed={out}
                    aria-label={`${t('Zone {id}', { id })}, ${role === 'unused' ? t('not used') : role === 'active' ? t('copy') : t('standby copy')}${out ? `, ${t('failed')}` : ''}. ${out ? t('Press to repair it.') : t('Press to fail it.')}`}
                    onClick={() => flip(id)}
                  >
                    <span className="zn-zone-name">{t('Zone {id}', { id })}</span>
                    <span className="zn-role">{out ? t('out') : role === 'active' ? t('copy') : role === 'standby' ? t('standby copy') : t('not used')}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="zn-controls">
        <button type="button" className="link-button" onClick={() => setFailed(new Set(ZONES.map((z) => zoneId(0, z))))}>
          {t('Lose all of region 1')}
        </button>
        <button type="button" className="link-button" onClick={() => setFailed(new Set())} disabled={failed.size === 0}>
          {t('Repair all')}
        </button>
      </div>

      <p className={`zn-status is-${o.status}`} aria-live="polite">
        <strong>{statusLabel(o.status)}.</strong> {o.explanation}
      </p>
      <p className="vm-note">{t('Select a zone to switch it off or on. A schematic picture: the number of zones, their distances and how failover works differ between providers.')}</p>
    </div>
  );
}
