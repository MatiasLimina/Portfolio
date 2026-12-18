import { describe, expect, it } from 'vitest';
import { WEIGHT_TREND_7D } from '../data/appCaloriasCapture';
import { HERO_CONSTELLATIONS } from '../data/constellations';
import {
  evaluateConcealmentPolicy,
  markConcealmentRevealed,
  readHasSeenReveal,
  resolveConcealmentPolicy,
  REVEALED_STORAGE_KEY,
  REVEALED_STORAGE_VALUE,
} from '../lib/concealmentPolicy';
import { computeLinearTrend, formatWeightKg, resolveWrapKeyIndex } from '../lib/phoneTrend';
import { createRng, generateSky, generateTestSky } from '../lib/rng';

describe('Concealment policy (src/lib/concealmentPolicy.ts)', () => {
  it('conceals on Primera visita and marks gentle mode when prefers-reduced-motion is active', () => {
    expect(
      evaluateConcealmentPolicy({
        search: '',
        forcedColors: false,
        reducedMotion: false,
        hasSeenReveal: false,
      }),
    ).toEqual({ shouldConceal: true, isGentle: false });

    expect(
      evaluateConcealmentPolicy({
        search: '',
        forcedColors: false,
        reducedMotion: true,
        hasSeenReveal: false,
      }),
    ).toEqual({ shouldConceal: true, isGentle: true });
  });

  it('skips Concealment on repeat visits when ml-revealed=1 was already persisted', () => {
    expect(REVEALED_STORAGE_KEY).toBe('ml-revealed');
    expect(REVEALED_STORAGE_VALUE).toBe('1');

    expect(
      evaluateConcealmentPolicy({
        search: '',
        forcedColors: false,
        reducedMotion: false,
        hasSeenReveal: true,
      }),
    ).toEqual({ shouldConceal: false, isGentle: false });

    expect(
      evaluateConcealmentPolicy({
        search: '',
        forcedColors: false,
        reducedMotion: true,
        hasSeenReveal: true,
      }),
    ).toEqual({ shouldConceal: false, isGentle: false });
  });

  it('enforces priority order: forced-colors > ?revealed=1 > ?intro=1 > repeat visit', () => {
    // forced-colors always skips, even with ?intro=1 on Primera visita
    expect(
      evaluateConcealmentPolicy({
        search: '?intro=1',
        forcedColors: true,
        reducedMotion: true,
        hasSeenReveal: false,
      }),
    ).toEqual({ shouldConceal: false, isGentle: false });

    // ?revealed=1 skips on Primera visita and beats ?intro=1
    expect(
      evaluateConcealmentPolicy({
        search: '?revealed=1',
        forcedColors: false,
        reducedMotion: false,
        hasSeenReveal: false,
      }),
    ).toEqual({ shouldConceal: false, isGentle: false });

    expect(
      evaluateConcealmentPolicy({
        search: '?intro=1&revealed=1',
        forcedColors: false,
        reducedMotion: false,
        hasSeenReveal: false,
      }),
    ).toEqual({ shouldConceal: false, isGentle: false });

    // ?intro=1 forces Revelación on repeat visits and preserves reduced-motion gentleness
    expect(
      evaluateConcealmentPolicy({
        search: '?lang=en&intro=1',
        forcedColors: false,
        reducedMotion: false,
        hasSeenReveal: true,
      }),
    ).toEqual({ shouldConceal: true, isGentle: false });

    expect(
      evaluateConcealmentPolicy({
        search: '?lang=en&intro=1',
        forcedColors: false,
        reducedMotion: true,
        hasSeenReveal: true,
      }),
    ).toEqual({ shouldConceal: true, isGentle: true });

    // Non-"1" values do not trigger overrides
    expect(
      evaluateConcealmentPolicy({
        search: '?revealed=0',
        forcedColors: false,
        reducedMotion: false,
        hasSeenReveal: false,
      }),
    ).toEqual({ shouldConceal: true, isGentle: false });

    expect(
      evaluateConcealmentPolicy({
        search: '?intro=0',
        forcedColors: false,
        reducedMotion: false,
        hasSeenReveal: true,
      }),
    ).toEqual({ shouldConceal: false, isGentle: false });
  });

  it('degrades safely in pure Node environments without window', () => {
    expect(typeof window).toBe('undefined');
    expect(readHasSeenReveal()).toBe(false);
    expect(() => markConcealmentRevealed()).not.toThrow();
    expect(resolveConcealmentPolicy()).toEqual({ shouldConceal: false, isGentle: false });
  });
});

