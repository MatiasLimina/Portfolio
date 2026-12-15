export interface SkyDot {
  readonly cx: string;
  readonly cy: string;
  readonly r: string;
  readonly fill: string;
  readonly opacity: string;
}

export interface SkyStar4 {
  readonly transform: string;
  readonly opacity: string;
}

export interface SkyConstellation {
  readonly d: string;
  readonly points: readonly (readonly [number, number])[];
}

export interface SkyData {
  readonly dots: readonly SkyDot[];
  readonly stars: readonly SkyStar4[];
  readonly constellations: readonly SkyConstellation[];
}

export interface Sky48Star {
  readonly transform: string;
  readonly fill: string;
  readonly opacity: string;
}

export interface Sky48Data {
  readonly rows: readonly string[];
  readonly stars: readonly Sky48Star[];
}

export interface BarcodeBar {
  readonly x: number;
  readonly width: number;
}

export interface LinearTrend {
  readonly slope: number;
  readonly intercept: number;
}

/** Deterministic Mulberry32 PRNG matching the locked A3 prototype. */
export function createRng(initialSeed: number): () => number {
  let seed = initialSeed;
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateSky(
  seed: number,
  count: number,
  constellations: readonly (readonly (readonly [number, number])[])[],
): SkyData {
  const rand = createRng(seed);
  const dots: SkyDot[] = [];
  for (let i = 0; i < count; i++) {
    dots.push({
      cx: (rand() * 1200).toFixed(1),
      cy: (rand() * 800).toFixed(1),
      r: (0.35 + rand() * rand() * 1.3).toFixed(2),
      fill: rand() > 0.85 ? '#CCF2FF' : '#ECECF4',
      opacity: (0.18 + rand() * 0.55).toFixed(2),
    });
  }

  const stars: SkyStar4[] = [];
  for (let s = 0; s < 7; s++) {
    const sx = rand() * 1200;
    const sy = rand() * 800;
    const k = 3 + rand() * 4;
    stars.push({
      transform: `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${k.toFixed(1)})`,
      opacity: (0.35 + rand() * 0.4).toFixed(2),
    });
  }

  const mappedConstellations: SkyConstellation[] = constellations.map((pts) => ({
    d: pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(''),
    points: pts,
  }));

  return { dots, stars, constellations: mappedConstellations };
}

export function generateSky48(): Sky48Data {
  const rand = createRng(48);
  const pts: [number, number][] = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 12; col++) {
      pts.push([
        30 + col * 74 + (rand() - 0.5) * 22,
        26 + row * 46 + (rand() - 0.5) * 14 + Math.sin(col * 0.7 + row) * 7,
      ]);
    }
  }

  const rows: string[] = [];
  for (let row = 0; row < 4; row++) {
    const line = pts
      .slice(row * 12, row * 12 + 12)
      .map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
      .join('');
    rows.push(line);
  }

  const stars: Sky48Star[] = pts.map((p, i) => {
    const k = 3.2 + rand() * 2.6;
    return {
      transform: `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${k.toFixed(2)})`,
      fill: i % 7 === 3 ? '#CCF2FF' : '#ECECF4',
      opacity: (0.6 + rand() * 0.4).toFixed(2),
    };
  });

  return { rows, stars };
}

export function generateBarcodeBars(): readonly BarcodeBar[] {
  const rand = createRng(42);
  const bars: BarcodeBar[] = [];
  let x = 6;
  while (x < 86) {
    const width = [1, 1, 2, 3][Math.floor(rand() * 4)];
    bars.push({ x, width });
    x += width + [1, 2, 2, 3][Math.floor(rand() * 4)];
  }
  return bars;
}

export function computeLinearTrend(values: readonly number[]): LinearTrend {
  const n = values.length;
  if (n < 2) {
    return { slope: 0, intercept: values[0] ?? 0 };
  }
  let sx = 0;
  let sy = 0;
  let sxy = 0;
  let sxx = 0;
  values.forEach((v, i) => {
    sx += i;
    sy += v;
    sxy += i * v;
    sxx += i * i;
  });
  const denom = n * sxx - sx * sx;
  const slope = denom === 0 ? 0 : (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  return { slope, intercept };
}

export function resolveWrapKeyIndex(key: string, current: number, length: number): number | null {
  if (length <= 0) return null;
  if (key === 'ArrowRight') return (current + 1) % length;
  if (key === 'ArrowLeft') return (current - 1 + length) % length;
  if (key === 'Home') return 0;
  if (key === 'End') return length - 1;
  return null;
}
