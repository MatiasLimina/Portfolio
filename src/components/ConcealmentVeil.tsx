import type { CSSProperties, RefObject } from 'react';
import type { PortfolioContent } from '../data/content';
import type { VeilState } from '../hooks/useConcealment';

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

interface ConcealmentVeilProps {
  content: PortfolioContent;
  veilState: VeilState;
  isActive: boolean;
  isClosed: boolean;
  isWaxing: boolean;
  isParting: boolean;
  isInstant: boolean;
  onRevealClick: () => void;
  onBackgroundClick: () => void;
  revealBtnRef: RefObject<HTMLButtonElement | null>;
}

const AXIS_DELAYS_MS = [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320];

export function ConcealmentVeil({
  content,
  veilState,
  isActive,
  isClosed,
  isWaxing,
  isParting,
  isInstant,
  onRevealClick,
  onBackgroundClick,
  revealBtnRef,
}: ConcealmentVeilProps) {
  const classes = [
    'veil',
    isActive ? 'is-active' : '',
    isClosed ? 'is-closed' : '',
    isWaxing ? 'is-waxing' : '',
    isParting ? 'is-parting' : '',
    isInstant ? 'is-instant' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      id="veil"
      role="dialog"
      aria-modal="true"
      aria-hidden={veilState === 'open'}
      aria-label={content.ui.veilLabel}
      onClick={onBackgroundClick}
    >
      <div className="leaf leaf-l" aria-hidden="true">
        <div className="veil-axis">
          {AXIS_DELAYS_MS.map((delay, idx) => (
            <span key={idx} className="phase" style={{ '--d': `${delay}ms` } as CssVars} />
          ))}
        </div>
      </div>

      <div className="leaf leaf-r" aria-hidden="true">
        <div className="veil-axis">
          {AXIS_DELAYS_MS.map((delay, idx) => (
            <span key={idx} className="phase" style={{ '--d': `${delay}ms` } as CssVars} />
          ))}
        </div>
      </div>

      <div className="veil-caption">
        <p className="veil-name">Matías Limina</p>
        <button
          ref={revealBtnRef}
          type="button"
          className="veil-reveal"
          id="veil-reveal"
          onClick={(event) => {
            event.stopPropagation();
            onRevealClick();
          }}
        >
          <span className="moon-dot" aria-hidden="true" />
          <span id="veil-reveal-text">{content.ui.reveal}</span>
        </button>
        <p className="veil-hint">{content.ui.veilHint}</p>
      </div>
    </div>
  );
}
