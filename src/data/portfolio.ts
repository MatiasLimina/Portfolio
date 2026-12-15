export const PORTFOLIO_EMAIL = 'matiaslimina@gmail.com';
export const PORTFOLIO_MAILTO = `mailto:${PORTFOLIO_EMAIL}`;

export const URLS = {
  appCaloriasLive: 'https://app-calorias-personal.vercel.app/',
  appCaloriasRepo: 'https://github.com/MatiasLimina/AppCaloriasPersonal',
  linkedIn: 'https://www.linkedin.com/in/matias-nicolas-limina-nu%C3%B1ez-363699216',
  github: 'https://github.com/MatiasLimina',
  mstackRepo: 'https://github.com/MatiasLimina/mstack',
  tallerRepo: 'https://github.com/MatiasLimina/TP-Taller-mecanico',
  turnosRepo: 'https://github.com/MatiasLimina/TPI-SDD-y-activeStack',
  libreriaRepo: 'https://github.com/MatiasLimina/Integrador_Prog3',
  baseDatos2Repo: 'https://github.com/MatiasLimina/BaseDeDatos2',
  prog2Repo: 'https://github.com/MatiasLimina/Integrador_Prog2',
} as const;

export const WEIGHT_SERIES_7D: readonly number[] = [78.6, 78.4, 78.5, 78.1, 77.9, 78.0, 77.7];

export const HERO_CONSTELLATIONS: readonly (readonly (readonly [number, number])[])[] = [
  [
    [1020, 90],
    [1080, 140],
    [1135, 128],
    [1170, 190],
  ],
  [
    [700, 60],
    [760, 98],
    [742, 160],
    [810, 186],
  ],
  [
    [40, 700],
    [100, 664],
    [150, 690],
    [210, 656],
  ],
];

export const VEIL_CONSTELLATIONS: readonly (readonly (readonly [number, number])[])[] = [
  [
    [140, 120],
    [220, 170],
    [300, 150],
    [360, 220],
    [330, 300],
  ],
  [
    [880, 110],
    [950, 90],
    [1030, 140],
    [1090, 120],
  ],
  [
    [160, 600],
    [240, 560],
    [320, 610],
    [300, 690],
  ],
  [
    [900, 620],
    [980, 580],
    [1060, 640],
    [1010, 700],
    [930, 690],
  ],
];

export const GOVERNANCE_LEVELS = [
  { id: 'LOW', opacity: 0.32 },
  { id: 'MEDIUM', opacity: 0.54 },
  { id: 'HIGH', opacity: 0.78 },
  { id: 'CRITICAL', opacity: 1 },
] as const;
