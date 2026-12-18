interface NightVanillaThresholdProps {
  readonly variant: 'hero' | 'contact';
}

type FogKind = 'base' | 'deep' | 'glow';
type FogTuple = readonly [cx: number, cy: number, rx: number, ry: number, kind: FogKind, opacity: number];
type MidFlowerTuple = readonly [x: number, y: number, rot: number, scale: number, opacity: number, species: string, fill: 'nvPetal' | 'nvBell'];
type NearFlowerTuple = readonly [x: number, y: number, rot: number, scale: number, species: string, fill: 'nvPetal' | 'nvBell'];
type OrbTuple = readonly [cx: number, cy: number, r: number, opacity: number];
type BladeTuple = readonly [transform: string, d: string];
type SparkTuple = readonly [cx: number, cy: number, r: number, opacity: number];

interface ThresholdScene {
  readonly className: 'nv-threshold-wide' | 'nv-threshold-narrow';
  readonly viewBox: string;
  readonly preserveAspectRatio: string;
  readonly nearTransform?: string;
  readonly fog: readonly FogTuple[];
  readonly midStems: string;
  readonly midFlowers: readonly MidFlowerTuple[];
  readonly midOrbs: readonly OrbTuple[];
  readonly blades: readonly BladeTuple[];
  readonly nearStems: string;
  readonly nearFlowers: readonly NearFlowerTuple[];
  readonly nearOrbs: readonly OrbTuple[];
  readonly sparks: readonly SparkTuple[];
}

const FOG_FILL: Record<FogKind, string> = {
  base: 'url(#nvFogBase)',
  deep: 'url(#nvFogDeep)',
  glow: 'url(#nvFogGlow)',
};

function batchSparks(sparks: readonly SparkTuple[]): readonly { readonly opacity: string; readonly d: string }[] {
  const buckets = new Map<string, string[]>();
  for (const [cx, cy, r, op] of sparks) {
    const key = (Math.round(op / 0.2) * 0.2).toFixed(1);
    let list = buckets.get(key);
    if (!list) {
      list = [];
      buckets.set(key, list);
    }
    const d2 = (r * 2).toFixed(2);
    list.push(`M${(cx - r).toFixed(1)} ${cy}a${r} ${r} 0 1 0 ${d2} 0a${r} ${r} 0 1 0 -${d2} 0`);
  }
  return Array.from(buckets.entries(), ([opacity, parts]) => ({ opacity, d: parts.join('') }));
}

