import type { AnimationEvent, CSSProperties } from 'react';
import { VEIL_CONSTELLATIONS } from '../data/constellations';
import type { ConcealmentState } from '../hooks/useConcealment';
import { useLanguage } from '../i18n/LanguageContext';
import { EclipseSeal } from './EclipseSeal';
import { StarfieldSvg } from './StarfieldSvg';

interface ConcealmentVeilProps {
  readonly concealment: ConcealmentState;
}

export function ConcealmentVeil({ concealment }: ConcealmentVeilProps) {
  const { messages } = useLanguage();
  const { isConcealing, isRunning, lands, runKey, aimStyle, refs, finish } = concealment;

  const classes = ['concealment', isRunning ? 'run' : '', lands ? 'lands' : '']
    .filter(Boolean)
    .join(' ');

  const handleVeilAnimationEnd = (e: AnimationEvent<HTMLDivElement>): void => {
    if (e.target === e.currentTarget) {
      finish();
    }
  };

  return (
    <div
      ref={refs.veilRef}
      className={classes}
      id="concealment"
      hidden={!isConcealing}
      style={aimStyle as CSSProperties}
      onClick={finish}
    >
      {isConcealing ? (
        <>
          <div
            key={`veil-${runKey}`}
            className="veil-layer"
            aria-hidden="true"
            onAnimationEnd={handleVeilAnimationEnd}
          >
            <StarfieldSvg
              className="veil-stars"
              preserveAspectRatio="xMidYMid slice"
              seed={19}
              count={220}
              constellations={VEIL_CONSTELLATIONS}
              lineClass="constellation"
            />
          </div>
          <div key={`seal-${runKey}`} className="veil-seal" aria-hidden="true">
            <EclipseSeal />
          </div>
          <button
            ref={refs.skipBtnRef}
            className="skip"
            type="button"
            id="skip"
            onClick={(e) => {
              e.stopPropagation();
              finish();
            }}
          >
            <span>{messages['c.skip']}</span>
            <kbd>Esc</kbd>
          </button>
        </>
      ) : null}
    </div>
  );
}
