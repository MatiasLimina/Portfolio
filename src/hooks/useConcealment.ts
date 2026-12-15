import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export interface ConcealmentRefs {
  readonly overlayRef: RefObject<HTMLDivElement | null>;
  readonly veilLayerRef: RefObject<HTMLDivElement | null>;
  readonly heroSealRef: RefObject<SVGSVGElement | null>;
  readonly skipBtnRef: RefObject<HTMLButtonElement | null>;
  readonly mainRef: RefObject<HTMLElement | null>;
  readonly inertRootRef: RefObject<HTMLDivElement | null>;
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
  return window.matchMedia ? window.matchMedia('(forced-colors: active)') : null;
}

function getReduceMQ(): MediaQueryList | null {
  return window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
}

export function useConcealment(): ConcealmentState {
  const { messages, langVersion } = useLanguage();

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const veilLayerRef = useRef<HTMLDivElement | null>(null);
  const heroSealRef = useRef<SVGSVGElement | null>(null);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const inertRootRef = useRef<HTMLDivElement | null>(null);

  const returnFocusRef = useRef<HTMLElement | null>(null);
  const shouldRestoreFocusRef = useRef(false);
  const safetyTimerRef = useRef<number | null>(null);
  const noteTimerRef = useRef<number | null>(null);

  const [isConcealing, setIsConcealing] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('is-concealing');
  });
  const [isGentle, setIsGentle] = useState(false);
  const [isRunning, setIsRunning] = useState(isConcealing);
  const [lands, setLands] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [replayNotice, setReplayNotice] = useState('');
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
    const hadFocus = Boolean(overlayRef.current?.contains(document.activeElement));
    shouldRestoreFocusRef.current = hadFocus;

    const rootEl = document.documentElement;
    rootEl.classList.remove('is-concealing', 'is-first', 'is-gentle');

    // Libera inert en DOM antes del efecto de layout que restaura foco.
    if (inertRootRef.current) {
      inertRootRef.current.removeAttribute('inert');
      inertRootRef.current.inert = false;
    }

    setIsConcealing(false);
    setIsRunning(false);
    setIsGentle(false);
    setLands(false);
  }, []);

  // Sincroniza clases de <html> e inert imperativo en montajes y cierres.
  useLayoutEffect(() => {
    const rootEl = document.documentElement;
    if (isConcealing) {
      rootEl.classList.add('is-concealing');
      rootEl.classList.toggle('is-gentle', isGentle);
      if (inertRootRef.current) {
        inertRootRef.current.setAttribute('inert', '');
        inertRootRef.current.inert = true;
      }
    } else {
      rootEl.classList.remove('is-concealing', 'is-first', 'is-gentle');
      if (inertRootRef.current) {
        inertRootRef.current.removeAttribute('inert');
        inertRootRef.current.inert = false;
      }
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
  }, [isConcealing, isGentle]);

  useEffect(() => {
    if (!isConcealing) return;
    if (getForcedMQ()?.matches) {
      finish();
      return;
    }

    aim();
    setIsRunning(true);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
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
  }, [isConcealing, runKey, aim, finish]);

  useEffect(() => {
    setReplayNotice('');
  }, [langVersion]);

  useEffect(() => {
    return () => {
      if (noteTimerRef.current !== null) {
        window.clearTimeout(noteTimerRef.current);
      }
    };
  }, []);

  const replay = useCallback(
    (triggerEl: HTMLElement | null) => {
      if (getForcedMQ()?.matches) {
        finish();
        return;
      }
      returnFocusRef.current = triggerEl;
      const gentle = Boolean(getReduceMQ()?.matches);
      setIsGentle(gentle);
      setIsRunning(false);
      setRunKey((k) => k + 1);
      setIsConcealing(true);

      window.requestAnimationFrame(() => {
        skipBtnRef.current?.focus({ preventScroll: true });
      });

      if (gentle) {
        setReplayNotice(messages['c.gentle']);
        if (noteTimerRef.current !== null) {
          window.clearTimeout(noteTimerRef.current);
        }
        noteTimerRef.current = window.setTimeout(() => {
          setReplayNotice('');
        }, 4000);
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
      veilLayerRef,
      heroSealRef,
      skipBtnRef,
      mainRef,
      inertRootRef,
    },
    finish,
    replay,
  };
}
