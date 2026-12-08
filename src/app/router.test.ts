import { describe, expect, it } from 'vitest';
import { href, parseRoute } from './router';

describe('parseRoute', () => {
  it.each([
    ['', { page: 'home' }],
    ['#/', { page: 'home' }],
    ['#/protocols', { page: 'protocols' }],
    ['#/protocols/tcp', { page: 'exchange', id: 'tcp', step: 1 }],
    ['#/protocols/tcp/3', { page: 'exchange', id: 'tcp', step: 3 }],
    ['#/protocols/tcp/0', { page: 'exchange', id: 'tcp', step: 1 }],
    ['#/protocols/tcp/3/tcp', { page: 'exchange', id: 'tcp', step: 3, select: { layer: 'tcp' } }],
    ['#/protocols/tcp/3/tcp/window', { page: 'exchange', id: 'tcp', step: 3, select: { layer: 'tcp', field: 'window' } }],
    ['#/learn/url-to-page/7/dns/question', { page: 'lesson', id: 'url-to-page', step: 7, select: { layer: 'dns', field: 'question' } }],
    ['#/tools', { page: 'tools' }],
    ['#/tools/subnet', { page: 'tool', id: 'subnet' }],
    ['#/explore', { page: 'explore' }],
    ['#/explore/raid', { page: 'explorer', id: 'raid' }],
    ['#/learn', { page: 'learn' }],
    ['#/learn/attacks', { page: 'lesson', id: 'attacks', step: 1 }],
    ['#/learn/url-to-page/7', { page: 'lesson', id: 'url-to-page', step: 7 }],
    ['#/learn/quizzes', { page: 'lesson', id: 'quizzes', step: 1 }],
    ['#/learn/quizzes/tcp', { page: 'quiz', id: 'tcp' }],
    ['#/basics', { page: 'basics' }],
    ['#/basics/hardware', { page: 'category', id: 'hardware' }],
    ['#/basics/hardware/cpu', { page: 'topic', category: 'hardware', id: 'cpu' }],
    ['#/basics/glossary', { page: 'glossary' }],
    ['#/basics/os/virtual-memory/term/page-table', { page: 'topic', category: 'os', id: 'virtual-memory', term: 'page-table' }],
    ['#/basics/os/virtual-memory/other/page-table', { page: 'topic', category: 'os', id: 'virtual-memory' }],
    ['#/tcp/3', { page: 'redirect', to: '#/protocols/tcp/3' }],
    ['#/dns', { page: 'redirect', to: '#/protocols/dns/1' }],
    ['#/de', { page: 'home' }],
    ['#/de/', { page: 'home' }],
    ['#/de/protocols/tcp/3', { page: 'exchange', id: 'tcp', step: 3 }],
    ['#/de/basics/hardware', { page: 'category', id: 'hardware' }],
    ['#/de/tcp/3', { page: 'redirect', to: '#/de/protocols/tcp/3' }],
    ['#/design', { page: 'redirect', to: '#/protocols/design/1' }],
  ])('%s', (hash, route) => {
    expect(parseRoute(hash)).toEqual(route);
  });

  it('round-trips the link helpers', () => {
    expect(parseRoute(href.exchange('tls', 4))).toEqual({ page: 'exchange', id: 'tls', step: 4 });
    expect(parseRoute(href.exchange('tcp', 1, { layer: 'tcp', field: 'options' }))).toEqual({ page: 'exchange', id: 'tcp', step: 1, select: { layer: 'tcp', field: 'options' } });
    expect(parseRoute(href.lesson('syn-flood', 2, { layer: 'ipv4' }))).toEqual({ page: 'lesson', id: 'syn-flood', step: 2, select: { layer: 'ipv4' } });
    expect(parseRoute(href.tool('decoder'))).toEqual({ page: 'tool', id: 'decoder' });
    expect(parseRoute(href.quiz('dns'))).toEqual({ page: 'quiz', id: 'dns' });
    expect(parseRoute(href.topic('hardware', 'memory'))).toEqual({ page: 'topic', category: 'hardware', id: 'memory' });
  });
});
