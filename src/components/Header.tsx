import { useLanguage } from '../i18n/LanguageContext';
import { ReplayButton } from './ReplayButton';

interface HeaderProps {
  readonly onReplay: (triggerEl: HTMLElement | null) => void;
}

export function Header({ onReplay }: HeaderProps) {
  const { lang, messages, setLang } = useLanguage();

  return (
    <header className="running-head">
      <div className="folio">
        <a className="imprint" href="#top">
          Matías Limina
        </a>
        <nav className="sections" aria-label={messages['nav.label']}>
          <a href="#calorias">{messages['nav.calorias']}</a>
          <a href="#obras">{messages['nav.projects']}</a>
          <a href="#capacidades">{messages['nav.skills']}</a>
          <a href="#contacto">{messages['nav.contact']}</a>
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
          <ReplayButton hideLabelOnMobile onReplay={onReplay} />
        </div>
      </div>
    </header>
  );
}