describe('Phone 7-day trend math & keyboard wrapping (src/lib/phoneTrend.ts)', () => {
  it('computes exact ordinary least-squares linear trend for edge cases, analytical examples, and WEIGHT_TREND_7D', () => {
    expect(computeLinearTrend([])).toEqual({ slope: 0, intercept: 0 });
    expect(computeLinearTrend([78.2])).toEqual({ slope: 0, intercept: 78.2 });

    // Exact line y = 2x + 10
    const rising = computeLinearTrend([10, 12, 14, 16]);
    expect(rising.slope).toBeCloseTo(2, 10);
    expect(rising.intercept).toBeCloseTo(10, 10);

    // Flat line
    const flat = computeLinearTrend([78.0, 78.0, 78.0, 78.0]);
    expect(flat.slope).toBeCloseTo(0, 10);
    expect(flat.intercept).toBeCloseTo(78.0, 10);

    // Worked noisy descending series: [80, 79, 79, 77] -> slope = -0.9, intercept = 80.1
    const noisy = computeLinearTrend([80, 79, 79, 77]);
    expect(noisy.slope).toBeCloseTo(-0.9, 10);
    expect(noisy.intercept).toBeCloseTo(80.1, 10);

    // Actual App Calorías 7-day illustrative curve: [78.6, 78.4, 78.5, 78.1, 78.0, 77.9, 77.7]
    // Analytical OLS: slope = -29.4 / 196 = -0.15 kg/day, intercept = 550.35 / 7 ≈ 78.6214
    const realSeries = WEIGHT_TREND_7D.map((point) => point.kg);
    const trend7d = computeLinearTrend(realSeries);
    expect(trend7d.slope).toBeCloseTo(-0.15, 10);
    expect(trend7d.intercept).toBeCloseTo(550.35 / 7, 10);
  });

  it('wraps keyboard navigation across both ends for Arrow keys, jumps on Home/End, and ignores unrelated keys', () => {
    expect(resolveWrapKeyIndex('ArrowRight', 0, 7)).toBe(1);
    expect(resolveWrapKeyIndex('ArrowDown', 5, 7)).toBe(6);
    expect(resolveWrapKeyIndex('ArrowRight', 6, 7)).toBe(0);
    expect(resolveWrapKeyIndex('ArrowDown', 6, 7)).toBe(0);

    expect(resolveWrapKeyIndex('ArrowLeft', 6, 7)).toBe(5);
    expect(resolveWrapKeyIndex('ArrowUp', 1, 7)).toBe(0);
    expect(resolveWrapKeyIndex('ArrowLeft', 0, 7)).toBe(6);
    expect(resolveWrapKeyIndex('ArrowUp', 0, 7)).toBe(6);

    expect(resolveWrapKeyIndex('Home', 4, 7)).toBe(0);
    expect(resolveWrapKeyIndex('End', 2, 7)).toBe(6);

    // Single-element ring stays at index 0
    expect(resolveWrapKeyIndex('ArrowRight', 0, 1)).toBe(0);
    expect(resolveWrapKeyIndex('ArrowLeft', 0, 1)).toBe(0);
    expect(resolveWrapKeyIndex('Home', 0, 1)).toBe(0);
    expect(resolveWrapKeyIndex('End', 0, 1)).toBe(0);

    // Unhandled keys and empty lists return null
    expect(resolveWrapKeyIndex('Enter', 2, 7)).toBeNull();
    expect(resolveWrapKeyIndex('Escape', 2, 7)).toBeNull();
    expect(resolveWrapKeyIndex('Tab', 2, 7)).toBeNull();
    expect(resolveWrapKeyIndex('ArrowRight', 0, 0)).toBeNull();
    expect(resolveWrapKeyIndex('Home', 0, -3)).toBeNull();
  });

  it('formats weights with one decimal place and Spanish comma separator', () => {
    expect(formatWeightKg(78.6)).toBe('78,6');
    expect(formatWeightKg(78)).toBe('78,0');
    expect(formatWeightKg(77.74)).toBe('77,7');
    expect(formatWeightKg(77.76)).toBe('77,8');
    expect(formatWeightKg(0)).toBe('0,0');
  });
});

