import { t } from '../i18n/lang';
import { useEffect, useState } from 'react';
import type { Exchange } from '../shared/schema';
import { findEntry } from './catalog';
import { ExchangePage } from './components/ExchangePage';
import { href, type Select } from '../app/router';
import { SiteHeader } from '../app/SiteHeader';
import { pageTitle } from '../shared/hub';

const cache = new Map<string, Exchange>();

type State = { status: 'loading' } | { status: 'ready'; exchange: Exchange } | { status: 'missing' } | { status: 'failed' };

/** Loads one exchange on demand and shows its page. Loaded exchanges stay cached. */
export default function ExchangeRoute({ id, step, select }: { id: string; step: number; select?: Select }) {
  const [state, setState] = useState<State>(() => {
    const cached = cache.get(id);
    if (cached) return { status: 'ready', exchange: cached };
    return findEntry(id) ? { status: 'loading' } : { status: 'missing' };
  });

  useEffect(() => {
    const entry = findEntry(id);
    if (!entry) return setState({ status: 'missing' });
    const cached = cache.get(id);
    if (cached) return setState({ status: 'ready', exchange: cached });
    let active = true;
    setState({ status: 'loading' });
    entry
      .load()
      .then((exchange) => {
        cache.set(id, exchange);
        if (active) setState({ status: 'ready', exchange });
      })
      .catch(() => active && setState({ status: 'failed' }));
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (state.status === 'ready') document.title = pageTitle(state.exchange.title);
  }, [state]);

  if (state.status === 'ready') return <ExchangePage key={id} exchange={state.exchange} stepNumber={step} select={select} />;

  return (
    <>
      <SiteHeader current="protocols" />
      <main>
        {state.status === 'loading' && <p className="notice muted">Loading {findEntry(id)?.title ?? id}...</p>}
        {state.status === 'missing' && (
          <p className="notice">
            {t('Unknown protocol "{id}".', { id })} <a href={href.protocols}>{t('All protocols')}</a>.
          </p>
        )}
        {state.status === 'failed' && (
          <p className="notice">
            {t('Could not load this protocol. Reload the page to try again, or go to')} <a href={href.protocols}>{t('all protocols')}</a>.
          </p>
        )}
      </main>
    </>
  );
}
