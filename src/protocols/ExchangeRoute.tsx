import { lang, t } from '../i18n/lang';
import { useEffect, useState } from 'react';
import type { Exchange } from '../shared/schema';
import { findEntry, type CatalogEntry } from './catalog';
import { applyOverlay } from './overlay';
import { ExchangePage } from './components/ExchangePage';
import { href, type Select } from '../app/router';
import { SiteHeader } from '../app/SiteHeader';
import { pageTitle } from '../shared/hub';

/** An exchange in the page language. translated is false while a German page shows English texts. */
type Loaded = { exchange: Exchange; translated: boolean };

const cache = new Map<string, Loaded>();

async function load(entry: CatalogEntry): Promise<Loaded> {
  const exchange = await entry.load();
  if (lang() === 'en') return { exchange, translated: true };
  if (!entry.de) return { exchange, translated: false };
  return { exchange: applyOverlay(exchange, await entry.de()), translated: true };
}

type State = { status: 'loading' } | ({ status: 'ready' } & Loaded) | { status: 'missing' } | { status: 'failed' };

/** Loads one exchange on demand, in the page language, and shows its page. Loaded exchanges stay cached. */
export default function ExchangeRoute({ id, step, select }: { id: string; step: number; select?: Select }) {
  const key = `${lang()}:${id}`;
  const [state, setState] = useState<State>(() => {
    const cached = cache.get(key);
    if (cached) return { status: 'ready', ...cached };
    return findEntry(id) ? { status: 'loading' } : { status: 'missing' };
  });

  useEffect(() => {
    const entry = findEntry(id);
    if (!entry) return setState({ status: 'missing' });
    const cached = cache.get(key);
    if (cached) return setState({ status: 'ready', ...cached });
    let active = true;
    setState({ status: 'loading' });
    load(entry)
      .then((loaded) => {
        cache.set(key, loaded);
        if (active) setState({ status: 'ready', ...loaded });
      })
      .catch(() => active && setState({ status: 'failed' }));
    return () => {
      active = false;
    };
  }, [id, key]);

  useEffect(() => {
    if (state.status === 'ready') document.title = pageTitle(state.exchange.title);
  }, [state]);

  if (state.status === 'ready') return <ExchangePage key={key} exchange={state.exchange} translated={state.translated} stepNumber={step} select={select} />;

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
