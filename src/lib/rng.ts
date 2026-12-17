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

/** Deterministic Mulberry32 PRNG. */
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
