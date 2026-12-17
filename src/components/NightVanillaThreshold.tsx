interface NightVanillaThresholdProps {
  readonly variant: 'hero' | 'contact';
}

export function NightVanillaThreshold({ variant }: NightVanillaThresholdProps) {
  if (variant === 'hero') {
    return (
      <div className="nv-threshold nv-threshold--hero" data-threshold="hero" aria-hidden="true">
        <svg
          className="nv-threshold-wide"
          viewBox="0 -60 1200 320"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
          focusable="false"
        >
          <g className="nv-far" filter="url(#nvFog)">
            <ellipse cx="600" cy="300" rx="700" ry="70" fill="var(--nv-fog-base)" opacity="0.95" />
            <ellipse cx="200" cy="270" rx="320" ry="80" fill="var(--nv-fog-deep)" opacity="0.75" />
            <ellipse cx="980" cy="250" rx="380" ry="110" fill="var(--nv-fog-deep)" opacity="0.85" />
            <ellipse cx="1000" cy="215" rx="170" ry="60" fill="var(--nv-glow)" opacity="0.2" />
            <ellipse cx="240" cy="236" rx="150" ry="40" fill="var(--nv-glow)" opacity="0.12" />
            <ellipse cx="620" cy="250" rx="120" ry="30" fill="var(--nv-glow)" opacity="0.08" />
          </g>
          <g className="nv-mid" filter="url(#nvMid)">
            <g fill="none" stroke="var(--nv-stem)" strokeOpacity=".2" strokeWidth="1.2">
              <path d="M71.8 270Q70 242 70 221" />
              <path d="M315.8 270Q294.7 248 300 231.9" />
              <path d="M427.2 270Q425.7 242 430 219.6" />
              <path d="M544.1 270Q546.9 251 560 237.3" />
              <path d="M697.2 270Q691.3 242 700 220.3" />
              <path d="M811.5 270Q826.8 230 820 197.7" />
              <path d="M913.9 270Q912.1 210 905 157" />
              <path d="M1183 270Q1191.7 210 1185 157.7" />
              <path d="M1024.8 270Q1019 223 1010 183" />
              <path d="M1135.2 270Q1132.5 242 1130 220.7" />
            </g>
            <g transform="translate(70 214) rotate(6) scale(0.5)" opacity="0.55">
              <use href="#nvD1" fill="url(#nvPetal)" />
              <use href="#nvD1c" />
            </g>
            <g transform="translate(300 226) rotate(-8) scale(0.42)" opacity="0.5">
              <use href="#nvA2" fill="url(#nvPetal)" />
              <use href="#nvA2c" />
            </g>
            <g transform="translate(430 214) rotate(10) scale(0.4)" opacity="0.45">
              <use href="#nvC1" fill="url(#nvBell)" />
              <use href="#nvC1c" />
            </g>
            <g transform="translate(560 232) rotate(0) scale(0.38)" opacity="0.4">
              <use href="#nvA3" fill="url(#nvPetal)" />
              <use href="#nvA3c" />
            </g>
            <g transform="translate(700 214) rotate(-6) scale(0.45)" opacity="0.45">
              <use href="#nvB2" fill="url(#nvPetal)" />
              <use href="#nvB2c" />
            </g>
            <g transform="translate(820 190) rotate(8) scale(0.55)" opacity="0.55">
              <use href="#nvD2" fill="url(#nvPetal)" />
              <use href="#nvD2c" />
            </g>
            <g transform="translate(905 150) rotate(-12) scale(0.5)" opacity="0.5">
              <use href="#nvA1" fill="url(#nvPetal)" />
              <use href="#nvA1c" />
            </g>
            <g transform="translate(1185 150) rotate(-4) scale(0.55)" opacity="0.55">
              <use href="#nvC2" fill="url(#nvBell)" />
              <use href="#nvC2c" />
            </g>
            <g transform="translate(1010 176) rotate(10) scale(0.5)" opacity="0.55">
              <use href="#nvB1" fill="url(#nvPetal)" />
              <use href="#nvB1c" />
            </g>
            <g transform="translate(1130 214) rotate(12) scale(0.48)" opacity="0.5">
              <use href="#nvA2" fill="url(#nvPetal)" />
              <use href="#nvA2c" />
            </g>
            <circle cx="40" cy="160" r="9" fill="url(#nvOrb)" opacity="0.35" />
            <circle cx="360" cy="190" r="7" fill="url(#nvOrb)" opacity="0.3" />
            <circle cx="520" cy="200" r="6" fill="url(#nvOrb)" opacity="0.3" />
            <circle cx="760" cy="170" r="10" fill="url(#nvOrb)" opacity="0.35" />
            <circle cx="930" cy="84" r="8" fill="url(#nvOrb)" opacity="0.35" />
            <circle cx="1160" cy="60" r="11" fill="url(#nvOrb)" opacity="0.3" />
            <circle cx="660" cy="214" r="5" fill="url(#nvOrb)" opacity="0.3" />
          </g>
          <g className="nv-near">
            <g fill="var(--nv-fog-deep)" fillOpacity=".55" stroke="var(--nv-glow)" strokeOpacity=".18" strokeWidth=".6">
              <path transform="translate(880 262) rotate(-18)" d="M0 0C4 -21 3 -52.5 0 -70C-3 -49 -5 -21 0 0Z" />
              <path transform="translate(1000 262) rotate(12)" d="M0 0C4 -27 3 -67.5 0 -90C-3 -63 -5 -27 0 0Z" />
              <path transform="translate(1120 262) rotate(-6)" d="M0 0C4 -18 3 -45 0 -60C-3 -42 -5 -18 0 0Z" />
              <path transform="translate(150 262) rotate(14)" d="M0 0C4 -13.8 3 -34.5 0 -46C-3 -32.2 -5 -13.8 0 0Z" />
              <path transform="translate(960 262) rotate(-34)" d="M0 0C4 -18 3 -45 0 -60C-3 -42 -5 -18 0 0Z" />
            </g>
            <g fill="none" stroke="var(--nv-stem)" strokeOpacity=".32" strokeWidth="1.1" strokeLinecap="round">
              <path d="M97.2 270Q110 238 120 214.7" />
              <path d="M254 270Q250.7 234 238 205.7" />
              <path d="M849.9 270Q872.9 219 868 179.5" />
              <path d="M966.5 270Q958.5 195 966 134.3" />
              <path d="M1046.9 270Q1061 183 1062 106.9" />
              <path d="M1084.9 270Q1090.1 226 1102 194" />
              <path d="M1166.2 270Q1178.6 194 1178 127.8" />
            </g>
            <g transform="translate(120 206) rotate(-10) scale(0.62)">
              <use href="#nvA1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvA1" fill="url(#nvPetal)" />
              <use href="#nvA1v" />
              <use href="#nvA1c" />
            </g>
            <g transform="translate(238 198) rotate(6) scale(0.55)">
              <use href="#nvC2" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvC2" fill="url(#nvBell)" />
              <use href="#nvC2v" />
              <use href="#nvC2c" />
            </g>
            <g transform="translate(868 168) rotate(-8) scale(0.82)">
              <use href="#nvB1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvB1" fill="url(#nvPetal)" />
              <use href="#nvB1v" />
              <use href="#nvB1c" />
            </g>
            <g transform="translate(966 120) rotate(6) scale(1.02)">
              <use href="#nvA3" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvA3" fill="url(#nvPetal)" />
              <use href="#nvA3v" />
              <use href="#nvA3c" />
            </g>
            <g transform="translate(1062 96) rotate(-4) scale(0.78)">
              <use href="#nvC1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvC1" fill="url(#nvBell)" />
              <use href="#nvC1v" />
              <use href="#nvC1c" />
            </g>
            <g transform="translate(1102 182) rotate(-6) scale(0.86)">
              <use href="#nvD1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvD1" fill="url(#nvPetal)" />
              <use href="#nvD1v" />
              <use href="#nvD1c" />
            </g>
            <g transform="translate(1178 118) rotate(14) scale(0.7)">
              <use href="#nvB2" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvB2" fill="url(#nvPetal)" />
              <use href="#nvB2v" />
              <use href="#nvB2c" />
            </g>
            <circle cx="180" cy="150" r="3.4" fill="url(#nvOrb)" opacity="0.6" />
            <circle cx="820" cy="120" r="4" fill="url(#nvOrb)" opacity="0.55" />
            <circle cx="1030" cy="60" r="3.2" fill="url(#nvOrb)" opacity="0.7" />
            <circle cx="1150" cy="190" r="4.6" fill="url(#nvOrb)" opacity="0.55" />
            <circle cx="1196" cy="40" r="2.6" fill="url(#nvOrb)" opacity="0.5" />
            <g fill="var(--nv-petal-light)">
              <circle cx="945.3" cy="81.1" r="1" opacity="0.5" />
              <circle cx="1024.3" cy="128.3" r="1.2" opacity="0.6" />
              <circle cx="1082.4" cy="152.7" r="1.4" opacity="0.8" />
              <circle cx="977.7" cy="93.1" r="1.5" opacity="0.8" />
              <circle cx="948.8" cy="31.9" r="0.9" opacity="0.7" />
              <circle cx="1075" cy="130.7" r="1.5" opacity="0.7" />
              <circle cx="894.5" cy="55.7" r="1.3" opacity="0.4" />
              <circle cx="1149.6" cy="140" r="1.2" opacity="0.7" />
              <circle cx="1012.9" cy="86.5" r="1.4" opacity="0.6" />
              <circle cx="1134.5" cy="60.6" r="1.2" opacity="0.5" />
              <circle cx="962.2" cy="48.1" r="1.1" opacity="0.4" />
              <circle cx="1143.6" cy="143.3" r="0.9" opacity="0.6" />
              <circle cx="1135.9" cy="37.4" r="0.9" opacity="0.8" />
              <circle cx="820.5" cy="39.8" r="1" opacity="0.3" />
              <circle cx="1069.4" cy="154.7" r="0.8" opacity="0.4" />
              <circle cx="1161" cy="125" r="0.8" opacity="0.4" />
              <circle cx="222.9" cy="141" r="1.3" opacity="0.6" />
              <circle cx="255.3" cy="147.7" r="0.9" opacity="0.7" />
              <circle cx="308.3" cy="172.9" r="1.1" opacity="0.7" />
              <circle cx="242.6" cy="184" r="1.1" opacity="0.4" />
              <circle cx="71.8" cy="176.8" r="0.8" opacity="0.6" />
              <circle cx="125.2" cy="153.4" r="1.2" opacity="0.6" />
            </g>
          </g>
        </svg>

        <svg
          className="nv-threshold-narrow"
          viewBox="0 -56 400 296"
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
          focusable="false"
        >
          <g className="nv-far" filter="url(#nvFog)">
            <ellipse cx="200" cy="290" rx="300" ry="70" fill="var(--nv-fog-base)" opacity="0.95" />
            <ellipse cx="70" cy="250" rx="150" ry="70" fill="var(--nv-fog-deep)" opacity="0.8" />
            <ellipse cx="330" cy="236" rx="170" ry="90" fill="var(--nv-fog-deep)" opacity="0.85" />
            <ellipse cx="322" cy="200" rx="90" ry="50" fill="var(--nv-glow)" opacity="0.2" />
            <ellipse cx="70" cy="214" rx="70" ry="30" fill="var(--nv-glow)" opacity="0.14" />
          </g>
          <g className="nv-mid" filter="url(#nvMid)">
            <g fill="none" stroke="var(--nv-stem)" strokeOpacity=".2" strokeWidth="1.2">
              <path d="M159.7 250Q144 228 150 211" />
              <path d="M263.4 250Q252.7 225 250 205.3" />
              <path d="M200.3 250Q190.6 210 190 174.8" />
              <path d="M31.7 250Q28.2 214 20 183.6" />
            </g>
            <g transform="translate(150 206) rotate(-6) scale(0.36)" opacity="0.5">
              <use href="#nvA2" fill="url(#nvPetal)" />
              <use href="#nvA2c" />
            </g>
            <g transform="translate(250 200) rotate(8) scale(0.38)" opacity="0.5">
              <use href="#nvD2" fill="url(#nvPetal)" />
              <use href="#nvD2c" />
            </g>
            <g transform="translate(190 170) rotate(4) scale(0.34)" opacity="0.45">
              <use href="#nvC2" fill="url(#nvBell)" />
              <use href="#nvC2c" />
            </g>
            <g transform="translate(20 178) rotate(8) scale(0.4)" opacity="0.5">
              <use href="#nvB2" fill="url(#nvPetal)" />
              <use href="#nvB2c" />
            </g>
            <circle cx="120" cy="150" r="7" fill="url(#nvOrb)" opacity="0.3" />
            <circle cx="230" cy="128" r="6" fill="url(#nvOrb)" opacity="0.3" />
            <circle cx="280" cy="96" r="8" fill="url(#nvOrb)" opacity="0.22" />
          </g>
          <g className="nv-near" transform="translate(0 18)">
            <g fill="var(--nv-fog-deep)" fillOpacity=".55" stroke="var(--nv-glow)" strokeOpacity=".18" strokeWidth=".6">
              <path transform="translate(300 242) rotate(-14)" d="M0 0C4 -18 3 -45 0 -60C-3 -42 -5 -18 0 0Z" />
              <path transform="translate(360 242) rotate(16)" d="M0 0C4 -15 3 -37.5 0 -50C-3 -35 -5 -15 0 0Z" />
              <path transform="translate(60 242) rotate(12)" d="M0 0C4 -10.8 3 -27 0 -36C-3 -25.2 -5 -10.8 0 0Z" />
            </g>
            <g fill="none" stroke="var(--nv-stem)" strokeOpacity=".32" strokeWidth="1.1" strokeLinecap="round">
              <path d="M74.3 250Q56 218 58 194.1" />
              <path d="M327.1 250Q301.3 191 306 142.1" />
              <path d="M377.9 250Q368.1 177 368 112.4" />
              <path d="M387.2 250Q378.2 219 372 196.1" />
            </g>
            <g transform="translate(58 186) rotate(-10) scale(0.58)">
              <use href="#nvA1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvA1" fill="url(#nvPetal)" />
              <use href="#nvA1v" />
              <use href="#nvA1c" />
            </g>
            <g transform="translate(306 132) rotate(-8) scale(0.72)">
              <use href="#nvB1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvB1" fill="url(#nvPetal)" />
              <use href="#nvB1v" />
              <use href="#nvB1c" />
            </g>
            <g transform="translate(368 104) rotate(6) scale(0.6)">
              <use href="#nvC1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvC1" fill="url(#nvBell)" />
              <use href="#nvC1v" />
              <use href="#nvC1c" />
            </g>
            <g transform="translate(372 188) rotate(-4) scale(0.58)">
              <use href="#nvD1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
              <use href="#nvD1" fill="url(#nvPetal)" />
              <use href="#nvD1v" />
              <use href="#nvD1c" />
            </g>
            <circle cx="96" cy="128" r="2.8" fill="url(#nvOrb)" opacity="0.55" />
            <circle cx="252" cy="116" r="3.2" fill="url(#nvOrb)" opacity="0.5" />
            <circle cx="384" cy="122" r="2.4" fill="url(#nvOrb)" opacity="0.4" />
            <g fill="var(--nv-petal-light)">
              <circle cx="348" cy="138.9" r="1.4" opacity="0.4" />
              <circle cx="385.6" cy="134.4" r="1.5" opacity="0.4" />
              <circle cx="244.9" cy="126.8" r="1" opacity="0.4" />
              <circle cx="302.4" cy="127" r="1.3" opacity="0.6" />
              <circle cx="343.3" cy="124.6" r="1.2" opacity="0.65" />
              <circle cx="355.6" cy="145.4" r="1.2" opacity="0.6" />
              <circle cx="116.3" cy="130.3" r="0.7" opacity="0.7" />
              <circle cx="97.6" cy="145.9" r="1.1" opacity="0.5" />
              <circle cx="79.3" cy="127.3" r="0.7" opacity="0.3" />
              <circle cx="62.5" cy="140.7" r="0.8" opacity="0.6" />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="nv-threshold nv-threshold--contact" data-threshold="contact" aria-hidden="true">
      <svg
        className="nv-threshold-wide"
        viewBox="0 -60 1200 320"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
        focusable="false"
      >
        <g className="nv-far" filter="url(#nvFog)">
          <ellipse cx="600" cy="300" rx="700" ry="70" fill="var(--nv-fog-base)" opacity="0.95" />
          <ellipse cx="960" cy="250" rx="420" ry="110" fill="var(--nv-fog-deep)" opacity="0.85" />
          <ellipse cx="260" cy="280" rx="300" ry="60" fill="var(--nv-fog-deep)" opacity="0.6" />
          <ellipse cx="940" cy="200" rx="210" ry="60" fill="var(--nv-glow)" opacity="0.2" />
          <ellipse cx="300" cy="246" rx="120" ry="30" fill="var(--nv-glow)" opacity="0.08" />
        </g>
        <g className="nv-mid" filter="url(#nvMid)">
          <g fill="none" stroke="var(--nv-stem)" strokeOpacity=".2" strokeWidth="1.2">
            <path d="M135.8 270Q117.3 249 120 233.6" />
            <path d="M384.6 270Q379.5 247 380 229.3" />
            <path d="M685.1 270Q690.5 238 700 213" />
            <path d="M798.2 270Q796.7 220 790 177" />
            <path d="M1052 270Q1065.5 205 1060 147" />
            <path d="M1190 270Q1178.4 220 1180 177" />
          </g>
          <g transform="translate(120 228) rotate(8) scale(0.4)" opacity="0.45">
            <use href="#nvA3" fill="url(#nvPetal)" />
            <use href="#nvA3c" />
          </g>
          <g transform="translate(380 224) rotate(-6) scale(0.38)" opacity="0.4">
            <use href="#nvC1" fill="url(#nvBell)" />
            <use href="#nvC1c" />
          </g>
          <g transform="translate(700 206) rotate(6) scale(0.5)" opacity="0.5">
            <use href="#nvD2" fill="url(#nvPetal)" />
            <use href="#nvD2c" />
          </g>
          <g transform="translate(790 170) rotate(-10) scale(0.5)" opacity="0.55">
            <use href="#nvB1" fill="url(#nvPetal)" />
            <use href="#nvB1c" />
          </g>
          <g transform="translate(1060 140) rotate(10) scale(0.5)" opacity="0.5">
            <use href="#nvA2" fill="url(#nvPetal)" />
            <use href="#nvA2c" />
          </g>
          <g transform="translate(1180 170) rotate(-6) scale(0.5)" opacity="0.5">
            <use href="#nvC2" fill="url(#nvBell)" />
            <use href="#nvC2c" />
          </g>
          <circle cx="60" cy="180" r="8" fill="url(#nvOrb)" opacity="0.3" />
          <circle cx="520" cy="190" r="7" fill="url(#nvOrb)" opacity="0.3" />
          <circle cx="640" cy="150" r="9" fill="url(#nvOrb)" opacity="0.3" />
          <circle cx="1000" cy="50" r="10" fill="url(#nvOrb)" opacity="0.3" />
        </g>
        <g className="nv-near">
          <g fill="var(--nv-fog-deep)" fillOpacity=".55" stroke="var(--nv-glow)" strokeOpacity=".18" strokeWidth=".6">
            <path transform="translate(920 262) rotate(-14)" d="M0 0C4 -25.8 3 -64.5 0 -86C-3 -60.2 -5 -25.8 0 0Z" />
            <path transform="translate(1060 262) rotate(14)" d="M0 0C4 -21 3 -52.5 0 -70C-3 -49 -5 -21 0 0Z" />
            <path transform="translate(1150 262) rotate(-8)" d="M0 0C4 -16.8 3 -42 0 -56C-3 -39.2 -5 -16.8 0 0Z" />
            <path transform="translate(240 262) rotate(10)" d="M0 0C4 -12 3 -30 0 -40C-3 -28 -5 -12 0 0Z" />
          </g>
          <g fill="none" stroke="var(--nv-stem)" strokeOpacity=".32" strokeWidth="1.1" strokeLinecap="round">
            <path d="M210.5 270Q217.1 242 230 221.7" />
            <path d="M814.1 270Q841.5 195 840 130.1" />
            <path d="M949.2 270Q924.7 210 930 164.7" />
            <path d="M1053.9 270Q1039.2 190 1040 122" />
            <path d="M1124.9 270Q1137.1 228 1130 196.9" />
            <path d="M1211.4 270Q1189.3 181 1196 100.4" />
          </g>
          <g transform="translate(230 214) rotate(4) scale(0.55)">
            <use href="#nvD1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvD1" fill="url(#nvPetal)" />
            <use href="#nvD1v" />
            <use href="#nvD1c" />
          </g>
          <g transform="translate(840 120) rotate(-6) scale(0.72)">
            <use href="#nvC2" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvC2" fill="url(#nvBell)" />
            <use href="#nvC2v" />
            <use href="#nvC2c" />
          </g>
          <g transform="translate(930 150) rotate(8) scale(1.05)">
            <use href="#nvA1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvA1" fill="url(#nvPetal)" />
            <use href="#nvA1v" />
            <use href="#nvA1c" />
          </g>
          <g transform="translate(1040 110) rotate(12) scale(0.86)">
            <use href="#nvB2" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvB2" fill="url(#nvPetal)" />
            <use href="#nvB2v" />
            <use href="#nvB2c" />
          </g>
          <g transform="translate(1130 186) rotate(-10) scale(0.78)">
            <use href="#nvA3" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvA3" fill="url(#nvPetal)" />
            <use href="#nvA3v" />
            <use href="#nvA3c" />
          </g>
          <g transform="translate(1196 92) rotate(4) scale(0.6)">
            <use href="#nvC1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvC1" fill="url(#nvBell)" />
            <use href="#nvC1v" />
            <use href="#nvC1c" />
          </g>
          <circle cx="300" cy="160" r="3" fill="url(#nvOrb)" opacity="0.5" />
          <circle cx="880" cy="70" r="3.6" fill="url(#nvOrb)" opacity="0.6" />
          <circle cx="1100" cy="40" r="3" fill="url(#nvOrb)" opacity="0.55" />
          <circle cx="990" cy="200" r="4.2" fill="url(#nvOrb)" opacity="0.5" />
          <g fill="var(--nv-petal-light)">
            <circle cx="971" cy="64.8" r="0.8" opacity="0.7" />
            <circle cx="1141.9" cy="121.7" r="1" opacity="0.7" />
            <circle cx="1121" cy="142" r="1.3" opacity="0.8" />
            <circle cx="1067.6" cy="62.8" r="1.2" opacity="0.5" />
            <circle cx="1139.4" cy="44.4" r="1.4" opacity="0.6" />
            <circle cx="1119.5" cy="90" r="1.3" opacity="0.7" />
            <circle cx="797.7" cy="54.8" r="0.8" opacity="0.3" />
            <circle cx="1020.3" cy="141.8" r="1.2" opacity="0.7" />
            <circle cx="1140" cy="142" r="0.8" opacity="0.6" />
            <circle cx="971.2" cy="77.9" r="1.1" opacity="0.7" />
            <circle cx="995.3" cy="77.6" r="1" opacity="0.4" />
            <circle cx="1072.6" cy="135.7" r="0.9" opacity="0.4" />
            <circle cx="1035.4" cy="102.8" r="1.4" opacity="0.6" />
            <circle cx="911.6" cy="110" r="1.1" opacity="0.6" />
            <circle cx="1017.6" cy="44.2" r="0.8" opacity="0.4" />
            <circle cx="918.7" cy="115.1" r="1.4" opacity="0.6" />
            <circle cx="222.3" cy="170.8" r="1" opacity="0.4" />
            <circle cx="184.8" cy="153.2" r="1" opacity="0.5" />
            <circle cx="174.6" cy="188.1" r="1" opacity="0.5" />
            <circle cx="175.9" cy="200.4" r="0.8" opacity="0.5" />
          </g>
        </g>
      </svg>

      <svg
        className="nv-threshold-narrow"
        viewBox="0 -56 400 296"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        focusable="false"
      >
        <g className="nv-far" filter="url(#nvFog)">
          <ellipse cx="200" cy="290" rx="300" ry="70" fill="var(--nv-fog-base)" opacity="0.95" />
          <ellipse cx="320" cy="236" rx="170" ry="90" fill="var(--nv-fog-deep)" opacity="0.85" />
          <ellipse cx="80" cy="260" rx="140" ry="50" fill="var(--nv-fog-deep)" opacity="0.6" />
          <ellipse cx="310" cy="196" rx="100" ry="50" fill="var(--nv-glow)" opacity="0.2" />
        </g>
        <g className="nv-mid" filter="url(#nvMid)">
          <g fill="none" stroke="var(--nv-stem)" strokeOpacity=".2" strokeWidth="1.2">
            <path d="M119.8 250Q127.3 228 120 211" />
            <path d="M225.9 250Q213.6 220 220 195" />
            <path d="M44 250Q45.5 223 40 200.8" />
          </g>
          <g transform="translate(120 206) rotate(6) scale(0.36)" opacity="0.45">
            <use href="#nvD2" fill="url(#nvPetal)" />
            <use href="#nvD2c" />
          </g>
          <g transform="translate(220 190) rotate(-8) scale(0.36)" opacity="0.5">
            <use href="#nvA2" fill="url(#nvPetal)" />
            <use href="#nvA2c" />
          </g>
          <g transform="translate(40 196) rotate(-4) scale(0.34)" opacity="0.45">
            <use href="#nvC2" fill="url(#nvBell)" />
            <use href="#nvC2c" />
          </g>
          <circle cx="160" cy="140" r="7" fill="url(#nvOrb)" opacity="0.3" />
          <circle cx="240" cy="108" r="6" fill="url(#nvOrb)" opacity="0.25" />
        </g>
        <g className="nv-near">
          <g fill="var(--nv-fog-deep)" fillOpacity=".55" stroke="var(--nv-glow)" strokeOpacity=".18" strokeWidth=".6">
            <path transform="translate(320 242) rotate(-12)" d="M0 0C4 -16.8 3 -42 0 -56C-3 -39.2 -5 -16.8 0 0Z" />
            <path transform="translate(366 242) rotate(14)" d="M0 0C4 -13.2 3 -33 0 -44C-3 -30.8 -5 -13.2 0 0Z" />
          </g>
          <g fill="none" stroke="var(--nv-stem)" strokeOpacity=".32" strokeWidth="1.1" strokeLinecap="round">
            <path d="M242.3 250Q252.1 185 262 127.8" />
            <path d="M326.7 250Q323.3 203 330 165.8" />
            <path d="M373.6 250Q370.7 180 368 117.8" />
            <path d="M77.2 250Q72.3 223 64 203" />
          </g>
          <g transform="translate(262 120) rotate(-4) scale(0.56)">
            <use href="#nvC1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvC1" fill="url(#nvBell)" />
            <use href="#nvC1v" />
            <use href="#nvC1c" />
          </g>
          <g transform="translate(330 156) rotate(8) scale(0.7)">
            <use href="#nvA3" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvA3" fill="url(#nvPetal)" />
            <use href="#nvA3v" />
            <use href="#nvA3c" />
          </g>
          <g transform="translate(368 110) rotate(12) scale(0.56)">
            <use href="#nvB2" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvB2" fill="url(#nvPetal)" />
            <use href="#nvB2v" />
            <use href="#nvB2c" />
          </g>
          <g transform="translate(64 196) rotate(4) scale(0.5)">
            <use href="#nvD1" fill="var(--nv-glow)" filter="url(#nvBloom)" opacity=".62" />
            <use href="#nvD1" fill="url(#nvPetal)" />
            <use href="#nvD1v" />
            <use href="#nvD1c" />
          </g>
          <circle cx="300" cy="116" r="3" fill="url(#nvOrb)" opacity="0.5" />
          <circle cx="110" cy="150" r="2.6" fill="url(#nvOrb)" opacity="0.5" />
          <g fill="var(--nv-petal-light)">
            <circle cx="374.6" cy="93.8" r="1.5" opacity="0.4" />
            <circle cx="367.8" cy="128.8" r="1.3" opacity="0.6" />
            <circle cx="246.9" cy="118.8" r="1.3" opacity="0.4" />
            <circle cx="359.1" cy="105.1" r="1.1" opacity="0.8" />
            <circle cx="320.4" cy="106.1" r="1.2" opacity="0.3" />
            <circle cx="338.4" cy="137.9" r="1.4" opacity="0.6" />
          </g>
        </g>
      </svg>
    </div>
  );
}
