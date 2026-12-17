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

export interface TestSkyStar {
  readonly transform: string;
  readonly fill: string;
  readonly opacity: string;
}

export interface TestSkyData {
  readonly rows: readonly string[];
  readonly stars: readonly TestSkyStar[];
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

export function generateTestSky(count: number, seed = count): TestSkyData {
  if (count <= 0) {
    return { rows: [], stars: [] };
  }

  const rand = createRng(seed);
  const rowCount = Math.min(4, count);
  const basePerRow = Math.floor(count / rowCount);
  const remainder = count % rowCount;
  const xMin = 30;
  const xSpan = 820;

  const rows: string[] = [];
  const points: [number, number][] = [];

  for (let row = 0; row < rowCount; row++) {
    const cols = basePerRow + (row < remainder ? 1 : 0);
    const stepX = cols > 1 ? xSpan / (cols - 1) : 0;
    const jitterX = Math.min(20, stepX * 0.3);
    const rowPts: [number, number][] = [];

    for (let col = 0; col < cols; col++) {
      const baseX = cols === 1 ? xMin + xSpan / 2 : xMin + col * stepX;
      const x = baseX + (rand() - 0.5) * jitterX;
      const y = 26 + row * 46 + (rand() - 0.5) * 14 + Math.sin(col * 0.7 + row) * 7;
      rowPts.push([x, y]);
      points.push([x, y]);
    }

    if (rowPts.length > 1) {
      rows.push(rowPts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(''));
    }
  }

  const stars: TestSkyStar[] = points.map((p, i) => {
    const k = 3.2 + rand() * 2.6;
    return {
      transform: `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) scale(${k.toFixed(2)})`,
      fill: i % 7 === 3 ? '#CCF2FF' : '#ECECF4',
      opacity: (0.6 + rand() * 0.4).toFixed(2),
    };
  });

  return { rows, stars };
}
