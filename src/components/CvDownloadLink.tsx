import { URLS } from '../data/urls';
import { useLanguage } from '../i18n/LanguageContext';

export function CvDownloadLink() {
  const { messages } = useLanguage();

  return (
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
  );
}
