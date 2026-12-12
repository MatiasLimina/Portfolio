export function HeroAstrolabe() {
  return (
    <svg className="astrolabe" viewBox="-200 -200 400 400" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="burnish" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2e8f0" />
          <stop offset=".3" stopColor="#94a3b8" />
          <stop offset=".55" stopColor="#cbd5e1" />
          <stop offset=".8" stopColor="#64748b" />
          <stop offset="1" stopColor="#a8b4c6" />
        </linearGradient>
        <linearGradient id="burnishFill" x1=".1" y1="0" x2=".6" y2="1">
          <stop offset="0" stopColor="#e2e8f0" stopOpacity=".92" />
          <stop offset=".45" stopColor="#94a3b8" stopOpacity=".7" />
          <stop offset=".75" stopColor="#cbd5e1" stopOpacity=".55" />
          <stop offset="1" stopColor="#475569" stopOpacity=".2" />
        </linearGradient>
        <clipPath id="tympan">
          <circle r="150" />
        </clipPath>
        <filter id="astroSoft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <circle r="160" fill="none" stroke="#c81e3a" strokeOpacity=".1" strokeWidth="8" filter="url(#astroSoft)" />
      <circle r="190" fill="none" stroke="url(#burnish)" strokeOpacity=".75" strokeWidth="1.3" />
      <circle r="184" fill="none" stroke="url(#burnish)" strokeOpacity=".4" strokeWidth=".6" />
      <g stroke="url(#burnish)" strokeOpacity=".5" strokeWidth=".8">
        <path d="M0 -166L0 -184" />
        <path d="M15.2 -173.3L16 -183.3" />
        <path d="M30.2 -171.4L32 -181.2" />
        <path d="M45 -168.1L47.6 -177.7" />
        <path d="M59.5 -163.5L62.9 -172.9" />
        <path d="M73.5 -157.7L77.8 -166.8" />
        <path d="M83 -143.8L92 -159.3" />
        <path d="M99.8 -142.5L105.5 -150.7" />
        <path d="M111.8 -133.3L118.3 -141" />
        <path d="M123 -123L130.1 -130.1" />
        <path d="M133.3 -111.8L141 -118.3" />
        <path d="M142.5 -99.8L150.7 -105.5" />
        <path d="M143.8 -83L159.3 -92" />
        <path d="M157.7 -73.5L166.8 -77.8" />
        <path d="M163.5 -59.5L172.9 -62.9" />
        <path d="M168.1 -45L177.7 -47.6" />
        <path d="M171.4 -30.2L181.2 -32" />
        <path d="M173.3 -15.2L183.3 -16" />
        <path d="M166 0L184 0" />
        <path d="M173.3 15.2L183.3 16" />
        <path d="M171.4 30.2L181.2 32" />
        <path d="M168.1 45L177.7 47.6" />
        <path d="M163.5 59.5L172.9 62.9" />
        <path d="M157.7 73.5L166.8 77.8" />
        <path d="M143.8 83L159.3 92" />
        <path d="M142.5 99.8L150.7 105.5" />
        <path d="M133.3 111.8L141 118.3" />
        <path d="M123 123L130.1 130.1" />
        <path d="M111.8 133.3L118.3 141" />
        <path d="M99.8 142.5L105.5 150.7" />
        <path d="M83 143.8L92 159.3" />
        <path d="M73.5 157.7L77.8 166.8" />
        <path d="M59.5 163.5L62.9 172.9" />
        <path d="M45 168.1L47.6 177.7" />
        <path d="M30.2 171.4L32 181.2" />
        <path d="M15.2 173.3L16 183.3" />
        <path d="M0 166L0 184" />
        <path d="M-15.2 173.3L-16 183.3" />
        <path d="M-30.2 171.4L-32 181.2" />
        <path d="M-45 168.1L-47.6 177.7" />
        <path d="M-59.5 163.5L-62.9 172.9" />
        <path d="M-73.5 157.7L-77.8 166.8" />
        <path d="M-83 143.8L-92 159.3" />
        <path d="M-99.8 142.5L-105.5 150.7" />
        <path d="M-111.8 133.3L-118.3 141" />
        <path d="M-123 123L-130.1 130.1" />
        <path d="M-133.3 111.8L-141 118.3" />
        <path d="M-142.5 99.8L-150.7 105.5" />
        <path d="M-143.8 83L-159.3 92" />
        <path d="M-157.7 73.5L-166.8 77.8" />
        <path d="M-163.5 59.5L-172.9 62.9" />
        <path d="M-168.1 45L-177.7 47.6" />
        <path d="M-171.4 30.2L-181.2 32" />
        <path d="M-173.3 15.2L-183.3 16" />
        <path d="M-166 0L-184 0" />
        <path d="M-173.3 -15.2L-183.3 -16" />
        <path d="M-171.4 -30.2L-181.2 -32" />
        <path d="M-168.1 -45L-177.7 -47.6" />
        <path d="M-163.5 -59.5L-172.9 -62.9" />
        <path d="M-157.7 -73.5L-166.8 -77.8" />
        <path d="M-143.8 -83L-159.3 -92" />
        <path d="M-142.5 -99.8L-150.7 -105.5" />
        <path d="M-133.3 -111.8L-141 -118.3" />
        <path d="M-123 -123L-130.1 -130.1" />
        <path d="M-111.8 -133.3L-118.3 -141" />
        <path d="M-99.8 -142.5L-105.5 -150.7" />
        <path d="M-83 -143.8L-92 -159.3" />
        <path d="M-73.5 -157.7L-77.8 -166.8" />
        <path d="M-59.5 -163.5L-62.9 -172.9" />
        <path d="M-45 -168.1L-47.6 -177.7" />
        <path d="M-30.2 -171.4L-32 -181.2" />
        <path d="M-15.2 -173.3L-16 -183.3" />
      </g>
      <circle r="150" fill="rgba(11,16,32,.35)" stroke="url(#burnish)" strokeOpacity=".35" strokeWidth=".7" />
      <g clipPath="url(#tympan)" fill="none" stroke="#a9b4c8" strokeOpacity=".2" strokeWidth=".7">
        <circle cy="-26" r="124" />
        <circle cy="-48" r="96" />
        <circle cy="-64" r="66" />
        <circle cy="-76" r="36" />
        <path d="M-150 34Q0 -8 150 34" />
        <path d="M0 -150V150" strokeDasharray="1 5" />
      </g>
      <circle cx="-14" cy="-38" r="104" fill="none" stroke="url(#burnish)" strokeOpacity=".55" strokeWidth="1.6" />
      <path d="M97.8 82.6A128 128 0 1 1 3.1 -128A116 116 0 1 0 97.8 82.6Z" fill="url(#burnishFill)" opacity=".9" />
      <path d="M97.8 82.6A128 128 0 1 1 3.1 -128A116 116 0 1 0 97.8 82.6Z" fill="none" stroke="#e2e8f0" strokeOpacity=".35" strokeWidth=".6" />
      <g fill="#cbd5e1" fillOpacity=".7">
        <circle cx="62" cy="-128" r="1.6" />
        <circle cx="84" cy="-40" r="1.2" />
        <circle cx="-60" cy="60" r="1.4" />
        <circle cx="20" cy="96" r="1.1" />
      </g>
      <g stroke="#cbd5e1" strokeOpacity=".38" strokeWidth=".8">
        <path d="M-182 70L182 -70" />
        <rect x="-176" y="58" width="10" height="5" transform="rotate(-21 -171 60)" fill="none" />
        <rect x="166" y="-74" width="10" height="5" transform="rotate(-21 171 -72)" fill="none" />
      </g>
      <circle r="4" fill="#0b1020" stroke="url(#burnish)" strokeWidth="1.2" />
      <circle cx="76" cy="-114" r="8" fill="#c81e3a" />
      <circle cx="76" cy="-114" r="16" fill="#e11d48" opacity=".12" />
    </svg>
  );
}
