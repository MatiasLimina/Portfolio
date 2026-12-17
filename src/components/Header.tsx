import { useLanguage } from '../i18n/LanguageContext';
import type { Messages } from '../i18n/types';

interface NavItem {
  readonly href: string;
  readonly labelKey: keyof Messages;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: '#proyectos', labelKey: 'nav.projects' },
  { href: '#capacidades', labelKey: 'nav.skills' },
];

export function Header() {
  const { lang, messages, setLang } = useLanguage();

  return (
    <header className="running-head">
      <div className="folio">
        <a className="imprint" href="#top">
          Matías Limina
        </a>
        <nav className="sections" aria-label={messages['nav.label']}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {messages[item.labelKey]}
            </a>
          ))}
        </nav>
        <div className="head-controls">
          <div className="lang" role="group" aria-label={messages['lang.label']}>
            <button
              type="button"
              data-lang="es"
              aria-pressed={lang === 'es'}
              lang="es"
              onClick={() => setLang('es')}
            >
              ES
            </button>
            <button
              type="button"
              data-lang="en"
              aria-pressed={lang === 'en'}
              lang="en"
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
