import { useEffect, useState } from 'react';
import { loadLang, localize, setLangFromHash, splitLang } from '../i18n/lang';

/**
 * Hash routes work on any static host:
 *   #/                     start page
 *   #/protocols            protocol overview
 *   #/protocols/tcp/3      step 3 of the TCP exchange
 *   #/protocols/tcp/3/tcp/window  the same step with the Window field of the TCP header selected
 *   #/tools, #/tools/<id>  everyday tools, one tool
 *   #/explore, #/explore/<id>  models and references to explore, one of them
 *   #/learn, #/learn/<id>  learning content; lessons that are exchanges take a step: #/learn/<id>/<step>
 *   #/learn/quizzes/tcp    the quiz of one protocol
 *   #/basics, #/basics/<category>, #/basics/<category>/<topic>  Basics & Concepts
 *   #/basics/<category>/<topic>/term/<term>  a topic with one of its key terms highlighted
 *   #/basics/glossary      all key terms
 * Links of the old form #/tcp/3 redirect to #/protocols/tcp/3.
 * German pages carry the prefix #/de, as in #/de/protocols/tcp/3.
 */
/** A header, and optionally one of its fields, to select in the packet view of a step. */
export interface Select {
  layer: string;
  field?: string;
}

const selectPath = (select?: Select) => (select ? `/${select.layer}${select.field ? `/${select.field}` : ''}` : '');

export type Route =
  | { page: 'home' }
  | { page: 'protocols' }
  | { page: 'exchange'; id: string; step: number; select?: Select }
  | { page: 'tools' }
  | { page: 'tool'; id: string }
  | { page: 'explore' }
  | { page: 'explorer'; id: string }
  | { page: 'learn' }
  | { page: 'lesson'; id: string; step: number; select?: Select }
  | { page: 'quiz'; id: string }
  | { page: 'basics' }
  | { page: 'category'; id: string }
  | { page: 'topic'; category: string; id: string; term?: string }
  | { page: 'glossary' }
  | { page: 'redirect'; to: string };

// Every link gets the language prefix of the current page (see i18n/lang.ts).
export const href = {
  get home() { return localize('#/'); },
  get protocols() { return localize('#/protocols'); },
  exchange: (id: string, step = 1, select?: Select) => localize(`#/protocols/${id}/${step}${selectPath(select)}`),
  get tools() { return localize('#/tools'); },
  tool: (id: string) => localize(`#/tools/${id}`),
  get explore() { return localize('#/explore'); },
  explorer: (id: string) => localize(`#/explore/${id}`),
  get learn() { return localize('#/learn'); },
  lesson: (id: string, step?: number, select?: Select) => localize(step ? `#/learn/${id}/${step}${selectPath(select)}` : `#/learn/${id}`),
  get quizzes() { return localize('#/learn/quizzes'); },
  quiz: (id: string) => localize(`#/learn/quizzes/${id}`),
  get basics() { return localize('#/basics'); },
  category: (id: string) => localize(`#/basics/${id}`),
  topic: (category: string, id: string) => localize(`#/basics/${category}/${id}`),
  term: (category: string, topic: string, slug: string) => localize(`#/basics/${category}/${topic}/term/${slug}`),
  get glossary() { return localize('#/basics/glossary'); },
};

function stepOf(value: string | undefined): number {
  const step = Number(value);
  return Number.isInteger(step) && step > 0 ? step : 1;
}

export function parseRoute(hash: string): Route {
  const { lang, hash: rest0 } = splitLang(hash);
  const [section, id, rest, layer, field] = rest0.replace(/^#\/?/, '').split('/').filter(Boolean);
  const select = layer ? { select: { layer, ...(field ? { field } : {}) } } : {};
  switch (section) {
    case undefined:
      return { page: 'home' };
    case 'protocols':
      return id ? { page: 'exchange', id, step: stepOf(rest), ...select } : { page: 'protocols' };
    case 'tools':
      return id ? { page: 'tool', id } : { page: 'tools' };
    case 'explore':
      return id ? { page: 'explorer', id } : { page: 'explore' };
    case 'learn':
      if (id === 'quizzes' && rest) return { page: 'quiz', id: rest };
      return id ? { page: 'lesson', id, step: stepOf(rest), ...select } : { page: 'learn' };
    case 'basics':
      if (id === 'glossary') return { page: 'glossary' };
      if (id && rest) return { page: 'topic', category: id, id: rest, ...(layer === 'term' && field ? { term: field } : {}) };
      return id ? { page: 'category', id } : { page: 'basics' };
    default:
      // Old links: #/tcp/3 meant step 3 of TCP.
      return { page: 'redirect', to: localize(`#/protocols/${section}/${stepOf(id)}`, lang) };
  }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState(() => {
    setLangFromHash(window.location.hash);
    return parseRoute(window.location.hash);
  });
  useEffect(() => {
    const apply = () => {
      setLangFromHash(window.location.hash);
      setRoute(parseRoute(window.location.hash));
    };
    // Switching to German loads its strings first, so the page does not flash in English.
    const onChange = () => void loadLang(splitLang(window.location.hash).lang).then(apply);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

/** Changes the route without adding a history entry, for step changes and redirects. */
export function replaceHash(hash: string): void {
  window.history.replaceState(null, '', hash);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
