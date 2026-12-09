import { t } from '../i18n/lang';
import { useState } from 'react';
import { ISSUES_URL, type HubEntry } from '../shared/hub';
import type { Level } from '../shared/levels';
import { LevelBadge } from '../shared/components/LevelBadge';
import { LevelFilter } from '../shared/components/LevelFilter';
import { VisitedTag } from '../shared/components/Progress';

/** Cards for tools or learning content, with a level filter. Planned entries link to their GitHub issue. */
export function HubCards({ entries, link }: { entries: HubEntry[]; link: (id: string) => string }) {
  const [level, setLevel] = useState<Level | null>(null);
  const shown = level === null ? entries : entries.filter((e) => e.level === level);
  return (
    <>
      <LevelFilter value={level} onChange={setLevel} />
      <ul className="cards">
        {shown.map((e) => (
          <li key={e.id}>
            {e.status === 'ready' ? (
              <a className="card" href={link(e.id)}>
                <strong>{t(e.title)}</strong>
                <span>{t(e.summary)}</span>
                <LevelBadge level={e.level} />
                <VisitedTag entry={{ entry: e.id }} />
              </a>
            ) : (
              <a className="card planned" href={e.issue ? `${ISSUES_URL}/${e.issue}` : ISSUES_URL} title={t('Planned, opens the issue on GitHub')}>
                <strong>{t(e.title)}</strong>
                <span>{t(e.summary)}</span>
                <span className="tag">{e.issue ? t('Planned, issue #{n}', { n: e.issue }) : t('Planned')}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="muted">{t('Nothing at this level here yet.')}</p>}
    </>
  );
}
