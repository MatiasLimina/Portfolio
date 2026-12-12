import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/content';

export const SPINE_STOP_INDICES = [2, 5, 8, 11] as const;
export const SPINE_COUNT = 13;
const STOP_SELECTORS = ['#app-calorias', '#proyectos', '#trayectoria', '#contacto'] as const;

export function useLunarSpine(lang: Lang) {
  const [phases, setPhases] = useState<number[]>(() => new Array(SPINE_COUNT).fill(0));
  const [activeStopIndex, setActiveStopIndex] = useState<number>(-1);
  const spinePositionsRef = useRef<number[]>(new Array(SPINE_COUNT).fill(0));

  const updateSpine = useCallback(() => {
    const y = window.scrollY;
    const positions = spinePositionsRef.current;

    const nextPhases = positions.map((_, index) => {
      if (index === 0) return 1;
      const prevY = positions[index - 1] ?? 0;
      const currY = positions[index] ?? 0;
      const value = currY > prevY ? (y - prevY) / (currY - prevY) : y >= currY ? 1 : 0;
      return Number(Math.min(1, Math.max(0, value)).toFixed(3));
    });

    let active = -1;
    SPINE_STOP_INDICES.forEach((nodeIdx, stopIdx) => {
      if (y >= (positions[nodeIdx] ?? Infinity) - 2) {
        active = stopIdx;
      }
    });

    setPhases(nextPhases);
    setActiveStopIndex(active);
  }, []);

  const computeSpine = useCallback(() => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const offset = window.innerHeight * 0.32;
    const lastIdx = SPINE_COUNT - 1;
    const anchors: [number, number][] = [[0, 0]];

    STOP_SELECTORS.forEach((selector, k) => {
      const section = document.querySelector(selector);
      const y = section ? section.getBoundingClientRect().top + window.scrollY - offset : maxScroll;
      anchors.push([SPINE_STOP_INDICES[k], y]);
    });
    anchors.push([lastIdx, maxScroll]);

    for (let a = 1; a < anchors.length; a++) {
      const remaining = anchors.length - 1 - a;
      const lo = anchors[a - 1][1] + 1;
      const hi = maxScroll - remaining;
      anchors[a][1] = Math.min(Math.max(anchors[a][1], lo), Math.max(lo, hi));
    }

    const nextPositions = new Array<number>(SPINE_COUNT).fill(0);
    for (let a = 0; a < anchors.length - 1; a++) {
      const [i0, y0] = anchors[a];
      const [i1, y1] = anchors[a + 1];
      for (let i = i0; i <= i1; i++) {
        nextPositions[i] = y0 + (y1 - y0) * ((i - i0) / Math.max(1, i1 - i0));
      }
    }

    spinePositionsRef.current = nextPositions;
    updateSpine();
  }, [updateSpine]);

  useEffect(() => {
    computeSpine();
    let ticking = false;
    let cancelled = false;
    let rafId: number | undefined;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = window.requestAnimationFrame(() => {
        ticking = false;
        if (!cancelled) {
          updateSpine();
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', computeSpine);
    window.addEventListener('load', computeSpine);
    document.fonts?.ready?.then(() => {
      if (!cancelled) computeSpine();
    });

    const mainEl = document.querySelector('main');
    const observer =
      typeof ResizeObserver !== 'undefined' && mainEl ? new ResizeObserver(() => computeSpine()) : null;
    if (observer && mainEl) {
      observer.observe(mainEl);
    }

    return () => {
      cancelled = true;
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', computeSpine);
      window.removeEventListener('load', computeSpine);
      observer?.disconnect();
    };
  }, [computeSpine, updateSpine, lang]);

  return { phases, activeStopIndex };
}
