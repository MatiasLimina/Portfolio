import { useMemo } from 'react';
import { METRICS } from '../data/metrics';
import { generateTestSky } from '../lib/rng';

interface TestSkyProps {
  readonly count?: number;
}

export function TestSky({ count = METRICS.appCalorias.testFiles }: TestSkyProps) {
  const sky = useMemo(() => generateTestSky(count, count), [count]);

  return (
    <svg className="test-sky" viewBox="0 0 880 196" aria-hidden="true" focusable="false">
      {sky.rows.map((d, idx) => (
        <path key={`r-${idx}`} d={d} fill="none" stroke="#9AA3BC" strokeOpacity=".22" strokeWidth=".8" />
      ))}
      {sky.stars.map((star, idx) => (
        <use
          key={`st-${idx}`}
          href="#star4"
          transform={star.transform}
          fill={star.fill}
          opacity={star.opacity}
        />
      ))}
    </svg>
  );
}
