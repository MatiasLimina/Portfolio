import { useLanguage } from '../i18n/LanguageContext';

interface ReplayButtonProps {
  readonly hideLabelOnMobile?: boolean;
  readonly onReplay: (triggerEl: HTMLElement | null) => void;
}

export function ReplayButton({ hideLabelOnMobile = false, onReplay }: ReplayButtonProps) {
  const { messages } = useLanguage();

  return (
    <button
      className="replay js-replay"
      type="button"
      aria-describedby="replay-note"
      onClick={(e) => onReplay(e.currentTarget)}
    >
      <svg viewBox="-12 -12 24 24" aria-hidden="true" focusable="false">
        <circle r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle r="6.5" fill="#C9223B" />
        <circle cx="-3" cy="-1" r="6.5" fill="#07080F" />
      </svg>
      <span className={hideLabelOnMobile ? 'replay-label' : undefined}>{messages['c.replay']}</span>
    </button>
  );
}
