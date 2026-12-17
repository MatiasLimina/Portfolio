import type { RefObject } from 'react';
import { HERO_CONSTELLATIONS } from '../data/constellations';
import { PORTFOLIO_EMAIL, PORTFOLIO_MAILTO, URLS } from '../data/urls';
import { useLanguage } from '../i18n/LanguageContext';
import { CopyEmailButton } from './CopyEmailButton';
import { EclipseSeal } from './EclipseSeal';
import { NightVanillaFlora } from './NightVanillaFlora';
import { StarfieldSvg } from './StarfieldSvg';

interface HeroSectionProps {
  readonly heroSealRef?: RefObject<SVGSVGElement | null>;
  readonly copyFeedback?: string;
  readonly onCopyEmail?: () => void;
}

export function HeroSection({ heroSealRef, copyFeedback = '', onCopyEmail }: HeroSectionProps) {
  const { messages } = useLanguage();

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <StarfieldSvg
        id="starfield"
        className="starfield"
        preserveAspectRatio="xMaxYMid slice"
        seed={7}
        count={140}
        constellations={HERO_CONSTELLATIONS}
      />

      <div className="folio grid">
        <dl className="marginalia">
          <div>
            <dt>{messages['hero.baseLabel']}</dt>
            <dd>{messages['hero.base']}</dd>
          </div>
          <div>
            <dt>{messages['hero.modeLabel']}</dt>
            <dd>{messages['hero.mode']}</dd>
          </div>
          <div>
            <dt>{messages['hero.langLabel']}</dt>
            <dd>{messages['hero.langs']}</dd>
          </div>
          <div>
            <dt>{messages['hero.fullLabel']}</dt>
            <dd>Matías Nicolás Limina Núñez</dd>
          </div>
        </dl>

        <div className="title-block">
          <h1 className="name" id="hero-name">
            Matías Limina
          </h1>
          <p className="role">{messages['hero.role']}</p>
          <p className="stackline">{messages['hero.stack']}</p>
          <p className="proofline">{messages['hero.proof']}</p>

          <div className="actions">
            <div className="actions-main">
              <a
                className="act-primary"
                href={URLS.appCaloriasLive}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="live" aria-hidden="true" />
                <span>{messages['hero.live']}</span>{' '}
                <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
              <a className="act-link" href={URLS.github} target="_blank" rel="noopener noreferrer">
                GitHub <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
              <a className="act-link" href={URLS.linkedIn} target="_blank" rel="noopener noreferrer">
                LinkedIn <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </div>
            <div className="mailrow">
              <a className="act-link" href={PORTFOLIO_MAILTO}>
                {PORTFOLIO_EMAIL}
              </a>
              <CopyEmailButton onClick={() => onCopyEmail?.()} />
              <a className="cv-btn" href={URLS.cvPublic} download="Matias-Limina-CV.pdf">
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path
                    d="M8 2.5v7.5m0 0-3-3m3 3 3-3M2.5 12.5h11"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{messages['cv.download']}</span>
              </a>
              <span className="copy-note" aria-hidden="true">
                {copyFeedback}
              </span>
            </div>
          </div>
        </div>

        <div className="frontispiece" aria-hidden="true">
          <EclipseSeal id="seal" svgRef={heroSealRef} />
        </div>
      </div>

      <NightVanillaFlora variant="hero" />
    </section>
  );
}
