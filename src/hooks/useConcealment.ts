import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export type VeilState = 'open' | 'closing' | 'closed' | 'opening';

function prefersReducedMotion(): boolean {
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

interface UseConcealmentOptions {
  toggleRef: RefObject<HTMLButtonElement | null>;
  revealBtnRef: RefObject<HTMLButtonElement | null>;
  skipLinkRef: RefObject<HTMLAnchorElement | null>;
}

export function useConcealment({ toggleRef, revealBtnRef, skipLinkRef }: UseConcealmentOptions) {
  const initialMode = useRef<'open' | 'hold' | 'auto-default' | 'auto-url'>('open');
  if (initialMode.current === 'open' && typeof window !== 'undefined') {
    const search = window.location.search;
    const skipRevealed = /[?&]revealed=1(?:&|$)/.test(search);
    const forceHold = /[?&]intro=hold(?:&|$)/.test(search);
    const forceIntro = /[?&]intro=1(?:&|$)/.test(search);
    if (!skipRevealed) {
      if (forceHold) {
        initialMode.current = 'hold';
      } else if (forceIntro) {
        initialMode.current = 'auto-url';
      } else if (!prefersReducedMotion()) {
        initialMode.current = 'auto-default';
      }
    }
  }

  const startsClosed = initialMode.current !== 'open';
  const [veilState, setVeilState] = useState<VeilState>(() => (startsClosed ? 'closed' : 'open'));
  const [isActive, setIsActive] = useState<boolean>(startsClosed);
  const [isClosed, setIsClosed] = useState<boolean>(startsClosed);
  const [isWaxing, setIsWaxing] = useState<boolean>(false);
  const [isParting, setIsParting] = useState<boolean>(false);
  const [isInstant, setIsInstant] = useState<boolean>(false);

  const veilStateRef = useRef<VeilState>(veilState);
  veilStateRef.current = veilState;

  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | undefined>(undefined);
  const returnFocusRef = useRef<boolean>(false);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== undefined) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = undefined;
    }
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  const finishReveal = useCallback(
    (restoreFocus: boolean) => {
      clearTimers();
      const focusWasOnVeil =
        typeof document !== 'undefined' &&
        revealBtnRef.current !== null &&
        document.activeElement === revealBtnRef.current;

      document.documentElement.classList.remove('intro-veiled');
      setIsActive(false);
      setIsClosed(false);
      setIsWaxing(false);
      setIsParting(false);
      setVeilState('open');

      if (restoreFocus) {
        schedule(() => {
          toggleRef.current?.focus({ preventScroll: true });
        }, 0);
      } else if (focusWasOnVeil) {
        schedule(() => {
          skipLinkRef.current?.focus({ preventScroll: true });
        }, 0);
      }
      returnFocusRef.current = false;

      schedule(() => {
        setIsInstant(false);
      }, 30);
    },
    [clearTimers, revealBtnRef, schedule, skipLinkRef, toggleRef],
  );

  const revealInstant = useCallback(() => {
    if (veilStateRef.current === 'open') return;
    setIsInstant(true);
    finishReveal(returnFocusRef.current);
  }, [finishReveal]);

  const revealCeremonial = useCallback(() => {
    if (veilStateRef.current === 'open' || veilStateRef.current === 'opening') return;
    clearTimers();
    setVeilState('opening');

    if (prefersReducedMotion()) {
      setIsParting(true);
      setIsClosed(false);
      schedule(() => finishReveal(returnFocusRef.current), 230);
      return;
    }

    setIsWaxing(true);
    schedule(() => {
      setIsParting(true);
      setIsClosed(false);
    }, 520);
    schedule(() => finishReveal(returnFocusRef.current), 1320);
  }, [clearTimers, finishReveal, schedule]);

  const conceal = useCallback(() => {
    if (veilStateRef.current !== 'open') return;
    clearTimers();
    returnFocusRef.current = true;
    setVeilState('closing');
    setIsInstant(false);
    setIsWaxing(false);
    setIsParting(false);
    setIsClosed(false);
    setIsActive(true);

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = undefined;
      setIsClosed(true);
      revealBtnRef.current?.focus({ preventScroll: true });
    });

    schedule(() => {
      if (veilStateRef.current === 'closing') {
        setVeilState('closed');
      }
    }, prefersReducedMotion() ? 220 : 800);
  }, [clearTimers, revealBtnRef, schedule]);

  // Run initial arrival entrance sequence if started veiled
  useEffect(() => {
    document.documentElement.classList.remove('intro-veiled');
    const mode = initialMode.current;

    if (mode === 'hold') {
      returnFocusRef.current = false;
      revealBtnRef.current?.focus({ preventScroll: true });
      return () => clearTimers();
    }

    if (mode === 'auto-default' || mode === 'auto-url') {
      const waitBeforeUnveil = mode === 'auto-url' ? 750 : 180;
      returnFocusRef.current = false;
      schedule(revealCeremonial, prefersReducedMotion() ? 220 : waitBeforeUnveil);
    }

    return () => clearTimers();
  }, [clearTimers, revealBtnRef, revealCeremonial, schedule]);

  // Escape dismissal & Tab focus trap while veiled
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (veilStateRef.current === 'open') return;
      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault();
        revealInstant();
        return;
      }
      if (event.key === 'Tab') {
        event.preventDefault();
        revealBtnRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [revealBtnRef, revealInstant]);

  return {
    veilState,
    isShielded: veilState !== 'open',
    isActive,
    isClosed,
    isWaxing,
    isParting,
    isInstant,
    conceal,
    revealCeremonial,
    revealInstant,
  };
}
