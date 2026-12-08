import { CATALOG } from '../protocols/catalog';
import { LESSONS } from '../learn/registry';
import { SECTION_INFO, TOOLS, entryHref, toolsFor } from '../tools/registry';
import { href } from './router';
import { findTopic, readyTopics } from '../basics/catalog';

export type Section = 'basics' | 'protocols' | 'tools' | 'explore' | 'learn';

export interface Highlight {
  title: string;
  href: string;
}

export interface SiteSection {
  id: Section;
  /** Short name for the header navigation. */
  label: string;
  title: string;
  about: string;
  href: string;
  /** Number of ready entries, and how to call them. */
  count: () => number;
  unit: string;
  /** Two or three entries worth opening first, shown on the start page tile. */
  highlights: () => Highlight[];
}

const ready = <T extends { status?: string }>(list: T[]) => list.filter((e) => e.status === undefined || e.status === 'ready');

const protocol = (id: string): Highlight => {
  const e = CATALOG.find((c) => c.id === id)!;
  return { title: e.title, href: href.exchange(id) };
};
const tool = (id: string): Highlight => ({ title: TOOLS.find((t) => t.id === id)!.title, href: entryHref(id) });
const topic = (id: string): Highlight => {
  const t = findTopic(id)!;
  return { title: t.title, href: href.topic(t.category, t.id) };
};
const lesson = (id: string): Highlight => {
  const e = LESSONS.find((l) => l.id === id)!;
  return { title: e.title, href: e.exchange ? href.lesson(id, 1) : href.lesson(id) };
};

/** The description of a section, shown on the start page tile and as the lead of the section page. */
export const sectionAbout = (id: Section): string => SECTIONS.find((s) => s.id === id)!.about;

/** The sections of the site, in header order. The start page shows one tile per section. */
export const SECTIONS: SiteSection[] = [
  {
    id: 'basics',
    label: 'Basics',
    title: 'Basics & Concepts',
    about: 'The building blocks of IT explained from zero, from hardware and operating systems to security and databases.',
    get href() {
      return href.basics;
    },
    count: () => readyTopics().length,
    unit: 'topics',
    highlights: () => ['cpu', 'memory', 'network-devices'].map(topic),
  },
  {
    id: 'protocols',
    label: 'Protocols',
    title: 'Protocols',
    about: 'Follow a real exchange message by message and open every packet down to its header fields.',
    get href() {
      return href.protocols;
    },
    count: () => CATALOG.length,
    unit: 'protocols',
    highlights: () => ['tcp', 'dns', 'tls'].map(protocol),
  },
  {
    id: 'tools',
    label: 'Tools',
    title: SECTION_INFO.use.title,
    about: SECTION_INFO.use.about,
    get href() {
      return href.tools;
    },
    count: () => ready(toolsFor('use')).length,
    unit: 'tools',
    highlights: () => ['subnet', 'decoder', 'vlsm'].map(tool),
  },
  {
    id: 'explore',
    label: 'Explore',
    title: SECTION_INFO.understand.title,
    about: SECTION_INFO.understand.about,
    get href() {
      return href.explore;
    },
    count: () => ready(toolsFor('understand')).length,
    unit: 'models and references',
    highlights: () => ['tcp-states', 'raid', 'dns-records'].map(tool),
  },
  {
    id: 'learn',
    label: 'Learn',
    title: 'Learn',
    about: 'Lessons that tie the topics together, from the layer models to a complete page load, attacks and their defenses, with a quiz for each.',
    get href() {
      return href.learn;
    },
    count: () => ready(LESSONS).length,
    unit: 'lessons',
    highlights: () => ['layers', 'url-to-page', 'arp-spoofing'].map(lesson),
  },
];
