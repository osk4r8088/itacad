import { useState } from 'react';
import { t } from '../../i18n/lang';
import { DEFAULTS, STAGE_LABEL, boot, faultsFor, type Options, type Stage } from './boot';
import StepButtons from './StepButtons';

const STAGES: Stage[] = ['firmware', 'loader', 'kernel', 'first'];
// A function, so the labels follow the language of the page.
const faultLabel = (f: string) =>
  ({
    noBootEntry: t('No boot entry for this disk (after cloning it)'),
    unsignedLoader: t('A boot loader that is not signed by a trusted key'),
    missingDriver: t('The initramfs lacks the disk driver'),
  })[f];

/** From power-on to login, one step at a time, with things that can break the chain. */
export default function BootChain() {
  const [o, setO] = useState<Options>(DEFAULTS);
  const [step, setStep] = useState(0);
  const steps = boot(o);
  const n = Math.min(step, steps.length - 1);
  const current = steps[n];
  const set = (patch: Partial<Options>) => {
    setO({ ...o, ...patch });
    setStep(0);
  };
  const failedAt = steps.at(-1)!.failed ? steps.at(-1)!.stage : undefined;

  return (
    <div className="bt-figure">
      <div className="bt-controls">
        <div className="bt-group" role="group" aria-label={t('Operating system')}>
          {(['linux', 'windows'] as const).map((s) => (
            <button key={s} type="button" className="chip" aria-pressed={o.system === s} onClick={() => set({ system: s, missingDriver: false })}>
              {s === 'linux' ? 'Linux' : 'Windows'}
            </button>
          ))}
        </div>
        <label className="bt-check">
          <input type="checkbox" checked={o.secureBoot} onChange={(e) => set({ secureBoot: e.target.checked })} /> {t('Secure Boot on')}
        </label>
      </div>
      <fieldset className="bt-faults">
        <legend>{t('Break something')}</legend>
        {faultsFor(o.system).map((f) => (
          <label key={f} className="bt-check">
            <input type="checkbox" checked={o[f] as boolean} onChange={(e) => set({ [f]: e.target.checked } as Partial<Options>)} /> {faultLabel(f)}
          </label>
        ))}
      </fieldset>

      <ol className="bt-stages" aria-label={t('Stages')}>
        {STAGES.map((s) => {
          const reached = steps.slice(0, n + 1).some((x) => x.stage === s);
          const now = current.stage === s;
          const failed = failedAt === s && n === steps.length - 1;
          return (
            <li key={s} className={`bt-stage${reached ? ' is-reached' : ''}${now ? ' is-now' : ''}${failed ? ' is-failed' : ''}`} aria-current={now ? 'step' : undefined}>
              {t(STAGE_LABEL[s])}
            </li>
          );
        })}
      </ol>

      <div className={`bt-step${current.failed ? ' is-failed' : ''}`} aria-live="polite">
        <span className="bt-who">
          {t('Step {n} of {count}:', { n: n + 1, count: steps.length })} {current.who}
        </span>
        <p>{current.text}</p>
        {n === steps.length - 1 && !current.failed && <p className="bt-done">{t('The system has started.')}</p>}
      </div>
      <StepButtons value={n} max={steps.length - 1} onChange={setStep} />
      <p className="vm-note">{t('The stages follow the table above, on UEFI firmware. Details differ between versions, distributions and boot loaders.')}</p>
    </div>
  );
}
