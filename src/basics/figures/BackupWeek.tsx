import { useState } from 'react';
import { t } from '../../i18n/lang';
import { DAYS, latestRestorable, plan, restore, stored, type Kind, type Strategy } from './backup-week';

// Functions, so the labels follow the language of the page.
const strategies = (): { id: Strategy; label: string }[] => [
  { id: 'full', label: t('Full every night') },
  { id: 'incremental', label: t('Incremental') },
  { id: 'differential', label: t('Differential') },
];

const kindLabel = (k: Kind) => ({ full: t('Full'), incremental: t('Incremental'), differential: t('Differential') })[k];
const day = (d: number) => t(DAYS[d]);

const list = (days: number[]) => {
  const names = days.map(day);
  return names.length <= 2 ? names.join(t(' and ')) : `${names.slice(0, -1).join(', ')}${t(' and ')}${names[names.length - 1]}`;
};

/** A week of nightly backups: pick a night to restore and see which backups it needs; damage one to see what is lost. */
export default function BackupWeek() {
  const [strategy, setStrategy] = useState<Strategy>('incremental');
  const [target, setDay] = useState(3);
  const [damaged, setDamaged] = useState<Set<number>>(new Set());
  const nights = plan(strategy);
  const r = restore(strategy, target, damaged);
  const dayName = day(target);
  const latest = latestRestorable(strategy, damaged);

  const flip = (d: number) => {
    const next = new Set(damaged);
    if (next.has(d)) next.delete(d);
    else next.add(d);
    setDamaged(next);
  };

  return (
    <div className="bw-figure">
      <div className="bw-choice" role="group" aria-label={t('Kind of nightly backup')}>
        <span>{t('Nightly backups after the full one on Sunday')}</span>
        {strategies().map((s) => (
          <button key={s.id} type="button" className="chip" aria-pressed={strategy === s.id} onClick={() => setStrategy(s.id)}>
            {s.label}
          </button>
        ))}
      </div>

      <ol className="bw-week">
        {nights.map((n) => {
          const needed = r.needed.includes(n.day);
          const broken = damaged.has(n.day);
          return (
            <li key={n.day} className={`bw-night bw-${n.kind}${needed ? ' is-needed' : ''}${broken ? ' is-damaged' : ''}${n.day === target ? ' is-target' : ''}`}>
              <button type="button" className="bw-pick" aria-pressed={n.day === target} onClick={() => setDay(n.day)}>
                <span className="bw-day">{day(n.day)}</span>
                <span className="bw-kind">{kindLabel(n.kind)}</span>
                <span className="bw-size mono">{n.size} GB</span>
                <span className="bw-bar" style={{ width: `${Math.max(4, n.size)}%` }} aria-hidden="true" />
              </button>
              <label className="bw-damage">
                <input type="checkbox" checked={broken} onChange={() => flip(n.day)} /> {t('damaged')}
              </label>
            </li>
          );
        })}
      </ol>

      <p className="bw-result" aria-live="polite">
        {r.broken === undefined ? (
          <>
            <strong>{t('Restore the state of {day}:', { day: dayName })}</strong>{' '}
            {r.needed.length === 1 ? t('one backup') : t('{n} backups', { n: r.needed.length })}, {list(r.needed)}, {t('{n} GB to read.', { n: r.read })}
            {strategy === 'incremental' && target > 1 && <> {t('Every link of the chain has to be readable.')}</>}
            {strategy === 'differential' && target > 1 && <> {t('The nights in between are not needed.')}</>}
          </>
        ) : (
          <>
            <strong>{t('The state of {day} cannot be restored:', { day: dayName })}</strong> {t('the backup of {day} is damaged and the restore needs it.', { day: day(r.broken) })}{' '}
            {latest === undefined ? t('No night of this week can be restored at all.') : t('The latest state that can still be restored is that of {day}.', { day: day(latest) })}
          </>
        )}
      </p>
      <p className="bw-stats">
        {t('Stored this week:')} <span className="mono">{stored(strategy)} GB</span> {t('in 7 backups, for 100 GB of data.')}
      </p>
      <p className="vm-note">{t('Invented sizes, and every day changes different data, so the numbers add up exactly. Real software also compresses, removes duplicates and often works incrementally forever, as the next paragraph describes.')}</p>
    </div>
  );
}
