import type { PortfolioContent } from '../data/content';
import { URLS } from '../data/content';
import { HeroAstrolabe } from './HeroAstrolabe';
import { NightVanillaFlora } from './NightVanillaFlora';

interface HeroSectionProps {
  content: PortfolioContent;
  onCopyEmail: (target: string) => void;
  flashMessage: string | null;
}

export function HeroSection({ content, onCopyEmail, flashMessage }: HeroSectionProps) {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-name">
      <HeroAstrolabe />
      <div className="folio hero-copy">
        <p className="hero-loc">{content.hero.location}</p>
        <h1 className="hero-name" id="hero-name">
          Matías Limina
        </h1>
        <p className="hero-role">{content.hero.role}</p>
        <p className="hero-value">{content.hero.value}</p>
        <div className="hero-actions">
          <a className="cta-moon" href={URLS.appCalorias} target="_blank" rel="noopener noreferrer">
            <span className="moon-dot" aria-hidden="true" />
            <span>{content.hero.cta}</span>
            <span className="sr-only">{content.srNewTab}</span>
          </a>

          <span className="copy-wrap">
            <button type="button" className="copy-btn" onClick={() => onCopyEmail('hero')}>
              {content.hero.copyBtn}
            </button>
            <span className={`copy-flash${flashMessage ? ' is-on' : ''}`} aria-hidden="true">
              {flashMessage ?? ''}
            </span>
          </span>

          <a className="quiet-link" href={URLS.github} target="_blank" rel="noopener noreferrer">
            GitHub
            <span className="sr-only">{content.srNewTab}</span>
          </a>

          <a className="quiet-link" href={URLS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
            <span className="sr-only">{content.srNewTab}</span>
          </a>
        </div>
      </div>

      <NightVanillaFlora variant="hero" />

      {/* Horizonte creciente con la luna en el ápice */}
      <svg className="horizon" viewBox="0 0 1000 76" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="horizon-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0f1528" stopOpacity=".62" />
            <stop offset="1" stopColor="#0f1528" stopOpacity=".86" />
          </linearGradient>
        </defs>
        <path d="M0 76V75Q500-30 1000 75V76Z" fill="url(#horizon-fill)" />
        <path
          d="M0 75Q500-30 1000 75"
          fill="none"
          stroke="rgba(203,213,225,.38)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="horizon-moon" aria-hidden="true" />
    </section>
  );
}