const HERO_WIDE: ThresholdScene = {
  className: 'nv-threshold-wide',
  viewBox: '0 -60 1200 320',
  preserveAspectRatio: 'xMidYMax slice',
  fog: [
    [600, 300, 780, 128, 'base', 0.95],
    [200, 270, 395, 138, 'deep', 0.75],
    [980, 250, 455, 168, 'deep', 0.85],
    [1000, 215, 240, 118, 'glow', 0.22],
    [240, 236, 215, 96, 'glow', 0.14],
    [620, 250, 185, 84, 'glow', 0.1],
  ],
  midStems:
    'M71.8 270Q70 242 70 221M315.8 270Q294.7 248 300 231.9M427.2 270Q425.7 242 430 219.6M544.1 270Q546.9 251 560 237.3M697.2 270Q691.3 242 700 220.3M811.5 270Q826.8 230 820 197.7M913.9 270Q912.1 210 905 157M1183 270Q1191.7 210 1185 157.7M1024.8 270Q1019 223 1010 183M1135.2 270Q1132.5 242 1130 220.7',
  midFlowers: [
    [70, 214, 6, 0.5, 0.55, 'nvD1', 'nvPetal'],
    [300, 226, -8, 0.42, 0.5, 'nvA2', 'nvPetal'],
    [430, 214, 10, 0.4, 0.45, 'nvC1', 'nvBell'],
    [560, 232, 0, 0.38, 0.4, 'nvA3', 'nvPetal'],
    [700, 214, -6, 0.45, 0.45, 'nvB2', 'nvPetal'],
    [820, 190, 8, 0.55, 0.55, 'nvD2', 'nvPetal'],
    [905, 150, -12, 0.5, 0.5, 'nvA1', 'nvPetal'],
    [1185, 150, -4, 0.55, 0.55, 'nvC2', 'nvBell'],
    [1010, 176, 10, 0.5, 0.55, 'nvB1', 'nvPetal'],
    [1130, 214, 12, 0.48, 0.5, 'nvA2', 'nvPetal'],
  ],
  midOrbs: [
    [40, 160, 9, 0.35],
    [360, 190, 7, 0.3],
    [520, 200, 6, 0.3],
    [760, 170, 10, 0.35],
    [930, 84, 8, 0.35],
    [1160, 60, 11, 0.3],
    [660, 214, 5, 0.3],
  ],
  blades: [
    ['translate(880 262) rotate(-18)', 'M0 0C4 -21 3 -52.5 0 -70C-3 -49 -5 -21 0 0Z'],
    ['translate(1000 262) rotate(12)', 'M0 0C4 -27 3 -67.5 0 -90C-3 -63 -5 -27 0 0Z'],
    ['translate(1120 262) rotate(-6)', 'M0 0C4 -18 3 -45 0 -60C-3 -42 -5 -18 0 0Z'],
    ['translate(150 262) rotate(14)', 'M0 0C4 -13.8 3 -34.5 0 -46C-3 -32.2 -5 -13.8 0 0Z'],
    ['translate(960 262) rotate(-34)', 'M0 0C4 -18 3 -45 0 -60C-3 -42 -5 -18 0 0Z'],
  ],
  nearStems:
    'M97.2 270Q110 238 120 214.7M254 270Q250.7 234 238 205.7M849.9 270Q872.9 219 868 179.5M966.5 270Q958.5 195 966 134.3M1046.9 270Q1061 183 1062 106.9M1084.9 270Q1090.1 226 1102 194M1166.2 270Q1178.6 194 1178 127.8',
  nearFlowers: [
    [120, 206, -10, 0.62, 'nvA1', 'nvPetal'],
    [238, 198, 6, 0.55, 'nvC2', 'nvBell'],
    [868, 168, -8, 0.82, 'nvB1', 'nvPetal'],
    [966, 120, 6, 1.02, 'nvA3', 'nvPetal'],
    [1062, 96, -4, 0.78, 'nvC1', 'nvBell'],
    [1102, 182, -6, 0.86, 'nvD1', 'nvPetal'],
    [1178, 118, 14, 0.7, 'nvB2', 'nvPetal'],
  ],
  nearOrbs: [
    [180, 150, 3.4, 0.6],
    [820, 120, 4, 0.55],
    [1030, 60, 3.2, 0.7],
    [1150, 190, 4.6, 0.55],
    [1196, 40, 2.6, 0.5],
  ],
  sparks: [
    [945.3, 81.1, 1, 0.5], [1024.3, 128.3, 1.2, 0.6], [1082.4, 152.7, 1.4, 0.8],
    [977.7, 93.1, 1.5, 0.8], [948.8, 31.9, 0.9, 0.7], [1075, 130.7, 1.5, 0.7],
    [894.5, 55.7, 1.3, 0.4], [1149.6, 140, 1.2, 0.7], [1012.9, 86.5, 1.4, 0.6],
    [1134.5, 60.6, 1.2, 0.5], [962.2, 48.1, 1.1, 0.4], [1143.6, 143.3, 0.9, 0.6],
    [1135.9, 37.4, 0.9, 0.8], [820.5, 39.8, 1, 0.3], [1069.4, 154.7, 0.8, 0.4],
    [1161, 125, 0.8, 0.4], [222.9, 141, 1.3, 0.6], [255.3, 147.7, 0.9, 0.7],
    [308.3, 172.9, 1.1, 0.7], [242.6, 184, 1.1, 0.4], [71.8, 176.8, 0.8, 0.6],
    [125.2, 153.4, 1.2, 0.6],
  ],
};

