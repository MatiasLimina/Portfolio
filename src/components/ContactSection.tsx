import { PORTFOLIO_EMAIL, PORTFOLIO_MAILTO, URLS } from '../data/urls';
import { useLanguage } from '../i18n/LanguageContext';
import { CopyEmailButton } from './CopyEmailButton';
import { NightVanillaFlora } from './NightVanillaFlora';

interface ContactSectionProps {
  readonly copyFeedback?: string;
  readonly onCopyEmail?: () => void;
}

export function ContactSection({ copyFeedback = '', onCopyEmail }: ContactSectionProps) {
  const { messages } = useLanguage();

  return (
    <section className="chapter" id="contacto" aria-labelledby="contact-title">
      <NightVanillaFlora variant="contact" />

      <div className="folio">
        <div className="chapter-head">
          <svg className="phase" viewBox="0 0 26 26" aria-hidden="true" focusable="false">
            <circle className="rim" cx="13" cy="13" r="9" />
            <circle className="lit" cx="13" cy="13" r="9" />
          </svg>
          <h2 id="contact-title">{messages['contact.title']}</h2>
        </div>
      </div>

      <div className="folio grid contact">
        <div className="contact-text">
          <p className="contact-lead">{messages['contact.lead']}</p>
          <a className="mail-big" href={PORTFOLIO_MAILTO}>
            {PORTFOLIO_EMAIL}
          </a>

          <div className="contact-tools">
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

          <ul className="elsewhere">
            <li>
              <a className="act-link" href={URLS.linkedIn} target="_blank" rel="noopener noreferrer">
                LinkedIn <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </li>
            <li>
              <a className="act-link" href={URLS.github} target="_blank" rel="noopener noreferrer">
                GitHub <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </li>
            <li>
              <a className="act-link" href={URLS.appCaloriasLive} target="_blank" rel="noopener noreferrer">
                <span>{messages['contact.app']}</span>{' '}
                <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
