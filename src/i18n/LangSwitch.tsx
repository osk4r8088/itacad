import { lang, localize, splitLang, t } from './lang';

/** Link to the same page in the other language. */
export function LangSwitch() {
  const to = lang() === 'de' ? 'en' : 'de';
  return (
    <a className="lang-switch" href={localize(splitLang(window.location.hash || '#/').hash, to)} lang={to} hrefLang={to}>
      {to === 'de' ? 'Deutsch' : 'English'}
    </a>
  );
}

/** Shown on German pages while their explanations exist only in English. */
export function UntranslatedNote({ text = t('The explanations on this page are not translated yet and appear in English.') }: { text?: string }) {
  return lang() === 'de' ? <p className="notice muted small">{text}</p> : null;
}