const HERO_NARROW: ThresholdScene = {
  className: 'nv-threshold-narrow',
  viewBox: '0 -56 400 296',
  preserveAspectRatio: 'xMidYMax meet',
  nearTransform: 'translate(0 18)',
  fog: [
    [200, 290, 370, 125, 'base', 0.95],
    [70, 250, 215, 125, 'deep', 0.8],
    [330, 236, 235, 145, 'deep', 0.85],
    [322, 200, 150, 102, 'glow', 0.22],
    [70, 214, 130, 82, 'glow', 0.16],
  ],
  midStems:
    'M159.7 250Q144 228 150 211M263.4 250Q252.7 225 250 205.3M200.3 250Q190.6 210 190 174.8M31.7 250Q28.2 214 20 183.6',
  midFlowers: [
    [150, 206, -6, 0.36, 0.5, 'nvA2', 'nvPetal'],
    [250, 200, 8, 0.38, 0.5, 'nvD2', 'nvPetal'],
    [190, 170, 4, 0.34, 0.45, 'nvC2', 'nvBell'],
    [20, 178, 8, 0.4, 0.5, 'nvB2', 'nvPetal'],
  ],
  midOrbs: [
    [120, 150, 7, 0.3],
    [230, 128, 6, 0.3],
    [280, 96, 8, 0.22],
  ],
  blades: [
    ['translate(300 242) rotate(-14)', 'M0 0C4 -18 3 -45 0 -60C-3 -42 -5 -18 0 0Z'],
    ['translate(360 242) rotate(16)', 'M0 0C4 -15 3 -37.5 0 -50C-3 -35 -5 -15 0 0Z'],
    ['translate(60 242) rotate(12)', 'M0 0C4 -10.8 3 -27 0 -36C-3 -25.2 -5 -10.8 0 0Z'],
  ],
  nearStems:
    'M74.3 250Q56 218 58 194.1M327.1 250Q301.3 191 306 142.1M377.9 250Q368.1 177 368 112.4M387.2 250Q378.2 219 372 196.1',
  nearFlowers: [
    [58, 186, -10, 0.58, 'nvA1', 'nvPetal'],
    [306, 132, -8, 0.72, 'nvB1', 'nvPetal'],
    [368, 104, 6, 0.6, 'nvC1', 'nvBell'],
    [372, 188, -4, 0.58, 'nvD1', 'nvPetal'],
  ],
  nearOrbs: [
    [96, 128, 2.8, 0.55],
    [252, 116, 3.2, 0.5],
    [384, 122, 2.4, 0.4],
  ],
  sparks: [
    [348, 138.9, 1.4, 0.4], [385.6, 134.4, 1.5, 0.4], [244.9, 126.8, 1, 0.4],
    [302.4, 127, 1.3, 0.6], [343.3, 124.6, 1.2, 0.65], [355.6, 145.4, 1.2, 0.6],
    [116.3, 130.3, 0.7, 0.7], [97.6, 145.9, 1.1, 0.5], [79.3, 127.3, 0.7, 0.3],
    [62.5, 140.7, 0.8, 0.6],
  ],
};

