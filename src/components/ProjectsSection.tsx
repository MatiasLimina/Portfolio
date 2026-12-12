import type { CSSProperties } from 'react';
import type { PortfolioContent } from '../data/content';
import { URLS } from '../data/content';

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

interface ProjectsSectionProps {
  content: PortfolioContent;
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const { mstack, sticker, taller, turnos, othersLabel, others } = content.projects;

  return (
    <section className="lamina" id="proyectos" aria-labelledby="projects-title">
      <div className="folio">
        <h2 className="section-title projects-title" id="projects-title">
          {content.projects.title}
        </h2>

        <article className="feature-project" aria-labelledby="mstack-title">
          <div className="feature-aside">
            <h3 className="feature-name" id="mstack-title">
              mstack
            </h3>
            <p className="feature-kind">{mstack.kind}</p>
            <a className="repo-link" href={URLS.mstack} target="_blank" rel="noopener noreferrer">
              github.com/MatiasLimina/mstack
              <span className="sr-only">{content.srNewTab}</span>
            </a>
          </div>

          <div>
            <p className="feature-desc">{mstack.desc}</p>
            <div className="flow-wrap">
              <svg className="flow-lines" viewBox="0 0 100 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <polyline
                  points="10,24 30,12 50,30 70,16 90,22"
                  fill="none"
                  stroke="rgba(203,213,225,.4)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <ol className="flow" aria-label={mstack.flowLabel}>
                <li style={{ '--y': '24px' } as CssVars}>
                  <svg className="flow-star" aria-hidden="true">
                    <use href="#star4" />
                  </svg>
                  <span className="flow-label">spec</span>
                </li>
                <li style={{ '--y': '12px' } as CssVars}>
                  <svg className="flow-star" aria-hidden="true" style={{ '--s': '15px' } as CssVars}>
                    <use href="#star4" />
                  </svg>
                  <span className="flow-label">tickets</span>
                </li>
                <li style={{ '--y': '30px' } as CssVars}>
                  <svg className="flow-star" aria-hidden="true" style={{ '--s': '24px' } as CssVars}>
                    <use href="#star4" />
                  </svg>
                  <span className="flow-label">TDD</span>
                </li>
                <li style={{ '--y': '16px' } as CssVars}>
                  <svg className="flow-star" aria-hidden="true" style={{ '--s': '16px' } as CssVars}>
                    <use href="#star4" />
                  </svg>
                  <span className="flow-label">{mstack.verifyLabel}</span>
                </li>
                <li style={{ '--y': '22px' } as CssVars}>
                  <span className="flow-moon" aria-hidden="true" />
                  <span className="flow-label">PR</span>
                </li>
              </ol>
            </div>
            <p className="feature-more">
              {mstack.featuresBefore}
              <code>LOW</code>
              {mstack.featuresMiddle}
              <code>CRITICAL</code>
              {mstack.featuresAfter}
            </p>
            <p className="dogfood">{mstack.dogfood}</p>
          </div>
        </article>

        <div className="archive">
          <article className="ficha ficha-wide" aria-labelledby="sticker-title">
            <div>
              <h3 id="sticker-title">StickerCreator</h3>
              <p className="ficha-meta">{sticker.kind}</p>
            </div>
            <div>
              <p className="ficha-desc">
                {sticker.beforeCode1}
                <code>{sticker.code1}</code>
                {sticker.middle}
                <code>{sticker.code2}</code>
                {sticker.afterCode2}
              </p>
              <a className="repo-link" href={URLS.stickerCreator} target="_blank" rel="noopener noreferrer">
                github.com/MatiasLimina/StickerCreator
                <span className="sr-only">{content.srNewTab}</span>
              </a>
            </div>
          </article>

          <div className="ficha-pair">
            <article className="ficha" aria-labelledby="taller-title">
              <h3 id="taller-title">
                <span>{taller.title}</span>
                <small>{taller.sub}</small>
              </h3>
              <p className="ficha-meta">{taller.role}</p>
              <p className="ficha-desc">
                {taller.beforeCode1}
                <code>{taller.code1}</code>
                {taller.middle}
                <code>{taller.code2}</code>
                {taller.afterCode2}
              </p>
              <a className="repo-link" href={URLS.tallerMecanico} target="_blank" rel="noopener noreferrer">
                github.com/MatiasLimina/TP-Taller-mecanico
                <span className="sr-only">{content.srNewTab}</span>
              </a>
            </article>

            <article className="ficha" aria-labelledby="turnos-title">
              <h3 id="turnos-title">{turnos.title}</h3>
              <p className="ficha-meta">{turnos.role}</p>
              <p className="ficha-desc">{turnos.desc}</p>
              <a className="repo-link" href={URLS.turnosOdontologicos} target="_blank" rel="noopener noreferrer">
                github.com/MatiasLimina/TPI-SDD-y-activeStack
                <span className="sr-only">{content.srNewTab}</span>
              </a>
            </article>
          </div>

          <div className="others">
            <p>{othersLabel}</p>
            <ul>
              <li>
                <a href={URLS.integradorProg3} target="_blank" rel="noopener noreferrer">
                  <span>{others.bookstoreName}</span>
                  <span className="sr-only">{content.srNewTab}</span>
                </a>
                <span>{others.bookstoreDesc}</span>
              </li>
              <li>
                <a href={URLS.baseDeDatos2} target="_blank" rel="noopener noreferrer">
                  <span>{others.dbName}</span>
                  <span className="sr-only">{content.srNewTab}</span>
                </a>
                <span>{others.dbDesc}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
