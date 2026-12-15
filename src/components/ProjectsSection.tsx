import { GOVERNANCE_LEVELS, URLS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

export function ProjectsSection() {
  const { messages } = useLanguage();

  return (
    <section className="chapter" id="obras" aria-labelledby="obras-title">
      <div className="folio">
        <div className="chapter-head">
          <svg className="phase" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
            <circle className="rim" cx="13" cy="13" r="9" />
            <circle className="lit" cx="13" cy="13" r="9" mask="url(#m-ph2)" />
          </svg>
          <h2 id="obras-title">{messages['works.title']}</h2>
        </div>

        <div className="works">
          <article className="grid work work--lead" aria-labelledby="w-mstack">
            <div className="work-title">
              <h3 id="w-mstack">
                <a href={URLS.mstackRepo} target="_blank" rel="noopener">
                  mstack<span className="sr-only">{messages['a11y.newtab']}</span>
                </a>
              </h3>
              <p className="work-meta">{messages['works.mstackMeta']}</p>
              <p className="work-repo">
                <a
                  className="act-link"
                  href={URLS.mstackRepo}
                  target="_blank"
                  rel="noopener"
                  aria-describedby="w-mstack"
                >
                  <span>{messages['works.repo']}</span>
                  <span className="sr-only">{messages['a11y.newtab']}</span>
                </a>
              </p>
              <p className="facts">
                <span>
                  <span className="num">44</span> {messages['works.prsText']}
                </span>
                <span>
                  <span className="num">51</span> {messages['works.issuesText']}
                </span>
              </p>
            </div>
            <div className="work-body">
              <p>{messages['works.mstack']}</p>
              <figure className="flow" aria-labelledby="flow-cap">
                <figcaption className="flow-cap" id="flow-cap">
                  {messages['flow.cap']}
                </figcaption>
                <ol className="stages" aria-label={messages['flow.aria']}>
                  <li>
                    <svg className="moon" viewBox="-16 -16 32 32" aria-hidden="true" focusable="false">
                      <circle className="rim" r="13" />
                    </svg>
                    <span>spec</span>
                  </li>
                  <li>
                    <svg className="moon" viewBox="-16 -16 32 32" aria-hidden="true" focusable="false">
                      <circle className="rim" r="13" />
                      <path className="lit" d="M0 -13A13 13 0 0 1 0 13A6.5 13 0 0 0 0 -13Z" />
                    </svg>
                    <span>tickets</span>
                  </li>
                  <li>
                    <svg className="moon" viewBox="-16 -16 32 32" aria-hidden="true" focusable="false">
                      <circle className="rim" r="13" />
                      <path className="lit" d="M0 -13A13 13 0 0 1 0 13Z" />
                    </svg>
                    <span>TDD</span>
                  </li>
                  <li>
                    <svg className="moon" viewBox="-16 -16 32 32" aria-hidden="true" focusable="false">
                      <circle className="rim" r="13" />
                      <path className="lit" d="M0 -13A13 13 0 0 1 0 13A6.5 13 0 0 1 0 -13Z" />
                    </svg>
                    <span>{messages['flow.verify']}</span>
                  </li>
                  <li>
                    <svg className="moon" viewBox="-16 -16 32 32" aria-hidden="true" focusable="false">
                      <circle className="rim" r="13" />
                      <circle className="lit" r="13" />
                    </svg>
                    <span>PR</span>
                  </li>
                </ol>
                <div className="gov">
                  <p className="gov-label">{messages['flow.gov']}</p>
                  <ul className="gov-scale" aria-label={messages['flow.govAria']}>
                    {GOVERNANCE_LEVELS.map((level) => (
                      <li key={level.id}>
                        <svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                          <rect width="100" height="6" rx="3" fill="#F05A6E" fillOpacity={level.opacity} />
                        </svg>
                        <code>{level.id}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              </figure>
            </div>
          </article>

          <article className="grid work" aria-labelledby="w-taller">
            <div className="work-title">
              <h3 id="w-taller">
                <a href={URLS.tallerRepo} target="_blank" rel="noopener">
                  <span>{messages['works.tallerT']}</span>
                  <span className="sr-only">{messages['a11y.newtab']}</span>
                </a>
              </h3>
              <p className="work-meta">{messages['works.utnLead']}</p>
              <p className="work-repo">
                <a
                  className="act-link"
                  href={URLS.tallerRepo}
                  target="_blank"
                  rel="noopener"
                  aria-describedby="w-taller"
                >
                  <span>{messages['works.repo']}</span>
                  <span className="sr-only">{messages['a11y.newtab']}</span>
                </a>
              </p>
            </div>
            <div className="work-body">
              <p>{messages['works.taller']}</p>
              <dl className="invariants">
                <div>
                  <dt>{messages['inv.c']}</dt>
                  <dd>
                    {messages['inv.cDPre']}
                    <code className="nobr">SELECT … FOR UPDATE</code>
                    {messages['inv.cDSuf']}
                  </dd>
                </div>
                <div>
                  <dt>{messages['inv.a']}</dt>
                  <dd>{messages['inv.aD']}</dd>
                </div>
                <div>
                  <dt>{messages['inv.r']}</dt>
                  <dd>{messages['inv.rD']}</dd>
                </div>
              </dl>
            </div>
          </article>

          <article className="grid work work--minor" aria-labelledby="w-turnos">
            <div className="work-title">
              <h3 id="w-turnos">
                <a href={URLS.turnosRepo} target="_blank" rel="noopener">
                  <span>{messages['works.turnosT']}</span>
                  <span className="sr-only">{messages['a11y.newtab']}</span>
                </a>
              </h3>
              <p className="work-meta">{messages['works.utnLead']}</p>
              <p className="work-repo">
                <a
                  className="act-link"
                  href={URLS.turnosRepo}
                  target="_blank"
                  rel="noopener"
                  aria-describedby="w-turnos"
                >
                  <span>{messages['works.repo']}</span>
                  <span className="sr-only">{messages['a11y.newtab']}</span>
                </a>
              </p>
            </div>
            <div className="work-body">
              <p>
                {messages['works.turnosPre']}
                <code>pytest</code>
                {messages['works.turnosMid']}
                <code>Vitest</code>
                {messages['works.turnosPost']}
              </p>
            </div>
          </article>

          <article className="grid work work--minor" aria-labelledby="w-libreria">
            <div className="work-title">
              <h3 id="w-libreria">
                <a href={URLS.libreriaRepo} target="_blank" rel="noopener">
                  <span>{messages['works.libT']}</span>
                  <span className="sr-only">{messages['a11y.newtab']}</span>
                </a>
              </h3>
              <p className="work-meta">{messages['works.utnLead']}</p>
              <p className="work-repo">
                <a
                  className="act-link"
                  href={URLS.libreriaRepo}
                  target="_blank"
                  rel="noopener"
                  aria-describedby="w-libreria"
                >
                  <span>{messages['works.repo']}</span>
                  <span className="sr-only">{messages['a11y.newtab']}</span>
                </a>
              </p>
            </div>
            <div className="work-body">
              <p>{messages['works.lib']}</p>
            </div>
          </article>
        </div>

        <div className="grid ledger">
          <h3>{messages['ledger.title']}</h3>
          <ul>
            <li>
              <a href={URLS.baseDatos2Repo} target="_blank" rel="noopener">
                BaseDeDatos2<span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
              <span>{messages['ledger.db']}</span>
            </li>
            <li>
              <a href={URLS.prog2Repo} target="_blank" rel="noopener">
                Integrador_Prog2<span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
              <span>{messages['ledger.java']}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
