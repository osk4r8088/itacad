import { useState } from 'react';
import { t as tr } from '../../i18n/lang';
import {
  FRAME_COUNT,
  PAGE_TABLES,
  frameOwners,
  hexAddress,
  hexOffset,
  hexPage,
  hexPhysical,
  parseAddress,
  presets,
  rights,
  translate,
  type Access,
  type ProcessId,
  type Translation,
} from './paging';

const PROCESSES: ProcessId[] = ['A', 'B'];
const OWNERS = frameOwners();

/** Two processes, their page tables and physical memory: follow one address from virtual to physical. */
export default function PageTranslation() {
  const [process, setProcess] = useState<ProcessId>('A');
  const [access, setAccess] = useState<Access>('read');
  const [text, setText] = useState(hexAddress(0x00400a2c));
  const address = parseAddress(text);
  const t = address === undefined ? undefined : translate(process, address, access);
  const hitFrame = t?.outcome.kind === 'ok' ? t.outcome.frame : undefined;
  const hitPage = t && t.outcome.kind !== 'unmapped' ? t.outcome.entry.page : undefined;

  return (
    <div className="vm-figure">
      <div className="vm-controls">
        <div className="vm-choice" role="group" aria-label={tr('Process')}>
          <span>{tr('Process')}</span>
          {PROCESSES.map((p) => (
            <button key={p} type="button" className="chip" aria-pressed={process === p} onClick={() => setProcess(p)}>
              {p}
            </button>
          ))}
        </div>
        <div className="vm-choice" role="group" aria-label={tr('Access')}>
          <span>{tr('Access')}</span>
          {(['read', 'write'] as Access[]).map((a) => (
            <button key={a} type="button" className="chip" aria-pressed={access === a} onClick={() => setAccess(a)}>
              {a === 'read' ? tr('Read') : tr('Write')}
            </button>
          ))}
        </div>
        <label className="vm-address">
          <span>{tr('Virtual address')}</span>
          <input value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} autoComplete="off" aria-invalid={address === undefined} />
        </label>
      </div>
      <div className="vm-presets" role="group" aria-label={tr('Examples')}>
        {presets(process).map((p) => (
          <button
            key={p.label}
            type="button"
            className="link-button"
            onClick={() => {
              setText(hexAddress(p.address));
              setAccess(p.access);
            }}
          >
            {tr(p.label)}
          </button>
        ))}
      </div>

      {t ? <Split t={t} /> : <p className="vm-split notice">{tr('Enter a hexadecimal address, for example 0x00400a2c, up to {max}.', { max: hexAddress(2 ** 47 - 1) })}</p>}

      <div className="vm-tables">
        {PROCESSES.map((p) => (
          <table key={p} className={`vm-table${p === process ? ' is-active' : ''}`}>
            <caption>{tr('Page table of process {p}', { p })}</caption>
            <thead>
              <tr>
                <th scope="col">{tr('Virtual page')}</th>
                <th scope="col">{tr('Holds')}</th>
                <th scope="col">{tr('Frame')}</th>
                <th scope="col">{tr('Rights')}</th>
              </tr>
            </thead>
            <tbody>
              {PAGE_TABLES[p].map((e) => {
                const hit = p === process && e.page === hitPage;
                return (
                  <tr key={e.page} className={hit ? `is-hit is-${t!.outcome.kind}` : undefined}>
                    <td className="mono">{hexPage(e.page)}</td>
                    <td>{tr(e.what)}</td>
                    <td className="mono">{e.frame === undefined ? tr('not present') : e.frame}</td>
                    <td className="mono">{rights(e)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ))}
      </div>

      <div className="vm-memory" role="list" aria-label={tr('Physical memory, {n} frames of 4 KiB', { n: FRAME_COUNT })}>
        {OWNERS.map(({ frame, owners }) => (
          <div key={frame} role="listitem" className={`vm-frame${frame === hitFrame ? ' is-hit' : ''}${owners.length ? '' : ' is-free'}`}>
            <span className="vm-frame-no">{tr('Frame {n}', { n: frame })}</span>
            <span className="vm-frame-owner">{owners.length ? owners.map((o) => (o.process ? `${o.process}: ${tr(o.what)}` : tr(o.what))).join(', ') : tr('free')}</span>
          </div>
        ))}
      </div>

      {t && (
        <p className="vm-result" aria-live="polite">
          <Result t={t} process={process} access={access} />
        </p>
      )}
      <p className="vm-note">
        {tr('Simplified for the picture: real x86-64 page tables are a tree of four levels, which this figure shows as one list of the pages in use, and physical memory has only {n} frames. Addresses and frame numbers are invented; the rules are real.', { n: FRAME_COUNT })}
      </p>
    </div>
  );
}

/** The address with page number and offset apart: with 4 KiB pages the offset is exactly the last three hex digits. */
function Split({ t }: { t: Translation }) {
  const hex = hexAddress(t.address).slice(2);
  return (
    <p className="vm-split">
      <code className="vm-bits">
        0x<span className="vm-page">{hex.slice(0, -3)}</span>
        <span className="vm-offset">{hex.slice(-3)}</span>
      </code>{' '}
      {tr('page')} <span className="mono">{hexPage(t.page)}</span>, {tr('offset')} <span className="mono">{hexOffset(t.offset)}</span> {tr('(the lowest 12 bits)')}
    </p>
  );
}

function Result({ t, process, access }: { t: Translation; process: ProcessId; access: Access }) {
  const o = t.outcome;
  const other: ProcessId = process === 'A' ? 'B' : 'A';
  switch (o.kind) {
    case 'ok': {
      const shared = PAGE_TABLES[other].find((e) => e.frame === o.frame);
      const sameAddress = PAGE_TABLES[other].find((e) => e.page === t.page && e.frame !== undefined && e.frame !== o.frame);
      return (
        <>
          <strong>{tr('Allowed.')}</strong>{' '}
          {tr('The page table of process {process} maps page {page} to frame {frame}, rights {rights}. Physical address: frame {frame} x 4096 + offset {offset} =', {
            process,
            page: hexPage(t.page),
            frame: o.frame,
            rights: rights(o.entry),
            offset: hexOffset(t.offset),
          })}{' '}
          <span className="mono">{hexPhysical(o.physical)}</span>.
          {shared && <> {tr('Process {other} reaches the same frame through its own address {page}: one copy of the library in memory, mapped into both.', { other, page: hexPage(shared.page) })}</>}
          {sameAddress && <> {tr('In process {other} the same address leads to frame {frame}: same virtual address, different memory.', { other, frame: sameAddress.frame! })}</>}
        </>
      );
    }
    case 'not-present':
      return (
        <>
          <strong>{tr('Page fault, then allowed.')}</strong> {tr('The entry for page {page} says not present: this page was', { page: hexPage(t.page) })} {o.entry.absent}.{' '}
          {tr('The processor stops and hands over to the kernel, which reads the page back into a free frame, fills in the entry and lets the instruction run again. The program does not notice, apart from the delay.')}
        </>
      );
    case 'protection':
      return (
        <>
          <strong>{tr('Segmentation fault.')}</strong>{' '}
          {access === 'write'
            ? tr('Page {page} is mapped, but its rights are {rights}: no writing.', { page: hexPage(t.page), rights: rights(o.entry) })
            : tr('Page {page} is mapped, but its rights are {rights}: no access.', { page: hexPage(t.page), rights: rights(o.entry) })}{' '}
          {tr('The processor raises a page fault, the kernel sees a forbidden access and ends the process (on Windows: access violation).')}
        </>
      );
    case 'unmapped':
      return (
        <>
          <strong>{tr('Segmentation fault.')}</strong>{' '}
          {tr('No entry covers page {page}: the address belongs to nothing in process {process}. The processor raises a page fault, the kernel finds no mapping and ends the process.', { page: hexPage(t.page), process })}
          {t.page === 0 && <> {tr('An address this close to 0 is what using a null pointer looks like. Linux does not let ordinary programs map the lowest pages at all (the setting vm.mmap_min_addr), so such an access always fails.')}</>}
        </>
      );
  }
}
