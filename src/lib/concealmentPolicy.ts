export const REVEALED_STORAGE_KEY = 'ml-revealed';
export const REVEALED_STORAGE_VALUE = '1';

export interface ConcealmentDecision {
  readonly shouldConceal: boolean;
  readonly isGentle: boolean;
}

export interface ConcealmentEnv {
  readonly search: string;
  readonly hash: string;
  readonly forcedColors: boolean;
  readonly reducedMotion: boolean;
  readonly hasSeenReveal: boolean;
}

export function evaluateConcealmentPolicy(env: ConcealmentEnv): ConcealmentDecision {
  if (env.forcedColors) {
    return { shouldConceal: false, isGentle: false };
  }

  const params = new URLSearchParams(env.search);
  if (params.get('revealed') === '1' || env.hash === '#revealed') {
    return { shouldConceal: false, isGentle: false };
  }

  if (params.get('intro') === '1') {
    return { shouldConceal: true, isGentle: env.reducedMotion };
  }

  if (env.hasSeenReveal) {
    return { shouldConceal: false, isGentle: false };
  }

  return { shouldConceal: true, isGentle: env.reducedMotion };
}

export function readHasSeenReveal(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(REVEALED_STORAGE_KEY) === REVEALED_STORAGE_VALUE;
  } catch {
    return false;
  }
}

export function markConcealmentRevealed(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REVEALED_STORAGE_KEY, REVEALED_STORAGE_VALUE);
  } catch {
    // localStorage may be unavailable in restricted contexts
  }
}

export function resolveConcealmentPolicy(): ConcealmentDecision {
  if (typeof window === 'undefined') {
    return { shouldConceal: false, isGentle: false };
  }

  const forcedColors = Boolean(window.matchMedia?.('(forced-colors: active)').matches);
  const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  return evaluateConcealmentPolicy({
    search: window.location.search,
    hash: window.location.hash,
    forcedColors,
    reducedMotion,
    hasSeenReveal: readHasSeenReveal(),
  });
}
