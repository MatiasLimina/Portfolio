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
        <filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%">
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
      </defs>
    </svg>
  );
}
