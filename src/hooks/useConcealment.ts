import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  markConcealmentRevealed,
  resolveConcealmentPolicy,
  type ConcealmentDecision,
} from '../lib/concealmentPolicy';

export interface ConcealmentRefs {
  readonly overlayRef: RefObject<HTMLDivElement | null>;
  readonly heroSealRef: RefObject<SVGSVGElement | null>;
  readonly skipBtnRef: RefObject<HTMLButtonElement | null>;
  readonly mainRef: RefObject<HTMLElement | null>;
}

export interface ConcealmentState {
  readonly isConcealing: boolean;
  readonly isGentle: boolean;
  readonly isRunning: boolean;
  readonly lands: boolean;
  readonly runKey: number;
  readonly replayNotice: string;
  readonly aimStyle: { '--tx'?: string; '--ty'?: string; '--k'?: string };
  readonly refs: ConcealmentRefs;
  readonly finish: () => void;
  readonly replay: (triggerEl: HTMLElement | null) => void;
}

function getForcedMQ(): MediaQueryList | null {
  return typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(forced-colors: active)')
    : null;
}

function getReduceMQ(): MediaQueryList | null {
  return typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
}

export function useConcealment(): ConcealmentState {
  const { messages, langVersion } = useLanguage();

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const heroSealRef = useRef<SVGSVGElement | null>(null);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  const initialPolicyRef = useRef<ConcealmentDecision | null>(null);
  if (initialPolicyRef.current === null) {
    initialPolicyRef.current = resolveConcealmentPolicy();
  }
  const initialPolicy = initialPolicyRef.current;

  const isConcealingRef = useRef<boolean>(initialPolicy.shouldConceal);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const focusSkipOnOpenRef = useRef(false);
  const shouldRestoreFocusRef = useRef(false);
  const safetyTimerRef = useRef<number | null>(null);
  const prevLangVersionRef = useRef<number>(langVersion);

  const [isConcealing, setIsConcealing] = useState<boolean>(initialPolicy.shouldConceal);
  const [isGentle, setIsGentle] = useState<boolean>(initialPolicy.isGentle);
  // Waits for synchronous aim() in useLayoutEffect before enabling .run on the veil.
  const [isRunning, setIsRunning] = useState(false);
  const [lands, setLands] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [replayNotice, setReplayNotice] = useState<string>(() =>
    initialPolicy.shouldConceal && initialPolicy.isGentle ? messages['c.gentle'] : '',
  );
  const [aimStyle, setAimStyle] = useState<{ '--tx'?: string; '--ty'?: string; '--k'?: string }>({});

  const aim = useCallback(() => {
    const heroSeal = heroSealRef.current;
    const overlay = overlayRef.current;
    const veilSeal = overlay?.querySelector('.veil-seal') as HTMLElement | null;
    if (!heroSeal || !veilSeal) {
      setLands(false);
      return;
    }
    const target = heroSeal.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const size = veilSeal.offsetWidth;
    const visible = target.width > 0 && size > 0 && target.top < vh * 0.9 && target.bottom > vh * 0.1;
    if (!visible) {
      setLands(false);
      return;
    }
    const dx = target.left + target.width / 2 - vw / 2;
    const dy = target.top + target.height / 2 - vh / 2;
    setAimStyle({
      '--tx': `${dx.toFixed(1)}px`,
      '--ty': `${dy.toFixed(1)}px`,
      '--k': (target.width / size).toFixed(4),
    });
    setLands(true);
  }, []);

  const finish = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (isConcealingRef.current) {
      markConcealmentRevealed();
      shouldRestoreFocusRef.current = true;
      isConcealingRef.current = false;
    }
    focusSkipOnOpenRef.current = false;

    setIsConcealing(false);
    setIsRunning(false);
    setIsGentle(false);
    setLands(false);
  }, []);

  // Syncs <html> classes, aims the seal before .run, and manages focus across inert transitions.
  useLayoutEffect(() => {
    const rootEl = document.documentElement;
    if (isConcealing) {
      if (getForcedMQ()?.matches) {
        finish();
        return;
      }
      rootEl.classList.add('is-concealing');
      rootEl.classList.toggle('is-gentle', isGentle);
      if (isGentle) {
        setLands(false);
      } else {
        aim();
      }
      setIsRunning(true);
      if (focusSkipOnOpenRef.current) {
        focusSkipOnOpenRef.current = false;
        skipBtnRef.current?.focus({ preventScroll: true });
      }
    } else {
      rootEl.classList.remove('is-concealing', 'is-first', 'is-gentle');
      if (shouldRestoreFocusRef.current) {
        shouldRestoreFocusRef.current = false;
        const target = returnFocusRef.current;
        if (target && target.isConnected) {
          target.focus({ preventScroll: true });
        } else {
          mainRef.current?.focus({ preventScroll: true });
        }
        returnFocusRef.current = null;
      }
    }

    return () => {
      rootEl.classList.remove('is-concealing', 'is-first', 'is-gentle');
    };
  }, [isConcealing, isGentle, runKey, aim, finish]);

  useEffect(() => {
    if (!isConcealing || getForcedMQ()?.matches) return;

    let cancelled = false;
    if (!isGentle && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) aim();
      });
    }

    safetyTimerRef.current = window.setTimeout(finish, 2200);

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finish();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        skipBtnRef.current?.focus({ preventScroll: true });
      }
    };

    const onHashChange = (): void => {
      if (window.location.hash === '#revealed') {
        finish();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('hashchange', onHashChange);

    return () => {
      cancelled = true;
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [isConcealing, isGentle, runKey, aim, finish]);

  useEffect(() => {
    if (prevLangVersionRef.current !== langVersion) {
      prevLangVersionRef.current = langVersion;
      setReplayNotice('');
    }
  }, [langVersion]);

  useEffect(() => {
    if (!replayNotice) return;
    const timer = window.setTimeout(() => {
      setReplayNotice('');
    }, 4000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [replayNotice, runKey]);

  const replay = useCallback(
    (triggerEl: HTMLElement | null) => {
      if (getForcedMQ()?.matches) {
        finish();
        return;
      }
      returnFocusRef.current = triggerEl;
      focusSkipOnOpenRef.current = true;
      const gentle = Boolean(getReduceMQ()?.matches);
      isConcealingRef.current = true;
      setIsGentle(gentle);
      setIsRunning(false);
      setRunKey((k) => k + 1);
      setIsConcealing(true);

      if (gentle) {
        setReplayNotice(messages['c.gentle']);
      }
    },
    [finish, messages],
  );

  return {
    isConcealing,
    isGentle,
    isRunning,
    lands,
    runKey,
    replayNotice,
    aimStyle,
    refs: {
      overlayRef,
      heroSealRef,
      skipBtnRef,
      mainRef,
    },
    finish,
    replay,
  };
}
