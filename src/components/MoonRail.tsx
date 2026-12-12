import type { CSSProperties, RefObject } from 'react';
import type { Lang, PortfolioContent } from '../data/content';
import { SPINE_COUNT } from '../hooks/useLunarSpine';

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

interface MoonRailProps {
  content: PortfolioContent;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  phases: number[];
  activeStopIndex: number;
  veilIsOpen: boolean;
  onToggleVeil: () => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
}

const STOP_MAP: Record<number, { href: string; key: 'app' | 'projects' | 'background' | 'contact'; stopIdx: number }> = {
  2: { href: '#app-calorias', key: 'app', stopIdx: 0 },
  5: { href: '#proyectos', key: 'projects', stopIdx: 1 },
  8: { href: '#trayectoria', key: 'background', stopIdx: 2 },
  11: { href: '#contacto', key: 'contact', stopIdx: 3 },
};

export function MoonRail({
  content,
  lang,
  onChangeLang,
  phases,
  activeStopIndex,
  veilIsOpen,
  onToggleVeil,
  toggleRef,
}: MoonRailProps) {
  return (
    <header className="rail">
      <a className="rail-brand" href="#inicio" aria-label={content.rail.brandLabel}>
        <svg className="seal" aria-hidden="true" focusable="false">
          <use href="#seal" />
        </svg>
        <span className="rail-name" aria-hidden="true">
          Matías Limina
        </span>
      </a>

      <nav className="spine" aria-label={content.rail.navLabel}>
        <ol>
          {Array.from({ length: SPINE_COUNT }, (_, idx) => {
            const stop = STOP_MAP[idx];
            const phaseStyle: CssVars = { '--f': phases[idx] ?? 0 };
            if (!stop) {
              return (
                <li key={idx} className="spine-bead" aria-hidden="true">
                  <span className="phase" style={phaseStyle} />
                </li>
              );
            }
            const isCurrent = stop.stopIdx === activeStopIndex;
            return (
              <li key={idx} className="spine-stop">
                <a href={stop.href} aria-current={isCurrent ? 'location' : undefined}>
                  <span className="phase" style={phaseStyle} aria-hidden="true" />
                  <span className="spine-label">{content.rail.stops[stop.key]}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="rail-controls">
        <div className="lang" role="group" aria-label={content.rail.langLabel}>
          <button type="button" aria-pressed={lang === 'es'} lang="es" onClick={() => onChangeLang('es')}>
            ES
          </button>
          <button type="button" aria-pressed={lang === 'en'} lang="en" onClick={() => onChangeLang('en')}>
            EN
          </button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="veil-toggle"
          id="veil-toggle"
          aria-controls="veil"
          onClick={onToggleVeil}
        >
          <span className="toggle-moon" aria-hidden="true" />
          <span id="veil-toggle-text">{veilIsOpen ? content.ui.conceal : content.ui.reveal}</span>
        </button>
      </div>
    </header>
  );
}
