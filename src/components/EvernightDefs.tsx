export function EvernightDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="g-disc" cx="38%" cy="40%" r="72%">
          <stop offset="0" stopColor="#1B2038" />
          <stop offset="1" stopColor="#04050A" />
        </radialGradient>
        <radialGradient id="g-crescent" cx="78%" cy="42%" r="72%">
          <stop offset="0" stopColor="#FF8A98" />
          <stop offset=".42" stopColor="#E8344F" />
          <stop offset="1" stopColor="#7A1022" />
        </radialGradient>
        <linearGradient id="g-thorn" gradientUnits="userSpaceOnUse" x1="-150" y1="-150" x2="150" y2="150">
          <stop offset="0" stopColor="#F6F4FC" />
          <stop offset=".45" stopColor="#CEC9E4" />
          <stop offset="1" stopColor="#7E78A6" />
        </linearGradient>
        <linearGradient id="g-thorn-shade" gradientUnits="userSpaceOnUse" x1="150" y1="-150" x2="-150" y2="150">
          <stop offset="0" stopColor="#DCD8EE" />
          <stop offset="1" stopColor="#6E6994" />
        </linearGradient>
        <radialGradient id="g-halo" r="50%">
          <stop offset=".56" stopColor="#F05A6E" stopOpacity="0" />
          <stop offset=".66" stopColor="#F05A6E" stopOpacity=".34" />
          <stop offset=".76" stopColor="#C9223B" stopOpacity=".12" />
          <stop offset="1" stopColor="#C9223B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-ring-glow" r="50%">
          <stop offset=".74" stopColor="#C9223B" stopOpacity="0" />
          <stop offset=".85" stopColor="#C9223B" stopOpacity=".58" />
          <stop offset=".91" stopColor="#C9223B" stopOpacity=".3" />
          <stop offset="1" stopColor="#C9223B" stopOpacity="0" />
        </radialGradient>
        <filter id="f-glow" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <linearGradient id="g-trend" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7AD8F7" stopOpacity=".28" />
          <stop offset="1" stopColor="#7AD8F7" stopOpacity="0" />
        </linearGradient>
        <mask id="m-crescent" maskUnits="userSpaceOnUse" x="-100" y="-100" width="200" height="200">
          <rect x="-100" y="-100" width="200" height="200" fill="#fff" />
          <circle cx="-30" cy="-8" r="78" fill="#000" />
        </mask>
        <mask id="m-ph1" maskUnits="userSpaceOnUse" x="0" y="0" width="26" height="26">
          <rect width="26" height="26" fill="#fff" />
          <circle cx="8" cy="13" r="9" fill="#000" />
        </mask>
        <mask id="m-ph2" maskUnits="userSpaceOnUse" x="0" y="0" width="26" height="26">
          <rect width="26" height="26" fill="#fff" />
          <circle cx="3.5" cy="13" r="9" fill="#000" />
        </mask>
        <mask id="m-ph3" maskUnits="userSpaceOnUse" x="0" y="0" width="26" height="26">
          <rect width="26" height="26" fill="#fff" />
          <circle cx="-1" cy="13" r="9" fill="#000" />
        </mask>
        <path id="star4" d="M0 -1Q.13 -.13 1 0Q.13 .13 0 1Q-.13 .13 -1 0Q-.13 -.13 0 -1Z" />
        <marker id="mk" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L8 4L0 8Z" fill="#9AA3BC" />
        </marker>
        <marker id="mk-x" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L8 4L0 8Z" fill="#F05A6E" />
        </marker>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
          </g>
        </symbol>
        <symbol id="i-plus" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 8.2v7.6M8.2 12h7.6" />
          </g>
        </symbol>
        <symbol id="i-list" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M5 7h14M5 12h14M5 17h14" />
          </g>
        </symbol>
        <symbol id="i-bars" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M5 19h14M8 16v-5M12 16V7M16 16v-3" />
          </g>
        </symbol>
        <symbol id="i-search" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4 4" />
          </g>
        </symbol>
        <symbol id="i-cam" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round">
            <path d="M4 8.5h3.2L8.8 6h6.4l1.6 2.5H20V18H4z" />
            <circle cx="12" cy="12.8" r="3" />
          </g>
        </symbol>
        <symbol id="i-mic" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
            <rect x="9" y="3.5" width="6" height="11" rx="3" />
            <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" />
          </g>
        </symbol>
        <symbol id="i-barcode" viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M4 6v12M7 6v12M10.5 6v12M13 6v12M16.5 6v12M20 6v12" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