const CONTACT_WIDE: ThresholdScene = {
  className: 'nv-threshold-wide',
  viewBox: '0 -60 1200 320',
  preserveAspectRatio: 'xMidYMax slice',
  fog: [
    [600, 300, 780, 128, 'base', 0.95],
    [960, 250, 495, 168, 'deep', 0.85],
    [260, 280, 375, 118, 'deep', 0.6],
    [940, 200, 280, 118, 'glow', 0.22],
    [300, 246, 185, 84, 'glow', 0.1],
  ],
  midStems:
    'M135.8 270Q117.3 249 120 233.6M384.6 270Q379.5 247 380 229.3M685.1 270Q690.5 238 700 213M798.2 270Q796.7 220 790 177M1052 270Q1065.5 205 1060 147M1190 270Q1178.4 220 1180 177',
  midFlowers: [
    [120, 228, 8, 0.4, 0.45, 'nvA3', 'nvPetal'],
    [380, 224, -6, 0.38, 0.4, 'nvC1', 'nvBell'],
    [700, 206, 6, 0.5, 0.5, 'nvD2', 'nvPetal'],
    [790, 170, -10, 0.5, 0.55, 'nvB1', 'nvPetal'],
    [1060, 140, 10, 0.5, 0.5, 'nvA2', 'nvPetal'],
    [1180, 170, -6, 0.5, 0.5, 'nvC2', 'nvBell'],
  ],
  midOrbs: [
    [60, 180, 8, 0.3],
    [520, 190, 7, 0.3],
    [640, 150, 9, 0.3],
    [1000, 50, 10, 0.3],
  ],
  blades: [
    ['translate(920 262) rotate(-14)', 'M0 0C4 -25.8 3 -64.5 0 -86C-3 -60.2 -5 -25.8 0 0Z'],
    ['translate(1060 262) rotate(14)', 'M0 0C4 -21 3 -52.5 0 -70C-3 -49 -5 -21 0 0Z'],
    ['translate(1150 262) rotate(-8)', 'M0 0C4 -16.8 3 -42 0 -56C-3 -39.2 -5 -16.8 0 0Z'],
    ['translate(240 262) rotate(10)', 'M0 0C4 -12 3 -30 0 -40C-3 -28 -5 -12 0 0Z'],
  ],
  nearStems:
    'M210.5 270Q217.1 242 230 221.7M814.1 270Q841.5 195 840 130.1M949.2 270Q924.7 210 930 164.7M1053.9 270Q1039.2 190 1040 122M1124.9 270Q1137.1 228 1130 196.9M1211.4 270Q1189.3 181 1196 100.4',
  nearFlowers: [
    [230, 214, 4, 0.55, 'nvD1', 'nvPetal'],
    [840, 120, -6, 0.72, 'nvC2', 'nvBell'],
    [930, 150, 8, 1.05, 'nvA1', 'nvPetal'],
    [1040, 110, 12, 0.86, 'nvB2', 'nvPetal'],
    [1130, 186, -10, 0.78, 'nvA3', 'nvPetal'],
    [1196, 92, 4, 0.6, 'nvC1', 'nvBell'],
  ],
  nearOrbs: [
    [300, 160, 3, 0.5],
    [880, 70, 3.6, 0.6],
    [1100, 40, 3, 0.55],
    [990, 200, 4.2, 0.5],
  ],
  sparks: [
    [971, 64.8, 0.8, 0.7], [1141.9, 121.7, 1, 0.7], [1121, 142, 1.3, 0.8],
    [1067.6, 62.8, 1.2, 0.5], [1139.4, 44.4, 1.4, 0.6], [1119.5, 90, 1.3, 0.7],
    [797.7, 54.8, 0.8, 0.3], [1020.3, 141.8, 1.2, 0.7], [1140, 142, 0.8, 0.6],
    [971.2, 77.9, 1.1, 0.7], [995.3, 77.6, 1, 0.4], [1072.6, 135.7, 0.9, 0.4],
    [1035.4, 102.8, 1.4, 0.6], [911.6, 110, 1.1, 0.6], [1017.6, 44.2, 0.8, 0.4],
    [918.7, 115.1, 1.4, 0.6], [222.3, 170.8, 1, 0.4], [184.8, 153.2, 1, 0.5],
    [174.6, 188.1, 1, 0.5], [175.9, 200.4, 0.8, 0.5],
  ],
};

const CONTACT_NARROW: ThresholdScene = {
  className: 'nv-threshold-narrow',
  viewBox: '0 -56 400 296',
  preserveAspectRatio: 'xMidYMax meet',
  fog: [
    [200, 290, 370, 125, 'base', 0.95],
    [320, 236, 235, 145, 'deep', 0.85],
    [80, 260, 205, 105, 'deep', 0.6],
    [310, 196, 160, 102, 'glow', 0.22],
  ],
  midStems: 'M119.8 250Q127.3 228 120 211M225.9 250Q213.6 220 220 195M44 250Q45.5 223 40 200.8',
  midFlowers: [
    [120, 206, 6, 0.36, 0.45, 'nvD2', 'nvPetal'],
    [220, 190, -8, 0.36, 0.5, 'nvA2', 'nvPetal'],
    [40, 196, -4, 0.34, 0.45, 'nvC2', 'nvBell'],
  ],
  midOrbs: [
    [160, 140, 7, 0.3],
    [240, 108, 6, 0.25],
  ],
  blades: [
    ['translate(320 242) rotate(-12)', 'M0 0C4 -16.8 3 -42 0 -56C-3 -39.2 -5 -16.8 0 0Z'],
    ['translate(366 242) rotate(14)', 'M0 0C4 -13.2 3 -33 0 -44C-3 -30.8 -5 -13.2 0 0Z'],
  ],
  nearStems:
    'M242.3 250Q252.1 185 262 127.8M326.7 250Q323.3 203 330 165.8M373.6 250Q370.7 180 368 117.8M77.2 250Q72.3 223 64 203',
  nearFlowers: [
    [262, 120, -4, 0.56, 'nvC1', 'nvBell'],
    [330, 156, 8, 0.7, 'nvA3', 'nvPetal'],
    [368, 110, 12, 0.56, 'nvB2', 'nvPetal'],
    [64, 196, 4, 0.5, 'nvD1', 'nvPetal'],
  ],
  nearOrbs: [
    [300, 116, 3, 0.5],
    [110, 150, 2.6, 0.5],
  ],
  sparks: [
    [374.6, 93.8, 1.5, 0.4], [367.8, 128.8, 1.3, 0.6], [246.9, 118.8, 1.3, 0.4],
    [359.1, 105.1, 1.1, 0.8], [320.4, 106.1, 1.2, 0.3], [338.4, 137.9, 1.4, 0.6],
  ],
};

