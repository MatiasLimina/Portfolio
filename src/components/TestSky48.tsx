import { useMemo } from 'react';
import { generateSky48 } from '../lib/rng';

export function TestSky48() {
  const sky48 = useMemo(() => generateSky48(), []);

  return (
    <svg className="sky48" id="sky48" viewBox="0 0 880 196" aria-hidden="true" focusable="false">
      {sky48.rows.map((d, idx) => (
        <path key={`r-${idx}`} d={d} fill="none" stroke="#9AA3BC" strokeOpacity=".22" strokeWidth=".8" />
      ))}
      {sky48.stars.map((star, idx) => (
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