describe('Deterministic PRNG and sky generators (src/lib/rng.ts)', () => {
  it('produces reproducible sequences in [0, 1) for a fixed seed and diverges for different seeds', () => {
    const first = createRng(42);
    const second = createRng(42);
    const other = createRng(99);

    const seqA = Array.from({ length: 200 }, () => first());
    const seqB = Array.from({ length: 200 }, () => second());
    const seqOther = Array.from({ length: 200 }, () => other());

    expect(seqA).toEqual(seqB);
    expect(seqA).not.toEqual(seqOther);

    for (const value of seqA) {
      expect(Number.isFinite(value)).toBe(true);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }

    // Sanity check that the generator spreads values across both halves of [0, 1)
    expect(seqA.some((v) => v < 0.25)).toBe(true);
    expect(seqA.some((v) => v > 0.75)).toBe(true);
  });

  it('generates deterministic sky dots, 7 four-point stars, and constellation paths within viewBox bounds', () => {
    const skyA = generateSky(1337, 60, HERO_CONSTELLATIONS);
    const skyB = generateSky(1337, 60, HERO_CONSTELLATIONS);

    expect(skyA).toEqual(skyB);
    expect(skyA.dots).toHaveLength(60);
    expect(skyA.stars).toHaveLength(7);
    expect(skyA.constellations).toHaveLength(HERO_CONSTELLATIONS.length);

    for (const dot of skyA.dots) {
      const cx = Number(dot.cx);
      const cy = Number(dot.cy);
      const r = Number(dot.r);
      const opacity = Number(dot.opacity);

      expect(cx).toBeGreaterThanOrEqual(0);
      expect(cx).toBeLessThanOrEqual(1200);
      expect(cy).toBeGreaterThanOrEqual(0);
      expect(cy).toBeLessThanOrEqual(800);
      expect(r).toBeGreaterThanOrEqual(0.35);
      expect(r).toBeLessThanOrEqual(1.65);
      expect(['#CCF2FF', '#ECECF4']).toContain(dot.fill);
      expect(opacity).toBeGreaterThanOrEqual(0.18);
      expect(opacity).toBeLessThanOrEqual(0.73);
    }

    for (const star of skyA.stars) {
      const match = star.transform.match(/^translate\(([\d.]+) ([\d.]+)\) scale\(([\d.]+)\)$/);
      expect(match).not.toBeNull();
      const sx = Number(match![1]);
      const sy = Number(match![2]);
      const scale = Number(match![3]);
      const opacity = Number(star.opacity);

      expect(sx).toBeGreaterThanOrEqual(0);
      expect(sx).toBeLessThanOrEqual(1200);
      expect(sy).toBeGreaterThanOrEqual(0);
      expect(sy).toBeLessThanOrEqual(800);
      expect(scale).toBeGreaterThanOrEqual(3);
      expect(scale).toBeLessThanOrEqual(7);
      expect(opacity).toBeGreaterThanOrEqual(0.35);
      expect(opacity).toBeLessThanOrEqual(0.75);
    }

    expect(skyA.constellations[0].d).toBe('M1020 90L1080 140L1135 128L1170 190');
    expect(skyA.constellations[0].points).toBe(HERO_CONSTELLATIONS[0]);
  });

  it('generates deterministic test-sky constellations for edge counts and the 49-file App Calorías sky', () => {
    expect(generateTestSky(0)).toEqual({ rows: [], stars: [] });
    expect(generateTestSky(-4)).toEqual({ rows: [], stars: [] });

    const single = generateTestSky(1);
    expect(single.rows).toEqual([]);
    expect(single.stars).toHaveLength(1);

    const sky49A = generateTestSky(49);
    const sky49B = generateTestSky(49);
    expect(sky49A).toEqual(sky49B);
    expect(sky49A.stars).toHaveLength(49);
    expect(sky49A.rows).toHaveLength(4);

    for (const rowPath of sky49A.rows) {
      expect(rowPath).toMatch(/^M[\d.]+ [\d.]+(?:L[\d.]+ [\d.]+)+$/);
    }

    sky49A.stars.forEach((star, index) => {
      expect(star.transform).toMatch(/^translate\([\d.]+ [\d.]+\) scale\([\d.]+\)$/);
      expect(star.fill).toBe(index % 7 === 3 ? '#CCF2FF' : '#ECECF4');
      const opacity = Number(star.opacity);
      expect(opacity).toBeGreaterThanOrEqual(0.6);
      expect(opacity).toBeLessThanOrEqual(1.0);
    });
  });
});
