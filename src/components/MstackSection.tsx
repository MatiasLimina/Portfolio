import { METRICS } from '../data/metrics';
import { URLS } from '../data/urls';
import { useLanguage } from '../i18n/LanguageContext';

const GOVERNANCE_LEVELS = [
  { id: 'LOW', opacity: 0.32 },
  { id: 'MEDIUM', opacity: 0.54 },
  { id: 'HIGH', opacity: 0.78 },
  { id: 'CRITICAL', opacity: 1 },
] as const;

export function MstackSection() {
  const { messages } = useLanguage();

  return (
    <section className="chapter mstack" id="mstack" aria-labelledby="mstack-title">
      <div className="folio">
        <div className="chapter-head">
          <svg className="phase" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
            <circle className="rim" cx="13" cy="13" r="9" />
            <path className="lit" d="M13 4A9 9 0 0 1 13 22A3.2 9 0 0 0 13 4Z" />
          </svg>
          <h2 id="mstack-title">mstack</h2>
          <p className="mstack-meta">{messages['mstack.meta']}</p>
        </div>

        <div className="grid mstack-spread">
          <div className="mstack-overview">
            <p className="mstack-lead">{messages['mstack.lead']}</p>

            <ul className="mstack-facts" aria-label={messages['mstack.metrics.label']}>
              <li>
                <span className="num">{METRICS.mstack.mergedPrs}</span>{' '}
                <span>{messages['mstack.metrics.prs']}</span>
              </li>
              <li>
                <span className="num">{METRICS.mstack.closedIssues}</span>{' '}
                <span>{messages['mstack.metrics.issues']}</span>
              </li>
              <li>
                <span className="num">{METRICS.mstack.skills}</span>{' '}
                <span>{messages['mstack.metrics.skills']}</span>
              </li>
            </ul>

            <p className="mstack-actions">
              <a
                className="mstack-repo"
                href={URLS.mstackRepo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{messages['mstack.repo']}</span>{' '}
                <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </p>
          </div>

          <div className="mstack-body">
            <p className="mstack-attribution">{messages['mstack.attribution']}</p>

            <div className="mstack-orig">
              <h3 className="mstack-sub-title">{messages['mstack.orig.title']}</h3>
              <dl className="mstack-contributions">
                <div>
                  <dt>{messages['mstack.orig.cross.title']}</dt>
                  <dd>{messages['mstack.orig.cross.body']}</dd>
                </div>
                <div>
                  <dt>{messages['mstack.orig.council.title']}</dt>
                  <dd>{messages['mstack.orig.council.body']}</dd>
                </div>
                <div>
                  <dt>{messages['mstack.orig.gates.title']}</dt>
                  <dd>{messages['mstack.orig.gates.body']}</dd>
                </div>
                <div>
                  <dt>{messages['mstack.orig.dogfood.title']}</dt>
                  <dd>{messages['mstack.orig.dogfood.body']}</dd>
                </div>
              </dl>
            </div>

            <figure className="mstack-flow" aria-labelledby="mstack-flow-cap">
              <figcaption className="mstack-flow-cap" id="mstack-flow-cap">
                {messages['mstack.flow.cap']}
              </figcaption>

              <ol className="stages" aria-label={messages['mstack.flow.aria']}>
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
                  <span>{messages['mstack.flow.verify']}</span>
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
                <p className="gov-label">{messages['mstack.gov.label']}</p>
                <ul className="gov-scale" aria-label={messages['mstack.gov.aria']}>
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
        </div>
      </div>
    </section>
  );
}
