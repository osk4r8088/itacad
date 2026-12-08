import { t } from '../i18n/lang';
import { Suspense } from 'react';
import { ISSUES_URL, type HubEntry } from '../shared/hub';
import { ReadFirst } from './ReadFirst';

/** Shows one tool or lesson: loads its component, or explains that it is planned. */
export function HubEntryPage({ entry, id, back }: { entry: HubEntry | undefined; id: string; back: { label: string; href: string } }) {
  if (!entry)
    return (
      <p className="notice">
        {t('Unknown page "{id}".', { id })} <a href={back.href}>{back.label}</a>.
      </p>
    );

  if (entry.status === 'planned' || !entry.component)
    return (
      <div className="index">
        <h1>{entry.title}</h1>
        <p className="lead">{entry.summary}</p>
        <p className="notice">
          {t('Planned, not built yet.')}{' '}
          {entry.issue && (
            <>
              {t('Progress is tracked in')} <a href={`${ISSUES_URL}/${entry.issue}`}>{t('issue #{n}', { n: entry.issue })}</a>.{' '}
            </>
          )}
          <a href={back.href}>{back.label}</a>.
        </p>
      </div>
    );

  const Component = entry.component;
  return (
    <>
      <ReadFirst entry={{ entry: entry.id }} className="read-first read-first-bar" />
      <Suspense fallback={<p className="notice muted">{t('Loading {name}...', { name: entry.title })}</p>}>
        <Component />
      </Suspense>
    </>
  );
}
