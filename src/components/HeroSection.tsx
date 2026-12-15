import type { RefObject } from 'react';
import { HERO_CONSTELLATIONS, PORTFOLIO_EMAIL, PORTFOLIO_MAILTO, URLS } from '../data/portfolio';
import { useCopyEmail } from '../hooks/useCopyEmail';
import { useLanguage } from '../i18n/LanguageContext';
import { HERO_HORIZON_OPTIONS } from '../lib/meadow';
import { CopyEmailButton } from './CopyEmailButton';
import { EclipseSeal } from './EclipseSeal';
import { NightVanillaCanvas } from './NightVanillaCanvas';
import { StarfieldSvg } from './StarfieldSvg';

interface HeroSectionProps {
  readonly heroSealRef: RefObject<SVGSVGElement | null>;
}

export function HeroSection({ heroSealRef }: HeroSectionProps) {
  const { messages } = useLanguage();
  const { status: copyStatus, copy: handleCopy } = useCopyEmail();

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
      <NightVanillaCanvas id="horizon" className="horizon" options={HERO_HORIZON_OPTIONS} />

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
          <p className="role">
            {messages['hero.rolePrefix']}
            <span className="nobr">{messages['hero.roleTechA']}</span>
            {messages['hero.roleJoin']}
            <span className="nobr">{messages['hero.roleTechB']}</span>
            {messages['hero.roleSuffix']}
          </p>
          <p className="stackline">{messages['hero.stack']}</p>
          <p className="proofline">{messages['hero.proof']}</p>

          <div className="actions">
            <div className="actions-main">
              <a className="act-primary" href={URLS.appCaloriasLive} target="_blank" rel="noopener">
                <span className="live" aria-hidden="true" />
                <span>{messages['hero.live']}</span>
                <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
              <a className="act-link" href={URLS.linkedIn} target="_blank" rel="noopener">
                LinkedIn<span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
              <a className="act-link" href={URLS.github} target="_blank" rel="noopener">
                GitHub<span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </div>
            <div className="mailrow">
              <a className="act-link" href={PORTFOLIO_MAILTO}>
                {PORTFOLIO_EMAIL}
              </a>
              <CopyEmailButton statusId="copy-note-hero" onClick={handleCopy} />
              <span className="copy-note" id="copy-note-hero" role="status" aria-live="polite">
                {copyStatus}
              </span>
            </div>
          </div>
        </div>

        <div className="frontispiece" aria-hidden="true">
          <EclipseSeal id="seal" svgRef={heroSealRef} />
        </div>
      </div>
    </section>
  );
}
