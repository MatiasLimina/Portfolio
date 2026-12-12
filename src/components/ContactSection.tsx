import type { PortfolioContent } from '../data/content';
import { URLS } from '../data/content';
import { NightVanillaFlora } from './NightVanillaFlora';

interface ContactSectionProps {
  content: PortfolioContent;
  onCopyEmail: (target: string) => void;
  flashMessage: string | null;
}

export function ContactSection({ content, onCopyEmail, flashMessage }: ContactSectionProps) {
  return (
    <section className="contact" id="contacto" aria-labelledby="contact-title">
      <div className="folio">
        <h2 className="section-title" id="contact-title">
          {content.contact.title}
        </h2>
        <p className="contact-lead">{content.contact.lead}</p>
        <a className="email-big" href={`mailto:${URLS.email}`}>
          {URLS.email}
        </a>
        <div className="contact-row">
          <span className="copy-wrap">
            <button type="button" className="copy-btn" onClick={() => onCopyEmail('contact')}>
              {content.contact.copyBtn}
            </button>
            <span className={`copy-flash${flashMessage ? ' is-on' : ''}`} aria-hidden="true">
              {flashMessage ?? ''}
            </span>
          </span>

          <ul className="contact-links">
            <li>
              <a className="quiet-link" href={URLS.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <span className="sr-only">{content.srNewTab}</span>
              </a>
            </li>
            <li>
              <a className="quiet-link" href={URLS.github} target="_blank" rel="noopener noreferrer">
                GitHub
                <span className="sr-only">{content.srNewTab}</span>
              </a>
            </li>
            <li>
              <a className="quiet-link" href={URLS.appCalorias} target="_blank" rel="noopener noreferrer">
                <span>{content.contact.appLink}</span>
                <span className="sr-only">{content.srNewTab}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <NightVanillaFlora variant="contact" />
    </section>
  );
}
