import { t } from '../i18n/lang';
import { href } from './router';
import { SECTIONS, type Section } from './sections';
import { SITE_NAME } from '../shared/hub';
import { SearchButton } from '../search/SearchButton';
import { LangSwitch } from '../i18n/LangSwitch';

export type { Section } from './sections';

/** Site name and section navigation. Exchange pages use their own compact bar instead. */
export function SiteHeader({ current }: { current?: Section }) {
  return (
    <header className="site-header">
      <a href={href.home} className="site-title">
        {SITE_NAME}
      </a>
      <nav className="site-nav" aria-label={t('Sections')}>
        {SECTIONS.map((s) => (
          <a key={s.id} href={s.href} aria-current={s.id === current ? 'page' : undefined}>
            {t(s.label)}
          </a>
        ))}
      </nav>
      <SearchButton />
      <LangSwitch />
    </header>
  );
}
