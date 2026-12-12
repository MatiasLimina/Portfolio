export function SvgSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sealBurnish" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2e8f0" />
          <stop offset=".35" stopColor="#94a3b8" />
          <stop offset=".6" stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#64748b" />
        </linearGradient>

        <symbol id="seal" viewBox="-50 -50 100 100">
          <circle r="47" fill="none" stroke="url(#sealBurnish)" strokeWidth="1.6" />
          <g stroke="url(#sealBurnish)" strokeOpacity=".7" strokeWidth="1">
            <path d="M0 -38L0 -45" />
            <path d="M10.6 -39.6L11.6 -43.5" />
            <path d="M20.5 -35.5L22.5 -39" />
            <path d="M29 -29L31.8 -31.8" />
            <path d="M35.5 -20.5L39 -22.5" />
            <path d="M39.6 -10.6L43.5 -11.6" />
            <path d="M38 0L45 0" />
            <path d="M39.6 10.6L43.5 11.6" />
            <path d="M35.5 20.5L39 22.5" />
            <path d="M29 29L31.8 31.8" />
            <path d="M20.5 35.5L22.5 39" />
            <path d="M10.6 39.6L11.6 43.5" />
            <path d="M0 38L0 45" />
            <path d="M-10.6 39.6L-11.6 43.5" />
            <path d="M-20.5 35.5L-22.5 39" />
            <path d="M-29 29L-31.8 31.8" />
            <path d="M-35.5 20.5L-39 22.5" />
            <path d="M-39.6 10.6L-43.5 11.6" />
            <path d="M-38 0L-45 0" />
            <path d="M-39.6 -10.6L-43.5 -11.6" />
            <path d="M-35.5 -20.5L-39 -22.5" />
            <path d="M-29 -29L-31.8 -31.8" />
            <path d="M-20.5 -35.5L-22.5 -39" />
            <path d="M-10.6 -39.6L-11.6 -43.5" />
          </g>
          <circle r="34" fill="#0b1020" stroke="url(#sealBurnish)" strokeOpacity=".7" strokeWidth=".9" />
          <path d="M-8.4 -15.9A18 18 0 1 1 -8.4 15.9A16 16 0 1 0 -8.4 -15.9Z" fill="#c81e3a" opacity=".82" />
          <path d="M-30 -14A33 33 0 0 1 -6 -33" fill="none" stroke="#f1f5f9" strokeOpacity=".45" strokeWidth="1.2" strokeLinecap="round" />
        </symbol>

        <symbol id="star4" viewBox="-10 -10 20 20">
          <path d="M0-10C.9-2.2 2.2-.9 10 0 2.2.9.9 2.2 0 10-.9 2.2-2.2.9-10 0-2.2-.9-.9-2.2 0-10Z" />
        </symbol>

        <radialGradient id="nvPetal" cx=".5" cy="1" r="1.05" fx=".5" fy=".98">
          <stop offset="0" stopColor="#f8fdff" stopOpacity=".96" />
          <stop offset=".42" stopColor="#e0f2fe" stopOpacity=".78" />
          <stop offset=".74" stopColor="#bae6fd" stopOpacity=".42" />
          <stop offset="1" stopColor="#7dd3fc" stopOpacity=".05" />
        </radialGradient>
        <radialGradient id="nvBell" cx=".5" cy=".95" r=".95">
          <stop offset="0" stopColor="#f8fdff" stopOpacity=".95" />
          <stop offset=".5" stopColor="#bae6fd" stopOpacity=".6" />
          <stop offset="1" stopColor="#7dd3fc" stopOpacity=".1" />
        </radialGradient>
        <radialGradient id="nvOrb">
          <stop offset="0" stopColor="#f0f9ff" stopOpacity=".95" />
          <stop offset=".35" stopColor="#bae6fd" stopOpacity=".5" />
          <stop offset="1" stopColor="#bae6fd" stopOpacity="0" />
        </radialGradient>

        <filter id="nvFog" x="-30%" y="-150%" width="160%" height="400%">
          <feGaussianBlur stdDeviation="32" />
        </filter>
        <filter id="nvMid" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="nvBloom" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" />
        </filter>

        {/* Especies botánicas Night Vanilla */}
        <g id="nvA1" transform="matrix(1 0 0.22 .6 0 0)">
          <path transform="rotate(-11)" d="M0 0C9.1 -8.7 7.5 -28.9 -1.7 -43.7C-10.7 -30.6 -8.2 -7.9 0 0Z" />
          <path transform="rotate(292.4)" d="M0 0C10.7 -6.4 11.9 -21.1 -0.2 -31.9C-10.4 -22.4 -9.6 -5.7 0 0Z" />
          <path transform="rotate(77)" d="M0 0C9.3 -7.7 13.1 -25.4 1.5 -38.4C-7 -26.9 -8.3 -6.9 0 0Z" />
          <path transform="rotate(223)" d="M0 0C9.5 -6.9 12.8 -22.8 1.2 -34.5C-7.5 -24.1 -8.5 -6.2 0 0Z" />
          <path transform="rotate(149.6)" d="M0 0C10.7 -7.7 13.5 -25.5 0.8 -38.6C-9.2 -27 -9.6 -6.9 0 0Z" />
        </g>
        <g id="nvA1v" transform="matrix(1 0 0.22 .6 0 0)" fill="none" stroke="#f0f9ff" strokeOpacity=".5" strokeWidth=".7">
          <path transform="rotate(-11)" d="M0 -2Q-1.3 -21.9 -1.5 -37.6" />
          <path transform="rotate(292.4)" d="M0 -2Q-0.1 -16 -0.2 -27.5" />
          <path transform="rotate(77)" d="M0 -2Q1.1 -19.2 1.3 -33.1" />
          <path transform="rotate(223)" d="M0 -2Q0.9 -17.2 1.1 -29.7" />
          <path transform="rotate(149.6)" d="M0 -2Q0.6 -19.3 0.7 -33.2" />
        </g>
        <g id="nvA1c" transform="matrix(1 0 0.22 .6 0 0)">
          <circle r="6.5" fill="#e0f2fe" opacity=".55" />
          <circle r="3.4" fill="#f8fdff" />
          <path d="M0 0Q-0.4 -6.4 2.7 -12.8" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="2.7" cy="-12.8" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q5.5 -3.4 11.8 -6.7" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="11.8" cy="-6.7" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q5.6 3.3 9.9 6.7" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="9.9" cy="6.7" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-1.5 5.3 -2.2 10.6" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="-2.2" cy="10.6" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-5.4 1.9 -10 3.7" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="-10" cy="3.7" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-4.9 -2.3 -10.2 -4.6" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="-10.2" cy="-4.6" r="1.1" fill="#f8fdff" />
        </g>

        <g id="nvA2" transform="matrix(1 0 -0.18 .6 0 0)">
          <path transform="rotate(9.6)" d="M0 0C10.9 -7.8 16.2 -25.6 2.3 -38.8C-7.7 -27.1 -9.7 -7 0 0Z" />
          <path transform="rotate(50.3)" d="M0 0C10.2 -7 11.7 -23 0.1 -34.9C-9.6 -24.4 -9.1 -6.3 0 0Z" />
          <path transform="rotate(297)" d="M0 0C9.3 -7.4 10.9 -24.4 0.2 -37C-8.6 -25.9 -8.3 -6.7 0 0Z" />
          <path transform="rotate(118.3)" d="M0 0C11.6 -6.8 8.7 -22.3 -2.7 -33.8C-14.1 -23.7 -10.4 -6.1 0 0Z" />
          <path transform="rotate(240.3)" d="M0 0C9.6 -6.7 8.7 -22.1 -1.3 -33.5C-10.6 -23.4 -8.6 -6 0 0Z" />
          <path transform="rotate(177)" d="M0 0C10.6 -7.2 16.3 -23.7 2.5 -35.9C-7.1 -25.1 -9.5 -6.5 0 0Z" />
        </g>
        <g id="nvA2v" transform="matrix(1 0 -0.18 .6 0 0)" fill="none" stroke="#f0f9ff" strokeOpacity=".5" strokeWidth=".7">
          <path transform="rotate(9.6)" d="M0 -2Q1.7 -19.4 1.9 -33.4" />
          <path transform="rotate(50.3)" d="M0 -2Q0 -17.5 0 -30" />
          <path transform="rotate(297)" d="M0 -2Q0.1 -18.5 0.2 -31.8" />
          <path transform="rotate(118.3)" d="M0 -2Q-2 -16.9 -2.3 -29.1" />
          <path transform="rotate(240.3)" d="M0 -2Q-1 -16.7 -1.1 -28.8" />
          <path transform="rotate(177)" d="M0 -2Q1.9 -17.9 2.2 -30.9" />
        </g>
        <g id="nvA2c" transform="matrix(1 0 -0.18 .6 0 0)">
          <circle r="6.5" fill="#e0f2fe" opacity=".55" />
          <circle r="3.4" fill="#f8fdff" />
          <path d="M0 0Q1.9 -5.1 0.6 -10.2" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="0.6" cy="-10.2" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q5.1 -3.4 11.4 -6.9" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="11.4" cy="-6.9" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q3.9 3.2 9.6 6.4" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="9.6" cy="6.4" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-0.9 6.8 -1.3 13.6" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="-1.3" cy="13.6" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-3.4 2.1 -9.4 4.2" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="-9.4" cy="4.2" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-4.3 -2.3 -9.6 -4.6" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="-9.6" cy="-4.6" r="1.1" fill="#f8fdff" />
        </g>

        <g id="nvA3" transform="matrix(1 0 -0.05 .6 0 0)">
          <path transform="rotate(6.5)" d="M0 0C8.4 -8.6 12.8 -28.5 1.9 -43.1C-5.7 -30.2 -7.5 -7.8 0 0Z" />
          <path transform="rotate(62.7)" d="M0 0C8.6 -7.3 5.5 -24.2 -2.5 -36.7C-11.1 -25.7 -7.7 -6.6 0 0Z" />
          <path transform="rotate(296.5)" d="M0 0C11.5 -8.7 17.2 -28.6 2.4 -43.3C-8.1 -30.3 -10.3 -7.8 0 0Z" />
          <path transform="rotate(215.1)" d="M0 0C8.5 -7.9 13.9 -25.9 2.5 -39.3C-5.1 -27.5 -7.6 -7.1 0 0Z" />
          <path transform="rotate(154.9)" d="M0 0C10.5 -6.8 8.4 -22.6 -2.1 -34.2C-12.4 -23.9 -9.4 -6.2 0 0Z" />
        </g>
        <g id="nvA3v" transform="matrix(1 0 -0.05 .6 0 0)" fill="none" stroke="#f0f9ff" strokeOpacity=".5" strokeWidth=".7">
          <path transform="rotate(6.5)" d="M0 -2Q1.4 -21.6 1.6 -37.1" />
          <path transform="rotate(62.7)" d="M0 -2Q-1.9 -18.4 -2.2 -31.6" />
          <path transform="rotate(296.5)" d="M0 -2Q1.8 -21.7 2.1 -37.2" />
          <path transform="rotate(215.1)" d="M0 -2Q1.9 -19.6 2.2 -33.8" />
          <path transform="rotate(154.9)" d="M0 -2Q-1.6 -17.1 -1.8 -29.4" />
        </g>
        <g id="nvA3c" transform="matrix(1 0 -0.05 .6 0 0)">
          <circle r="6.5" fill="#e0f2fe" opacity=".55" />
          <circle r="3.4" fill="#f8fdff" />
          <path d="M0 0Q-1.4 -5.1 1.3 -10.3" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="1.3" cy="-10.3" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q1 -2.8 7.5 -5.7" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="7.5" cy="-5.7" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q4.4 2.8 8.5 5.6" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="8.5" cy="5.6" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-1 6.2 0.1 12.4" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="0.1" cy="12.4" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-4.3 1.7 -9.6 3.4" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="-9.6" cy="3.4" r="1.1" fill="#f8fdff" />
          <path d="M0 0Q-2.9 -3.1 -7.2 -6.3" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".6" fill="none" />
          <circle cx="-7.2" cy="-6.3" r="1.1" fill="#f8fdff" />
        </g>

        <g id="nvB1">
          <path d="M-5 16C-6 6 -8 -4 -11 -12L11 -12C8 -4 6 6 5 16Z" />
          <path transform="translate(0 -11) rotate(-40)" d="M0 0C7.6 -6.1 0 -20.2 -9.5 -30.7C-13.3 -21.5 -6.8 -5.5 0 0Z" opacity=".7" />
          <path transform="translate(0 -11) rotate(35.1)" d="M0 0C8.1 -6.6 14.3 -21.8 5.6 -33C-4.1 -23.1 -7.2 -5.9 0 0Z" opacity=".7" />
          <path transform="translate(0 -11) rotate(-69.7)" d="M0 0C9.5 -7.7 1.9 -25.3 -9.8 -38.4C-15.2 -26.9 -8.5 -6.9 0 0Z" />
          <path transform="translate(0 -11) rotate(-3.8)" d="M0 0C10.5 -8 5.8 -26.5 -6.7 -40.1C-14.1 -28.1 -9.3 -7.2 0 0Z" />
          <path transform="translate(0 -11) rotate(54.5)" d="M0 0C9 -6.7 17.5 -22.1 8 -33.4C-3.5 -23.4 -8.1 -6 0 0Z" />
        </g>
        <g id="nvB1v" fill="none" stroke="#f0f9ff" strokeOpacity=".45" strokeWidth=".7">
          <path transform="translate(0 -11) rotate(-40)" d="M0 -2Q-3.9 -15 -8.1 -25.8" />
          <path transform="translate(0 -11) rotate(35.1)" d="M0 -2Q2.3 -15.5 4.8 -26.7" />
          <path transform="translate(0 -11) rotate(-69.7)" d="M0 -2Q-4 -19 -8.3 -32.7" />
          <path transform="translate(0 -11) rotate(-3.8)" d="M0 -2Q-2.7 -21 -5.7 -36.1" />
          <path transform="translate(0 -11) rotate(54.5)" d="M0 -2Q3.3 -18 6.8 -31" />
        </g>
        <g id="nvB1c">
          <ellipse cy="-11" rx="7" ry="3.2" fill="#f8fdff" opacity=".85" />
          <path d="M0 -11Q-1.7 -27.6 -8.7 -46.1" stroke="#f0f9ff" strokeOpacity=".65" strokeWidth=".6" fill="none" />
          <ellipse cx="-8.7" cy="-46.1" rx="2.2" ry="1" transform="rotate(-14 -8.7 -46.1)" fill="#f8fdff" />
          <path d="M0 -11Q0.5 -27.9 2.5 -46.5" stroke="#f0f9ff" strokeOpacity=".65" strokeWidth=".6" fill="none" />
          <ellipse cx="2.5" cy="-46.5" rx="2.2" ry="1" transform="rotate(4 2.5 -46.5)" fill="#f8fdff" />
          <path d="M0 -11Q2.4 -26.7 12.2 -44.6" stroke="#f0f9ff" strokeOpacity=".65" strokeWidth=".6" fill="none" />
          <ellipse cx="12.2" cy="-44.6" rx="2.2" ry="1" transform="rotate(20 12.2 -44.6)" fill="#f8fdff" />
        </g>

        <g id="nvB2">
          <path d="M-5 16C-6 6 -8 -4 -11 -12L11 -12C8 -4 6 6 5 16Z" />
          <path transform="translate(0 -11) rotate(34)" d="M0 0C7.6 -5.6 13.8 -18.6 5.6 -28.1C-3.6 -19.7 -6.8 -5.1 0 0Z" opacity=".7" />
          <path transform="translate(0 -11) rotate(-25)" d="M0 0C8.1 -6.4 3.7 -21.1 -6.1 -31.9C-11.5 -22.4 -7.2 -5.7 0 0Z" opacity=".7" />
          <path transform="translate(0 -11) rotate(70.7)" d="M0 0C9.5 -8.1 15.9 -26.6 5.7 -40.3C-5.4 -28.2 -8.5 -7.3 0 0Z" />
          <path transform="translate(0 -11) rotate(10.3)" d="M0 0C10.5 -9 20.9 -29.7 9.9 -45.1C-3.6 -31.5 -9.3 -8.1 0 0Z" />
          <path transform="translate(0 -11) rotate(-54.8)" d="M0 0C9 -6.9 3.6 -22.8 -7.3 -34.5C-13.2 -24.2 -8.1 -6.2 0 0Z" />
        </g>
        <g id="nvB2v" fill="none" stroke="#f0f9ff" strokeOpacity=".45" strokeWidth=".7">
          <path transform="translate(0 -11) rotate(34)" d="M0 -2Q2.3 -15 4.8 -25.8" />
          <path transform="translate(0 -11) rotate(-25)" d="M0 -2Q-2.5 -15.5 -5.2 -26.7" />
          <path transform="translate(0 -11) rotate(70.7)" d="M0 -2Q2.3 -19 4.8 -32.7" />
          <path transform="translate(0 -11) rotate(10.3)" d="M0 -2Q4 -21 8.4 -36.1" />
          <path transform="translate(0 -11) rotate(-54.8)" d="M0 -2Q-3 -18 -6.2 -31" />
        </g>
        <g id="nvB2c">
          <ellipse cy="-11" rx="7" ry="3.2" fill="#f8fdff" opacity=".85" />
          <path d="M0 -11Q1.7 -27.5 8.7 -45.8" stroke="#f0f9ff" strokeOpacity=".65" strokeWidth=".6" fill="none" />
          <ellipse cx="8.7" cy="-45.8" rx="2.2" ry="1" transform="rotate(14 8.7 -45.8)" fill="#f8fdff" />
          <path d="M0 -11Q-0.5 -28.8 -2.6 -48" stroke="#f0f9ff" strokeOpacity=".65" strokeWidth=".6" fill="none" />
          <ellipse cx="-2.6" cy="-48" rx="2.2" ry="1" transform="rotate(-4 -2.6 -48)" fill="#f8fdff" />
          <path d="M0 -11Q-2.3 -25.3 -11.4 -42.2" stroke="#f0f9ff" strokeOpacity=".65" strokeWidth=".6" fill="none" />
          <ellipse cx="-11.4" cy="-42.2" rx="2.2" ry="1" transform="rotate(-20 -11.4 -42.2)" fill="#f8fdff" />
        </g>

        <g id="nvC1">
          <path d="M0 -24C13 -21 19 -6 22 12C17 9 13 15 8 12C4 18 -3 18 -7 12C-12 16 -18 10 -21 13C-19 -6 -12 -21 0 -24Z" />
        </g>
        <g id="nvC1v" fill="none" stroke="#f0f9ff" strokeOpacity=".4" strokeWidth=".6">
          <path d="M0 -22Q4 -6 8 11" />
          <path d="M0 -22Q-5 -6 -7 11" />
          <path d="M0 -22Q13 -6 20 11" />
        </g>
        <g id="nvC1c">
          <ellipse cy="12" rx="15" ry="3.4" fill="#f8fdff" opacity=".55" />
          <path d="M1 10Q3 20 1 27" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".7" fill="none" />
          <circle cx="1" cy="27.5" r="1.5" fill="#f8fdff" />
          <path d="M0 -24Q-6 -34 -14 -38" stroke="#7dd3fc" strokeOpacity=".5" strokeWidth="1" fill="none" />
        </g>

        <g id="nvC2">
          <path d="M0 -24C-13 -21 -19 -6 -22 12C-17 9 -13 15 -8 12C-4 18 3 18 7 12C12 16 18 10 21 13C19 -6 12 -21 0 -24Z" />
        </g>
        <g id="nvC2v" fill="none" stroke="#f0f9ff" strokeOpacity=".4" strokeWidth=".6">
          <path d="M0 -22Q-4 -6 -8 11" />
          <path d="M0 -22Q5 -6 7 11" />
          <path d="M0 -22Q-13 -6 -20 11" />
        </g>
        <g id="nvC2c">
          <ellipse cy="12" rx="15" ry="3.4" fill="#f8fdff" opacity=".55" />
          <path d="M-1 10Q-3 20 -1 27" stroke="#f0f9ff" strokeOpacity=".7" strokeWidth=".7" fill="none" />
          <circle cx="-1" cy="27.5" r="1.5" fill="#f8fdff" />
          <path d="M0 -24Q6 -34 14 -38" stroke="#7dd3fc" strokeOpacity=".5" strokeWidth="1" fill="none" />
        </g>

        <g id="nvD1" transform="matrix(1 0 -.12 .58 0 0)">
          <path transform="rotate(-64.2)" d="M0 0C13.1 -5.2 17.4 -17.6 0.3 -26C-13.4 -18.6 -11.7 -4.7 0 0Z" />
          <path transform="rotate(-4.1)" d="M0 0C12.6 -5.2 13.7 -17.4 -0.7 -25.8C-15 -18.4 -11.3 -4.6 0 0Z" />
          <path transform="rotate(55.8)" d="M0 0C12.8 -5.1 16.1 -17.3 0 -25.7C-13.7 -18.3 -11.4 -4.6 0 0Z" />
          <path transform="rotate(236.8)" d="M0 0C13.1 -7.5 16.9 -25.2 0.1 -37.4C-13.8 -26.7 -11.7 -6.7 0 0Z" />
          <path transform="rotate(189.8)" d="M0 0C13.9 -8.6 19.1 -29 0.5 -43C-13.7 -30.7 -12.4 -7.7 0 0Z" />
          <path transform="rotate(130)" d="M0 0C12.8 -8.5 18.9 -28.6 0.8 -42.4C-11.9 -30.3 -11.5 -7.6 0 0Z" />
        </g>
        <g id="nvD1v" transform="matrix(1 0 -.12 .58 0 0)" fill="none" stroke="#f0f9ff" strokeOpacity=".45" strokeWidth=".7">
          <path transform="rotate(-64.2)" d="M0 -2Q0.4 -13 0.2 -22.4" />
          <path transform="rotate(-4.1)" d="M0 -2Q-1 -12.9 -0.6 -22.2" />
          <path transform="rotate(55.8)" d="M0 -2Q0 -12.8 0 -22.1" />
          <path transform="rotate(236.8)" d="M0 -2Q0.2 -18.7 0.1 -32.2" />
          <path transform="rotate(189.8)" d="M0 -2Q0.7 -21.5 0.4 -36.9" />
          <path transform="rotate(130)" d="M0 -2Q1.2 -21.2 0.7 -36.5" />
        </g>
        <g id="nvD1c" transform="matrix(1 0 -.12 .58 0 0)">
          <circle r="8" fill="#e0f2fe" opacity=".5" />
          <circle r="4" fill="#f8fdff" />
          <path d="M0 0L-11.4 -6.5" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="-11.4" cy="-6.5" r="1" fill="#f8fdff" />
          <path d="M0 0L-8.5 -9.9" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="-8.5" cy="-9.9" r="1" fill="#f8fdff" />
          <path d="M0 0L-4.7 -14.4" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="-4.7" cy="-14.4" r="1" fill="#f8fdff" />
          <path d="M0 0L0.2 -15" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="0.2" cy="-15" r="1" fill="#f8fdff" />
          <path d="M0 0L5.6 -13" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="5.6" cy="-13" r="1" fill="#f8fdff" />
          <path d="M0 0L8.3 -8.9" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="8.3" cy="-8.9" r="1" fill="#f8fdff" />
          <path d="M0 0L12.9 -8.2" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="12.9" cy="-8.2" r="1" fill="#f8fdff" />
        </g>

        <g id="nvD2" transform="matrix(1 0 -.12 .58 0 0)">
          <path transform="rotate(-64.8)" d="M0 0C12 -5.5 12.3 -18.6 -0.8 -27.6C-14.8 -19.7 -10.7 -5 0 0Z" />
          <path transform="rotate(-9.2)" d="M0 0C12.2 -5.5 13.2 -18.4 -0.7 -27.3C-14.6 -19.5 -10.9 -4.9 0 0Z" />
          <path transform="rotate(45.2)" d="M0 0C13 -5.6 13.9 -18.8 -0.8 -27.9C-15.7 -19.9 -11.6 -5 0 0Z" />
          <path transform="rotate(244.6)" d="M0 0C14 -8.5 15.3 -28.6 -0.7 -42.4C-16.6 -30.3 -12.5 -7.6 0 0Z" />
          <path transform="rotate(189.3)" d="M0 0C14.2 -7.2 15.4 -24.4 -0.7 -36.2C-16.9 -25.8 -12.7 -6.5 0 0Z" />
          <path transform="rotate(125.6)" d="M0 0C14.5 -8.2 15.4 -27.7 -0.9 -41.1C-17.6 -29.3 -13 -7.4 0 0Z" />
        </g>
        <g id="nvD2v" transform="matrix(1 0 -.12 .58 0 0)" fill="none" stroke="#f0f9ff" strokeOpacity=".45" strokeWidth=".7">
          <path transform="rotate(-64.8)" d="M0 -2Q-1.3 -13.8 -0.7 -23.7" />
          <path transform="rotate(-9.2)" d="M0 -2Q-1 -13.6 -0.6 -23.5" />
          <path transform="rotate(45.2)" d="M0 -2Q-1.1 -13.9 -0.6 -24" />
          <path transform="rotate(244.6)" d="M0 -2Q-1.1 -21.2 -0.6 -36.4" />
          <path transform="rotate(189.3)" d="M0 -2Q-1.1 -18.1 -0.6 -31.1" />
          <path transform="rotate(125.6)" d="M0 -2Q-1.3 -20.5 -0.8 -35.3" />
        </g>
        <g id="nvD2c" transform="matrix(1 0 -.12 .58 0 0)">
          <circle r="8" fill="#e0f2fe" opacity=".5" />
          <circle r="4" fill="#f8fdff" />
          <path d="M0 0L-15.1 -9.2" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="-15.1" cy="-9.2" r="1" fill="#f8fdff" />
          <path d="M0 0L-8.8 -9.3" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="-8.8" cy="-9.3" r="1" fill="#f8fdff" />
          <path d="M0 0L-6.4 -14.7" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="-6.4" cy="-14.7" r="1" fill="#f8fdff" />
          <path d="M0 0L-0.8 -14.7" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="-0.8" cy="-14.7" r="1" fill="#f8fdff" />
          <path d="M0 0L6.4 -13.1" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="6.4" cy="-13.1" r="1" fill="#f8fdff" />
          <path d="M0 0L11.2 -12.4" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="11.2" cy="-12.4" r="1" fill="#f8fdff" />
          <path d="M0 0L12.4 -7.5" stroke="#f0f9ff" strokeOpacity=".6" strokeWidth=".55" />
          <circle cx="12.4" cy="-7.5" r="1" fill="#f8fdff" />
        </g>

        {/* Íconos App Calorías */}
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
