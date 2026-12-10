import { t } from '../../i18n/lang';
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Exchange } from '../../shared/schema';
import { href, replaceHash } from '../../app/router';
import { NetworkView } from './NetworkView';
import { SequenceView } from './SequenceView';
import { StepControls } from './StepControls';
import { StepDetails } from './StepDetails';
import { PacketView, type Selection } from '../../shared/components/PacketView';
import { SourceList } from '../../shared/components/SourceList';
import { MATCHER } from '../../basics/terms/matcher';
import { exchangePage, linkAbout } from '../../basics/terms/exchange';
import { LinkedProse, LinkedText } from '../../basics/terms/LinkedText';
import { FlowTable } from './FlowTable';
import { ProtocolSwitcher } from './ProtocolSwitcher';
import { SearchButton } from '../../search/SearchButton';
import { LangSwitch, UntranslatedNote } from '../../i18n/LangSwitch';
import { PhaseBar } from './PhaseBar';
import { SITE_NAME } from '../../shared/hub';
import { hasQuiz } from '../../quizzes/catalog';
import { ReadFirst } from '../../app/ReadFirst';
import { resolveRef } from '../../app/entries';
import { LevelBadge } from '../../shared/components/LevelBadge';
import type { EntryRef } from '../../shared/refs';

/** Relative width of the sequence column in the dashboard: more lifelines need more room. */
function seqWeight(exchange: Exchange): string {
  const n = exchange.participants.filter((p) => p.lifeline).length;
  return `${n <= 2 ? 0.95 : n === 3 ? 1.25 : n === 4 ? 1.5 : 1.8}fr`;
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The selection a link asks for if this step has that header and field, otherwise the first key field of the step. */
function defaultSelection(exchange: Exchange, index: number, wanted?: Selection): Selection {
  const layer = wanted && exchange.steps[index].captures[0].layers.find((l) => l.def.id === wanted.layer);
  if (layer) return wanted.field && wanted.field in layer.values ? wanted : { layer: wanted.layer };
  const first = exchange.steps[index].details.keyFields[0];
  return first ? { layer: first.layer, field: first.field } : { layer: exchange.steps[index].captures[0].layers.at(-1)!.def.id };
}

interface Props {
  exchange: Exchange;
  stepNumber: number;
  /** Link of a step; protocol pages use #/protocols/<id>/<n>, lessons their own route. */
  stepHref?: (step: number) => string;
  /** Replaces the protocol menu in the top bar, for example with the lesson title. */
  crumb?: ReactNode;
  /** The entry this exchange belongs to, for its level and Read first links; a protocol by default. */
  entry?: EntryRef;
  /** A header or field named in the link, selected in the packet view. */
  select?: Selection;
  /** The texts of the exchange are in the page language; header field descriptions may still be English. */
  translated?: boolean;
}

export function ExchangePage({ exchange, stepNumber, stepHref, crumb, entry, select, translated }: Props) {
  const count = exchange.steps.length;
  const index = Math.min(Math.max(stepNumber, 1), count) - 1;
  const step = exchange.steps[index];

  const [link, setLink] = useState<string | null>(null);
  const [selection, setSelection] = useState<Selection>(() => defaultSelection(exchange, index, select));
  const [playing, setPlaying] = useState(false);

  const goTo = useCallback(
    (i: number) => {
      const clamped = Math.min(Math.max(i, 0), count - 1);
      replaceHash(stepHref ? stepHref(clamped + 1) : href.exchange(exchange.id, clamped + 1));
    },
    [count, stepHref, exchange.id],
  );

  // New step: select its first key field, or what the link names.
  const wantedLayer = select?.layer;
  const wantedField = select?.field;
  useEffect(() => {
    setSelection(defaultSelection(exchange, index, wantedLayer ? { layer: wantedLayer, field: wantedField } : undefined));
    if (wantedLayer) document.getElementById('packet')?.scrollIntoView({ block: 'nearest' });
  }, [exchange, index, wantedLayer, wantedField]);

  // Keyboard: arrow keys step, Home and End jump.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target;
      if (t instanceof Element && t.closest('input, textarea, select, [contenteditable="true"], .switcher-menu, dialog')) return;
      const map: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 };
      if (e.key in map) {
        e.preventDefault();
        setPlaying(false);
        goTo(map[e.key]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, count, goTo]);

  // Autoplay.
  useEffect(() => {
    if (!playing) return;
    if (index >= count - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => goTo(index + 1), 3500);
    return () => window.clearTimeout(t);
  }, [playing, index, count, goTo]);

  const capture = step.captures.find((c) => c.link === link) ?? step.captures[0];
  const level = resolveRef(entry ?? { protocol: exchange.id })?.level;
  const page = exchangePage(exchange, entry !== undefined && 'entry' in entry);
  const about = useMemo(() => linkAbout(exchange, MATCHER, page), [exchange, page]);

  return (
    <div className="exchange" style={{ '--seq-fr': seqWeight(exchange) } as React.CSSProperties}>
      <header className="ex-bar">
        <div className="ex-title">
          <a href={href.home} className="site-title">
            {SITE_NAME}
          </a>
          <span className="crumb">
            {crumb ?? <ProtocolSwitcher currentId={exchange.id} currentTitle={exchange.title} />}
          </span>
          <details className="about">
            <summary>{t('About this exchange')}</summary>
            <div className="about-pop">
              <ReadFirst entry={entry ?? { protocol: exchange.id }} />
              <p className="scenario">
                <LinkedText segments={about.scenario} />
              </p>
              <LinkedProse paragraphs={about.intro} />
              <h2>{t('Sources')}</h2>
              <SourceList sources={exchange.sources} />
            </div>
          </details>
          {hasQuiz(exchange.id) && (
            <a className="quiz-link" href={href.quiz(exchange.id)}>
              {t('Quiz')}
            </a>
          )}
          {level && <LevelBadge level={level} />}
          <SearchButton />
          <LangSwitch />
        </div>
        <StepControls
        index={index}
        count={count}
        label={step.label}
        playing={playing}
        onGo={(i) => {
          setPlaying(false);
          goTo(i);
        }}
        onTogglePlay={() => {
          if (!playing && index >= count - 1) goTo(0);
          setPlaying(!playing);
        }}
        />
      </header>
      {translated ? <UntranslatedNote text={t('The header field descriptions are not translated yet and appear in English.')} /> : <UntranslatedNote />}

      {exchange.phases && <PhaseBar exchange={exchange} index={index} onGo={(i) => (setPlaying(false), goTo(i))} />}

      <div className="row-top">
        <section className="panel area-network" aria-label={t('Network view')}>
          <h2>{t('Network')}</h2>
          <NetworkView exchange={exchange} step={step} />
        </section>
        <section className="panel area-flow" aria-label={t('Packet flow')}>
          <h2>{t('Packet flow')}</h2>
          <FlowTable
            exchange={exchange}
            index={index}
            onSelect={(i) => {
              setPlaying(false);
              goTo(i);
            }}
          />
        </section>
      </div>

      <div className="row-bottom">
        <section className="panel area-seq" aria-label={t('Sequence view')}>
          <h2>{t('Sequence')}</h2>
          <SequenceView exchange={exchange} index={index} onSelect={goTo} />
        </section>
        <section className="panel area-details" aria-label={t('Step details')}>
          <StepDetails
            exchange={exchange}
            step={step}
            index={index}
            page={page}
            onSelectField={(s) => {
              setSelection(s);
              document.getElementById('packet')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
            }}
          />
        </section>
        <section className="panel area-packet" id="packet" aria-label={t('Packet view')}>
          <h2>{t('Packet')}</h2>
          <PacketView exchange={exchange} step={step} capture={capture} onLink={setLink} selection={selection} onSelect={setSelection} />
        </section>
      </div>
    </div>
  );
}
