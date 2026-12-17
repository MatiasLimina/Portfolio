import { useLanguage } from '../i18n/LanguageContext';

interface CopyEmailButtonProps {
  readonly onClick: () => void;
}

export function CopyEmailButton({ onClick }: CopyEmailButtonProps) {
  const { messages } = useLanguage();

  return (
    <button className="copy" type="button" onClick={onClick}>
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <rect x="5" y="5" width="9" height="9" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M11 3.5V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>
      <span>{messages['copy.btn']}</span>
    </button>
  );
}
