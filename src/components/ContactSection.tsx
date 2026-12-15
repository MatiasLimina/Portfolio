import { PORTFOLIO_EMAIL, PORTFOLIO_MAILTO, URLS } from '../data/portfolio';
import { useCopyEmail } from '../hooks/useCopyEmail';
import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_MEADOW_OPTIONS } from '../lib/meadow';
import { CopyEmailButton } from './CopyEmailButton';
import { NightVanillaCanvas } from './NightVanillaCanvas';

export function ContactSection() {
  const { messages } = useLanguage();
  const { status: copyStatus, copy: handleCopy } = useCopyEmail();

  return (
    <section className="chapter" id="contacto" aria-labelledby="contact-title">
      <NightVanillaCanvas id="meadow" className="meadow" options={CONTACT_MEADOW_OPTIONS} />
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
            <CopyEmailButton statusId="copy-note-contact" onClick={handleCopy} />
            <span className="copy-note" id="copy-note-contact" role="status" aria-live="polite">
              {copyStatus}
            </span>
          </div>
          <ul className="elsewhere">
            <li>
              <a className="act-link" href={URLS.linkedIn} target="_blank" rel="noopener">
                LinkedIn<span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </li>
            <li>
              <a className="act-link" href={URLS.github} target="_blank" rel="noopener">
                GitHub<span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </li>
            <li>
              <a className="act-link" href={URLS.appCaloriasLive} target="_blank" rel="noopener">
                <span>{messages['contact.app']}</span>
                <span className="sr-only">{messages['a11y.newtab']}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
