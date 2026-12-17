import type { RefObject } from 'react';
import { CARDINAL_STARS, LEAF_PATH, MINOR_STARS, STEM_PATHS, SWEEP_PATH, THORN_PATH } from '../data/sealPaths';

interface EclipseSealProps {
  readonly id?: string;
  readonly svgRef?: RefObject<SVGSVGElement | null>;
}

export function EclipseSeal({ id, svgRef }: EclipseSealProps) {
  return (
    <svg ref={svgRef} className="seal" id={id} viewBox="-200 -200 400 400" focusable="false">
      <circle className="halo" r="150" fill="url(#g-halo)" />
      <g className="astro" fill="none" stroke="#9AA3BC">
        <circle className="draw" r="194" strokeOpacity=".38" strokeWidth=".8" pathLength={1} transform="rotate(-90)" />
        <circle className="draw" r="156" strokeOpacity=".2" strokeWidth=".6" pathLength={1} transform="rotate(90)" />
        <circle className="draw" r="124" strokeOpacity=".16" strokeWidth=".6" pathLength={1} />
        <g className="orbit">
          <circle r="168" strokeOpacity=".34" strokeWidth=".9" strokeDasharray="2 7" />
          <ellipse rx="186" ry="62" transform="rotate(-28)" strokeOpacity=".14" strokeWidth=".7" strokeDasharray="1 6" />
          <ellipse rx="186" ry="62" transform="rotate(28)" strokeOpacity=".14" strokeWidth=".7" strokeDasharray="1 6" />
          <path d="M-200 0H-176M176 0H200M0 -200V-176M0 176V200" strokeOpacity=".3" strokeWidth=".7" />
        </g>
      </g>
      <g className="wreath">
        <g fill="none" stroke="url(#g-thorn)" strokeWidth="1.5" strokeLinejoin="round">
          {STEM_PATHS.map((stem, idx) => (
            <path key={idx} d={stem.d} strokeOpacity={stem.opacity} />
          ))}
        </g>
        <path d={SWEEP_PATH} fill="url(#g-thorn)" fillOpacity=".92" />
        <path d={LEAF_PATH} fill="url(#g-thorn-shade)" fillOpacity=".9" />
        <path d={THORN_PATH} fill="url(#g-thorn)" />
      </g>
      <circle className="glow" r="86" fill="none" stroke="#C9223B" strokeWidth="6" strokeOpacity=".7" filter="url(#f-glow)" />
      <g className="disc">
        <circle r="80" fill="url(#g-disc)" />
        <circle className="crescent" r="80" fill="url(#g-crescent)" mask="url(#m-crescent)" />
        <circle r="81" fill="none" stroke="#F05A6E" strokeOpacity=".85" strokeWidth="1.6" />
      </g>
      <g className="stars" fill="#ECECF4">
        {CARDINAL_STARS.map((star, idx) => (
          <g key={idx} transform={star.transform}>
            <use className={star.cls} href="#star4" />
          </g>
        ))}
        <g fill="#CEC9E4">
          {MINOR_STARS.map((transform, idx) => (
            <g key={idx} transform={transform}>
              <use className="st m" href="#star4" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
