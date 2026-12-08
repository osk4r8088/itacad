import { t } from '../../i18n/lang';
import { useState } from 'react';
import { CATALOG, navGroups } from '../catalog';
import { href } from '../../app/router';
import { sectionAbout } from '../../app/sections';
import type { Level } from '../../shared/levels';
import { LevelBadge } from '../../shared/components/LevelBadge';
import { LevelFilter } from '../../shared/components/LevelFilter';
import { VisitedCount, VisitedTag } from '../../shared/components/Progress';

/** Overview: all protocols, grouped by layer from top (application) to bottom (link), filterable by level. */
export function ProtocolIndex() {
  const [level, setLevel] = useState<Level | null>(null);
  const groups = navGroups()
    .map((g) => ({ ...g, entries: level === null ? g.entries : g.entries.filter((e) => e.level === level) }))
    .filter((g) => g.entries.length > 0);
  return (
    <div className="index">
      <p className="lead">{t(sectionAbout('protocols'))}</p>
      <p>
        <VisitedCount entries={CATALOG.map((p) => ({ protocol: p.id }))} />
      </p>
      <LevelFilter value={level} onChange={setLevel} />
      <div className="layer-map">
        {groups.map((g) => (
          <section key={g.group} className="layer-row">
            <h2>{t(g.group)}</h2>
            <ul className="cards">
              {g.entries.map((e) => (
                <li key={e.title}>
                  {e.id ? (
                    <a className="card" href={href.exchange(e.id)}>
                      <strong>{e.title}</strong>
                      <span>{e.summary}</span>
                      {e.level && <LevelBadge level={e.level} />}
                      <VisitedTag entry={{ protocol: e.id }} />
                    </a>
                  ) : (
                    <div className="card planned" aria-disabled="true">
                      <strong>{e.title}</strong>
                      <span>{t('Planned')}</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="muted small">{t('Shortcut on protocol pages: press / to switch protocol, arrow keys to step.')}</p>
    </div>
  );
}
