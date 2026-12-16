import { useState } from 'react';
import { t } from '../../i18n/lang';
import { METHODS, PRESETS, SENT, detects, flipBits, formatCheck, type Flip } from './error-detection';

const BIT_POSITIONS = Array.from({ length: 8 }, (_, i) => i);

/** A four-byte message: flip bits of the received copy and see which check values notice. */
export default function ErrorDetection() {
  const [flips, setFlips] = useState<Flip[]>([]);
  const [note, setNote] = useState('');
  const received = flipBits(SENT, flips);
  const isFlipped = (byte: number, bit: number) => flips.some(([y, b]) => y === byte && b === bit);

  const toggle = (byte: number, bit: number) => {
    setFlips(isFlipped(byte, bit) ? flips.filter(([y, b]) => !(y === byte && b === bit)) : [...flips, [byte, bit]]);
    setNote('');
  };

  return (
    <div className="bits-figure">
      <p className="bits-legend">{t('The received copy of the message "{text}". Select bits to flip them on the way, as noise on a cable would.', { text: String.fromCharCode(...SENT) })}</p>
      {Array.from(received, (value, byte) => (
        <div key={byte} className="ed-byte">
          <span className="mono ed-char" aria-hidden="true">
            {String.fromCharCode(SENT[byte])}
          </span>
          <div className="bits-row" role="group" aria-label={t('Byte {n} of the received message', { n: byte + 1 })}>
            {BIT_POSITIONS.map((bit) => {
              const on = ((value >> (7 - bit)) & 1) === 1;
              const flipped = isFlipped(byte, bit);
              return (
                <button
                  key={bit}
                  type="button"
                  className={`bits-bit${on ? ' is-on' : ''}${flipped ? ' is-flipped' : ''}${bit === 3 ? ' is-nibble-end' : ''}`}
                  aria-pressed={flipped}
                  aria-label={t('Flip bit {n} of byte {b}', { n: 7 - bit, b: byte + 1 })}
                  onClick={() => toggle(byte, bit)}
                >
                  {on ? 1 : 0}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <dl className="bits-readings" aria-live="polite">
        {METHODS.map((m) => {
          const hit = detects(m, received);
          return (
            <div key={m.id}>
              <dt>{t(m.label)}</dt>
              <dd className="mono">
                {formatCheck(m, m.compute(SENT))} / {formatCheck(m, m.compute(received))}
              </dd>
              <dd className={flips.length === 0 ? 'ed-verdict' : hit ? 'ed-verdict is-good' : 'ed-verdict is-bad'}>{flips.length === 0 ? t('No change') : hit ? t('Detected') : t('Missed')}</dd>
            </div>
          );
        })}
      </dl>
      <p className="bits-legend">{t('Each box shows the check value sent with the message, then the one the receiver computes over what arrived. If they differ, the error is detected.')}</p>
      <div className="vm-presets" role="group" aria-label={t('Examples')}>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="link-button"
            onClick={() => {
              setFlips(p.flips);
              setNote(t(p.about));
            }}
          >
            {t(p.label)}
          </button>
        ))}
        <button
          type="button"
          className="link-button"
          onClick={() => {
            setFlips([]);
            setNote('');
          }}
        >
          {t('Reset')}
        </button>
      </div>
      {note && <p className="bits-note">{note}</p>}
    </div>
  );
}
