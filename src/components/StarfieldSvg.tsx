import { useMemo } from 'react';
import { generateSky } from '../lib/rng';

interface StarfieldSvgProps {
  readonly id?: string;
  readonly className: string;
  readonly preserveAspectRatio: string;
  readonly seed: number;
  readonly count: number;
  readonly constellations: readonly (readonly (readonly [number, number])[])[];
  readonly lineClass?: string;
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
  const sky = useMemo(() => generateSky(seed, count, constellations), [seed, count, constellations]);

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
        {sky.dots.map((dot, idx) => (
          <circle key={`d-${idx}`} cx={dot.cx} cy={dot.cy} r={dot.r} fill={dot.fill} opacity={dot.opacity} />
        ))}
        {sky.stars.map((star, idx) => (
          <use key={`s-${idx}`} href="#star4" transform={star.transform} fill="#ECECF4" opacity={star.opacity} />
        ))}
        {sky.constellations.map((c, cIdx) => (
          <g key={`c-${cIdx}`}>
            <path
              d={c.d}
              fill="none"
              stroke="#9AA3BC"
              strokeOpacity="0.32"
              strokeWidth="0.8"
              pathLength={1}
              className={lineClass}
            />
            {c.points.map((pt, pIdx) => (
              <circle key={`p-${pIdx}`} cx={pt[0]} cy={pt[1]} r={1.6} fill="#ECECF4" opacity="0.8" />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
