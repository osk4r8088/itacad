import { t } from '../i18n/lang';
import { useState } from 'react';
import { SECTIONS } from './sections';
import { PATHS, resolveRef } from './entries';
import { LEVELS, type Level } from '../shared/levels';
import { ProgressNote, VisitedCount, VisitedTag } from '../shared/components/Progress';

/** Start page: a suggested path for the reader's level, then one tile per section. Everything comes from the registries. */
export function Home() {
  const [level, setLevel] = useState<Level>(1);
  const path = PATHS[level];
  return (
    <div className="index home">
      <p className="lead">
        {t('A visual guide to how computers and networks work, from the parts inside a machine to every field of a packet header.')}
      </p>

      <section className="start-here" aria-labelledby="h-start">
        <h2 id="h-start">{t('Start here: pick your level')}</h2>
        <div className="level-filter" role="group" aria-label={t('Your level')}>
          {([1, 2, 3] as Level[]).map((l) => (
            <button key={l} type="button" className="chip" aria-pressed={level === l} onClick={() => setLevel(l)}>
              {l} {t(LEVELS[l].name)}
            </button>
          ))}
        </div>
        <p className="muted">
          {path.about} <VisitedCount entries={path.steps.map((s) => s.ref)} className="progress-count" />
        </p>
        <ol>
          {path.steps.map((step) => {
            const info = resolveRef(step.ref)!;
            return (
              <li key={info.href}>
                <a href={info.href}>{info.title}</a> <VisitedTag entry={step.ref} />
                <span className="muted"> {step.why}</span>
              </li>
            );
          })}
        </ol>
        <ProgressNote />
      </section>

      <ul className="section-tiles" aria-label={t('Sections')}>
        {SECTIONS.map((s) => (
          <li key={s.id}>
            <section className="section-tile" aria-labelledby={`tile-${s.id}`}>
              <h2 id={`tile-${s.id}`}>
                <a href={s.href}>{t(s.title)}</a>
              </h2>
              <p>{t(s.about)}</p>
              <ul className="tile-highlights" aria-label={t('Highlights in {section}', { section: t(s.title) })}>
                {s.highlights().map((h) => (
                  <li key={h.href}>
                    <a href={h.href}>{h.title}</a>
                  </li>
                ))}
              </ul>
              <a className="tile-all" href={s.href}>
                {t('All {n} {unit}', { n: s.count(), unit: t(s.unit) })}
              </a>
            </section>
          </li>
        ))}
      </ul>
    </div>
  );
}