const HERO_SCENES = [HERO_WIDE, HERO_NARROW] as const;
const CONTACT_SCENES = [CONTACT_WIDE, CONTACT_NARROW] as const;

function ThresholdSvg({ scene }: { readonly scene: ThresholdScene }) {
  const sparkBatches = batchSparks(scene.sparks);

  return (
    <svg
      className={scene.className}
      viewBox={scene.viewBox}
      preserveAspectRatio={scene.preserveAspectRatio}
      aria-hidden="true"
      focusable="false"
    >
      <g className="nv-far">
        {scene.fog.map(([cx, cy, rx, ry, kind, opacity], idx) => (
          <ellipse key={idx} cx={cx} cy={cy} rx={rx} ry={ry} fill={FOG_FILL[kind]} opacity={opacity} />
        ))}
      </g>
      <g className="nv-mid">
        <path d={scene.midStems} fill="none" stroke="var(--nv-stem)" strokeOpacity=".18" strokeWidth="1.4" />
        {scene.midFlowers.map(([x, y, rot, scale, opacity, sp, fill], idx) => (
          <g key={idx} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`} opacity={opacity * 0.85}>
            <circle r="34" fill="url(#nvBloomHalo)" opacity=".55" />
            <use href={`#${sp}`} fill={fill === 'nvPetal' ? 'url(#nvPetalSoft)' : 'url(#nvBellSoft)'} />
            <use href={`#${sp}c`} opacity=".7" />
          </g>
        ))}
        {scene.midOrbs.map(([cx, cy, r, opacity], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={r * 1.25} fill="url(#nvOrb)" opacity={opacity} />
        ))}
      </g>
      <g className="nv-near" transform={scene.nearTransform}>
        <g fill="var(--nv-fog-deep)" fillOpacity=".55" stroke="var(--nv-glow)" strokeOpacity=".18" strokeWidth=".6">
          {scene.blades.map(([transform, d], idx) => (
            <path key={idx} transform={transform} d={d} />
          ))}
        </g>
        <path
          d={scene.nearStems}
          fill="none"
          stroke="var(--nv-stem)"
          strokeOpacity=".32"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <g className="nv-blooms">
          {scene.nearFlowers.map(([x, y, rot, scale, sp], idx) => (
            <g key={idx} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
              <circle cy="-8" r="46" fill="url(#nvBloomHalo)" opacity=".92" />
              <use href={`#${sp}`} transform="scale(1.12)" fill="var(--nv-glow)" opacity=".22" />
            </g>
          ))}
        </g>
        {scene.nearFlowers.map(([x, y, rot, scale, sp, fill], idx) => (
          <g key={idx} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
            <use href={`#${sp}`} fill={`url(#${fill})`} />
            <use href={`#${sp}v`} />
            <use href={`#${sp}c`} />
          </g>
        ))}
        {scene.nearOrbs.map(([cx, cy, r, opacity], idx) => (
          <circle key={idx} cx={cx} cy={cy} r={r} fill="url(#nvOrb)" opacity={opacity} />
        ))}
        <g fill="var(--nv-petal-light)">
          {sparkBatches.map((batch) => (
            <path key={batch.opacity} d={batch.d} opacity={batch.opacity} />
          ))}
        </g>
      </g>
    </svg>
  );
}

export function NightVanillaThreshold({ variant }: NightVanillaThresholdProps) {
  const scenes = variant === 'hero' ? HERO_SCENES : CONTACT_SCENES;

  return (
    <div className={`nv-threshold nv-threshold--${variant}`} data-threshold={variant} aria-hidden="true">
      {scenes.map((scene) => (
        <ThresholdSvg key={scene.className} scene={scene} />
      ))}
    </div>
  );
}
