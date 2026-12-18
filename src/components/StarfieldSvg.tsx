import { useMemo } from 'react';
import { generateSky, type SkyDot } from '../lib/rng';

interface StarfieldSvgProps {
  readonly id?: string;
  readonly className: string;
  readonly preserveAspectRatio: string;
  readonly seed: number;
  readonly count: number;
  readonly constellations: readonly (readonly (readonly [number, number])[])[];
  readonly lineClass?: string;
}

interface BatchedDotPath {
  readonly key: string;
  readonly fill: string;
  readonly opacity: string;
  readonly d: string;
}

/**
 * Batches starfield dots into a small set of SVG <path> elements grouped by fill + quantized opacity.
 * Preserves the exact visual star positions and radii while eliminating ~140-220 individual <circle> DOM nodes.
 */
function batchDotsToPaths(dots: readonly SkyDot[]): readonly BatchedDotPath[] {
  const buckets = new Map<string, { fill: string; opacity: string; parts: string[] }>();

  for (const dot of dots) {
    // Quantize opacity to 0.15 steps (4 visual brightness bands) for dramatic DOM node reduction
    const qOpacity = (Math.round(Number(dot.opacity) / 0.15) * 0.15).toFixed(2);
    const key = `${dot.fill}|${qOpacity}`;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { fill: dot.fill, opacity: qOpacity, parts: [] };
      buckets.set(key, bucket);
    }
    const r = Number(dot.r);
    const d2 = (r * 2).toFixed(2);
    const rStr = r.toFixed(2);
    bucket.parts.push(
      `M${(Number(dot.cx) - r).toFixed(1)} ${dot.cy}a${rStr} ${rStr} 0 1 0 ${d2} 0a${rStr} ${rStr} 0 1 0 -${d2} 0`,
    );
  }

  return Array.from(buckets.entries(), ([key, b]) => ({
    key,
    fill: b.fill,
    opacity: b.opacity,
    d: b.parts.join(''),
  }));
}

export function StarfieldSvg({
  id,
  className,
  preserveAspectRatio,
  seed,
  count,
  constellations,
  lineClass,
}: StarfieldSvgProps) {
  const { dotPaths, stars, constellationLines, constellationPointsPath } = useMemo(() => {
    const sky = generateSky(seed, count, constellations);
    const pointParts: string[] = [];
    for (const c of sky.constellations) {
      for (const pt of c.points) {
        pointParts.push(`M${(pt[0] - 1.6).toFixed(1)} ${pt[1]}a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0`);
      }
    }
    return {
      dotPaths: batchDotsToPaths(sky.dots),
      stars: sky.stars,
      constellationLines: sky.constellations,
      constellationPointsPath: pointParts.join(''),
    };
  }, [seed, count, constellations]);

  return (
    <svg
      className={className}
      id={id}
      viewBox="0 0 1200 800"
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {dotPaths.map((batch) => (
          <path key={batch.key} d={batch.d} fill={batch.fill} opacity={batch.opacity} />
        ))}
        {stars.map((star, idx) => (
          <use key={`s-${idx}`} href="#star4" transform={star.transform} fill="#ECECF4" opacity={star.opacity} />
        ))}
        {constellationLines.map((c, cIdx) => (
          <path
            key={`c-${cIdx}`}
            d={c.d}
            fill="none"
            stroke="#9AA3BC"
            strokeOpacity="0.32"
            strokeWidth="0.8"
            pathLength={1}
            className={lineClass}
          />
        ))}
        {constellationPointsPath ? (
          <path d={constellationPointsPath} fill="#ECECF4" opacity="0.8" />
        ) : null}
      </g>
    </svg>
  );
}
