import { describe, expect, it } from 'vitest';
import { WEIGHT_SERIES_7D } from '../data/portfolio';
import { computeLinearTrend, createRng, generateBarcodeBars, generateSky, generateSky48 } from '../lib/rng';

describe('deterministic SVG generators and weight trend math', () => {
  it('produces reproducible numbers in [0, 1) from createRng', () => {
    const a = createRng(48);
    const b = createRng(48);
    for (let i = 0; i < 20; i++) {
      const va = a();
      const vb = b();
      expect(va).toBe(vb);
      expect(va).toBeGreaterThanOrEqual(0);
      expect(va).toBeLessThan(1);
    }
  });

  it('generates 48 stars arranged across 4 constellation rows', () => {
    const sky48 = generateSky48();
    expect(sky48.rows).toHaveLength(4);
    expect(sky48.stars).toHaveLength(48);
  });

  it('generates seeded starfield data cleanly', () => {
    const sky = generateSky(7, 140, [
      [
        [100, 100],
        [200, 200],
      ],
    ]);
    expect(sky.dots).toHaveLength(140);
    expect(sky.stars).toHaveLength(7);
    expect(sky.constellations).toHaveLength(1);
    expect(sky.constellations[0].d).toBe('M100 100L200 200');
  });

  it('generates barcode bars inside SVG bounds', () => {
    const bars = generateBarcodeBars();
    expect(bars.length).toBeGreaterThan(10);
    for (const bar of bars) {
      expect(bar.x).toBeGreaterThanOrEqual(6);
      expect(bar.x + bar.width).toBeLessThanOrEqual(89);
    }
  });

  it('computes a negative OLS linear slope for the 7-day sample weight curve', () => {
    const trend = computeLinearTrend(WEIGHT_SERIES_7D);
    expect(trend.slope).toBeLessThan(-0.1);
    expect(trend.intercept).toBeCloseTo(78.6, 0);
    const single = computeLinearTrend([78.0]);
    expect(single.slope).toBe(0);
    expect(single.intercept).toBe(78.0);
  });
});
