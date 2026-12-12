export type Lang = 'es' | 'en';

export type DeviceTab = 'hoy' | 'agregar' | 'alimentos' | 'progreso';
export type AddFlow = '' | 'voz' | 'codigo' | 'foto';

export const URLS = {
  appCalorias: 'https://app-calorias-personal.vercel.app/',
  github: 'https://github.com/MatiasLimina',
  linkedin: 'https://www.linkedin.com/in/matias-nicolas-limina-nu%C3%B1ez-363699216',
  email: 'matiaslimina@gmail.com',
  mstack: 'https://github.com/MatiasLimina/mstack',
  stickerCreator: 'https://github.com/MatiasLimina/StickerCreator',
  tallerMecanico: 'https://github.com/MatiasLimina/TP-Taller-mecanico',
  turnosOdontologicos: 'https://github.com/MatiasLimina/TPI-SDD-y-activeStack',
  integradorProg3: 'https://github.com/MatiasLimina/Integrador_Prog3',
  baseDeDatos2: 'https://github.com/MatiasLimina/BaseDeDatos2',
} as const;

export interface CapabilityItem {
  id: string;
  tab: DeviceTab;
  flow: AddFlow;
  title: string;
  bodyBeforeCode?: string;
  code1?: string;
  bodyMiddle?: string;
  code2?: string;
  bodyAfterCode?: string;
}

export interface TrajectoryEntry {
  when?: string;
  title: string;
  note?: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  skip: string;
  srNewTab: string;
  rail: {
    brandLabel: string;
    navLabel: string;
    langLabel: string;
    stops: {
      app: string;
      projects: string;
      background: string;
      contact: string;
    };
  };
  ui: {
    conceal: string;
    reveal: string;
    copied: string;
    copiedShort: string;
    copyFail: string;
    copyFailShort: string;
    veilLabel: string;
    veilHint: string;
  };
  hero: {
    location: string;
    role: string;
    value: string;
    cta: string;
    copyBtn: string;
  };
  app: {
    title: string;
    status: string;
    summary: string;
    privateNote: string;
    controls: {
      tabsLabel: string;
      flowsLabel: string;
      hoy: string;
      agregar: string;
      alimentos: string;
      progreso: string;
      voz: string;
      codigo: string;
      foto: string;
      caption: string;
    };
    sheetTitle: string;
    stackLabel: string;
    stackValue: string;
    engLabel: string;
    engValue: string;
    doesTitle: string;
    capabilities: CapabilityItem[];
  };
  projects: {
    title: string;
    mstack: {
      kind: string;
      desc: string;
      flowLabel: string;
      verifyLabel: string;
      featuresBefore: string;
      featuresMiddle: string;
      featuresAfter: string;
      dogfood: string;
    };
    sticker: {
      kind: string;
      beforeCode1: string;
      code1: string;
      middle: string;
      code2: string;
      afterCode2: string;
    };
    taller: {
      title: string;
      sub: string;
      role: string;
      beforeCode1: string;
      code1: string;
      middle: string;
      code2: string;
      afterCode2: string;
    };
    turnos: {
      title: string;
      role: string;
      desc: string;
    };
    othersLabel: string;
    others: {
      bookstoreName: string;
      bookstoreDesc: string;
      dbName: string;
      dbDesc: string;
    };
  };
  trajectory: {
    title: string;
    eduTitle: string;
    edu: TrajectoryEntry[];
    expTitle: string;
    exp: TrajectoryEntry[];
    langTitle: string;
    langs: TrajectoryEntry[];
  };
  contact: {
    title: string;
    lead: string;
    copyBtn: string;
    appLink: string;
  };
  footer: {
    name: string;
    location: string;
  };
}

export const CONTENT: Record<Lang, PortfolioContent> = {
  es: {
    meta: {
      title: 'Matías Limina, desarrollador Full-Stack & AI-Native',
      description:
        'Portfolio de Matías Limina: desarrollador Full-Stack & AI-Native en Mendoza, Argentina. App Calorías en producción, mstack y proyectos full-stack.',
    },
    skip: 'Saltar al contenido',
    srNewTab: ' (se abre en una pestaña nueva)',
    rail: {
      brandLabel: 'Matías Limina, inicio',
      navLabel: 'Índice de la página',
      langLabel: 'Idioma',
      stops: {
        app: 'App Calorías',
        projects: 'Proyectos',
        background: 'Trayectoria',
        contact: 'Contacto',
      },
    },
    ui: {
      conceal: 'Velar',
      reveal: 'Revelar',
      copied: 'Correo copiado al portapapeles.',
      copiedShort: 'Copiado',
      copyFail: `No se pudo copiar. El correo es ${URLS.email}.`,
      copyFailShort: 'Copialo a mano',
      veilLabel: 'Velo nocturno',
      veilHint: 'Clic en cualquier parte del velo o Esc para revelar al instante.',
    },
    hero: {
      location: 'Mendoza, Argentina. Disponible para trabajo remoto.',
      role: 'Desarrollador Full-Stack & AI-Native',
      value:
        'Estudiante de la Tecnicatura Universitaria en Programación en UTN (graduación estimada julio 2027). Diseño arquitectura, especificaciones y tests; orquesto agentes de código IA (Claude Code / T3 Code) con validación multi-modelo y entrego productos full-stack en Python, PostgreSQL, TypeScript y React.',
      cta: 'Abrir App Calorías',
      copyBtn: 'Copiar correo',
    },
    app: {
      title: 'App Calorías',
      status: 'En producción',
      summary:
        'PWA personal offline-first de seguimiento calórico y macronutrientes construida sin backend: los datos viven en el dispositivo con IndexedDB y se exportan/importan en JSON. Diseñada para registrar comidas en segundos desde el teléfono.',
      privateNote: 'El código es privado; la app se puede verificar en producción.',
      controls: {
        tabsLabel: 'Pantallas de App Calorías',
        flowsLabel: 'Flujos de Agregar',
        hoy: 'Hoy',
        agregar: 'Agregar',
        alimentos: 'Alimentos',
        progreso: 'Tendencia 7d',
        voz: 'Voz ES',
        codigo: 'Código de barras',
        foto: 'Foto del plato',
        caption:
          'Recreación interactiva de la app en producción, con los datos de una captura real. La curva de Progreso es ilustrativa.',
      },
      sheetTitle: 'Ficha técnica',
      stackLabel: 'Stack',
      stackValue: 'React 19, TypeScript, Vite, Tailwind CSS, Dexie / IndexedDB, Vercel (proxy ligero) y Vitest.',
      engLabel: 'Respaldo de ingeniería',
      engValue: '8 ADRs (Architecture Decision Records) documentados y 48 suites de tests en Vitest.',
      doesTitle: 'Qué hace',
      capabilities: [
        {
          id: 'cap-voz',
          tab: 'agregar',
          flow: 'voz',
          title: 'Voz y texto en español natural',
          bodyBeforeCode:
            'Un parser interpreta reglas de inclusión y exclusión (“con” / “sin”) y medidas caseras habituales.',
        },
        {
          id: 'cap-codigo',
          tab: 'agregar',
          flow: 'codigo',
          title: 'Código de barras por cámara',
          bodyBeforeCode: '',
          code1: 'BarcodeDetector',
          bodyMiddle: ' nativo con fallback en ',
          code2: 'zxing-wasm',
          bodyAfterCode: ' y proxy a Open Food Facts desplegado en Vercel.',
        },
        {
          id: 'cap-foto',
          tab: 'agregar',
          flow: 'foto',
          title: 'Foto del plato sin API key propia',
          bodyBeforeCode:
            'Flujo asistido por el chat de IA del propio usuario, con un parser estricto que valida la salida.',
        },
        {
          id: 'cap-veloz',
          tab: 'agregar',
          flow: '',
          title: 'Registro veloz',
          bodyBeforeCode:
            'Combos en un toque, comidas frecuentes y catálogo base USDA más alimentos argentinos, con semántica de sombra y materialización.',
        },
        {
          id: 'cap-progreso',
          tab: 'progreso',
          flow: '',
          title: 'Seguimiento real',
          bodyBeforeCode: 'Tendencia móvil de peso a 7 días y respaldo completo por exportación e importación JSON.',
        },
      ],
    },
    projects: {
      title: 'Proyectos',
      mstack: {
        kind: 'Open source, licencia MIT.',
        desc: 'Stack de 20 agent skills para Claude Code y T3 Code que estructura el ciclo completo de trabajo, de la spec al pull request.',
        flowLabel: 'Ciclo de trabajo de mstack',
        verifyLabel: 'verificación',
        featuresBefore:
          'Incluye loop de code review cross-model (Claude + Gemini), Council de 3 modelos, Design Studio, Security Council dual, gates por nivel de riesgo (',
        featuresMiddle: ' a ',
        featuresAfter:
          '), CI en GitHub Actions, tests en Pester y una página trampa de prompt-injection para pruebas de seguridad.',
        dogfood: 'Construido con su propio flujo: 44 PRs mergeados de 51 issues cerrados.',
      },
      sticker: {
        kind: 'App Android nativa.',
        beforeCode1:
          'Crea stickers estáticos y animados de WhatsApp a partir de imágenes, GIFs y videos. Construida con Expo SDK 58, React Native y TypeScript, integrando módulos nativos en Kotlin con el contrato ',
        code1: 'ContentProvider',
        middle: ' de WhatsApp y ',
        code2: 'libwebp',
        afterCode2: ' vendorizado para codificación WebP animada.',
      },
      taller: {
        title: 'API REST asíncrona',
        sub: 'Taller Mecánico',
        role: 'Tech lead en UTN, Programación III.',
        beforeCode1:
          'Backend en Python 3.12+, FastAPI, SQLAlchemy/SQLModel asyncio, Pydantic v2, PostgreSQL 16 y Alembic. Transiciones de estado transaccionales con ',
        code1: 'SELECT ... FOR UPDATE',
        middle: ', audit logs inmutables protegidos por triggers en PostgreSQL, autenticación JWT en cookies ',
        code2: 'HttpOnly',
        afterCode2: ', RBAC en base de datos y prevención explícita de consultas N+1.',
      },
      turnos: {
        title: 'Sistema de Turnos Odontológicos',
        role: 'Tech lead en UTN, Metodología I.',
        desc: 'Proyecto ejecutado con Spec-Driven Development (OpenSpec) y TDD estricto sobre un backend FastAPI (pytest) y un frontend React + TypeScript + Vite (Vitest).',
      },
      othersLabel: 'Otros repositorios:',
      others: {
        bookstoreName: 'Librería Web Full-Stack',
        bookstoreDesc: ', con despliegue en Docker y Nginx sobre Easypanel.',
        dbName: 'Capa de Datos Multi-Motor',
        dbDesc: ', implementación comparativa sobre PostgreSQL (PL/pgSQL), MongoDB y SQLite.',
      },
    },
    trajectory: {
      title: 'Trayectoria',
      eduTitle: 'Formación',
      edu: [
        {
          when: 'Ago 2025 – Jul 2027, en curso',
          title: 'Tecnicatura Universitaria en Programación, UTN Mendoza',
          note: 'Tech lead de facto en proyectos integradores de equipo.',
        },
        {
          when: '2024 – 2026',
          title: 'Full Stack Web Development, The Odin Project',
        },
      ],
      expTitle: 'Experiencia previa',
      exp: [
        {
          when: '2026 – presente',
          title: 'Repartidor independiente en PedidosYa',
          note: 'Gestión autónoma de operación diaria.',
        },
        {
          when: '2020 – 2025',
          title: 'Mantenimiento residencial autónomo',
          note: 'Diagnóstico práctico, trato directo con clientes y resolución independiente.',
        },
        {
          when: '2020 – 2021',
          title: 'Data Entry en sector salud',
          note: 'Carga y validación precisa de registros sensibles.',
        },
      ],
      langTitle: 'Idiomas',
      langs: [
        {
          title: 'Español',
          note: 'Nativo.',
        },
        {
          title: 'Inglés B2, Upper-Intermediate',
          note: 'Comprensión lectora y auditiva completa; escritura fluida para trabajo remoto asíncrono.',
        },
      ],
    },
    contact: {
      title: 'Contacto',
      lead: 'La vía más directa es el correo. También estoy en LinkedIn y GitHub.',
      copyBtn: 'Copiar correo',
      appLink: 'App Calorías en producción',
    },
    footer: {
      name: 'Matías Nicolás Limina Núñez',
      location: 'Mendoza, Argentina. Disponible para trabajo remoto.',
    },
  },
  en: {
    meta: {
      title: 'Matías Limina, AI-Native Full-Stack Developer',
      description:
        'Portfolio of Matías Limina: AI-Native Full-Stack Developer in Mendoza, Argentina. App Calorías in production, mstack, and full-stack projects.',
    },
    skip: 'Skip to content',
    srNewTab: ' (opens in a new tab)',
    rail: {
      brandLabel: 'Matías Limina, home',
      navLabel: 'Page contents',
      langLabel: 'Language',
      stops: {
        app: 'App Calorías',
        projects: 'Projects',
        background: 'Background',
        contact: 'Contact',
      },
    },
    ui: {
      conceal: 'Conceal',
      reveal: 'Reveal',
      copied: 'Email copied to clipboard.',
      copiedShort: 'Copied',
      copyFail: `Couldn’t copy. The email is ${URLS.email}.`,
      copyFailShort: 'Copy it by hand',
      veilLabel: 'Night veil',
      veilHint: 'Click anywhere on the veil or press Esc to reveal instantly.',
    },
    hero: {
      location: 'Mendoza, Argentina. Available for remote work.',
      role: 'AI-Native Full-Stack Developer',
      value:
        'Computer Programming student at UTN (expected graduation July 2027). I design architecture, specifications, and test suites; orchestrate AI coding agents (Claude Code / T3 Code) with multi-model review; and ship full-stack products in Python, PostgreSQL, TypeScript, and React.',
      cta: 'Open App Calorías',
      copyBtn: 'Copy email',
    },
    app: {
      title: 'App Calorías',
      status: 'In production',
      summary:
        'Offline-first personal PWA for calorie and macronutrient tracking built with zero backend: data stays on-device in IndexedDB with JSON export/import, designed to log meals in seconds on mobile.',
      privateNote: 'The code is private; the app can be verified in production.',
      controls: {
        tabsLabel: 'App Calorías screens',
        flowsLabel: 'Add flows',
        hoy: 'Today',
        agregar: 'Add',
        alimentos: 'Foods',
        progreso: '7-day trend',
        voz: 'Spanish voice',
        codigo: 'Barcode',
        foto: 'Plate photo',
        caption:
          'Interactive recreation of the live app, using data from a real screenshot. The Progress curve is illustrative. Live app UI in Spanish.',
      },
      sheetTitle: 'Technical sheet',
      stackLabel: 'Stack',
      stackValue: 'React 19, TypeScript, Vite, Tailwind CSS, Dexie / IndexedDB, Vercel (lightweight proxy), and Vitest.',
      engLabel: 'Engineering backing',
      engValue: '8 documented ADRs (Architecture Decision Records) and 48 Vitest test suites.',
      doesTitle: 'What it does',
      capabilities: [
        {
          id: 'cap-voz',
          tab: 'agregar',
          flow: 'voz',
          title: 'Natural Spanish voice and text',
          bodyBeforeCode:
            'A parser handles inclusion and exclusion rules (“con” / “sin”, with / without) and common household measures.',
        },
        {
          id: 'cap-codigo',
          tab: 'agregar',
          flow: 'codigo',
          title: 'Camera barcode scanner',
          bodyBeforeCode: 'Native ',
          code1: 'BarcodeDetector',
          bodyMiddle: ' with a ',
          code2: 'zxing-wasm',
          bodyAfterCode: ' fallback and an Open Food Facts proxy deployed on Vercel.',
        },
        {
          id: 'cap-foto',
          tab: 'agregar',
          flow: 'foto',
          title: 'Plate photo without an own API key',
          bodyBeforeCode:
            'An assisted flow through the user’s own AI chat, with a strict parser that validates the output.',
        },
        {
          id: 'cap-veloz',
          tab: 'agregar',
          flow: '',
          title: 'Fast logging',
          bodyBeforeCode:
            'One-tap combos, frequent meals, and a base USDA catalog plus Argentine foods, with shadow/materialization semantics.',
        },
        {
          id: 'cap-progreso',
          tab: 'progreso',
          flow: '',
          title: 'Real tracking',
          bodyBeforeCode: '7-day moving weight trend and full backup through JSON export and import.',
        },
      ],
    },
    projects: {
      title: 'Projects',
      mstack: {
        kind: 'Open source, MIT license.',
        desc: 'A stack of 20 agent skills for Claude Code and T3 Code that structures the full workflow, from spec to pull request.',
        flowLabel: 'mstack workflow',
        verifyLabel: 'verification',
        featuresBefore:
          'Features cross-model code review loops (Claude + Gemini), a 3-model Council, Design Studio, a dual Security Council, risk-based gates (',
        featuresMiddle: ' to ',
        featuresAfter:
          '), GitHub Actions CI, Pester tests, and a prompt-injection trap page for security testing.',
        dogfood: 'Dogfooded with its own workflow: 44 merged PRs across 51 closed issues.',
      },
      sticker: {
        kind: 'Native Android app.',
        beforeCode1:
          'Creates static and animated WhatsApp stickers from images, GIFs, and videos. Built with Expo SDK 58, React Native, and TypeScript, bridged to custom Kotlin native modules implementing WhatsApp’s ',
        code1: 'ContentProvider',
        middle: ' contract and vendored ',
        code2: 'libwebp',
        afterCode2: ' for animated WebP encoding.',
      },
      taller: {
        title: 'Async REST API',
        sub: 'Auto-Repair Workshop',
        role: 'Tech lead at UTN, Programming III.',
        beforeCode1:
          'Async backend with Python 3.12+, FastAPI, SQLAlchemy/SQLModel asyncio, Pydantic v2, PostgreSQL 16, and Alembic. Transactional state transitions using ',
        code1: 'SELECT ... FOR UPDATE',
        middle: ', trigger-protected immutable PostgreSQL audit logs, JWT auth in ',
        code2: 'HttpOnly',
        afterCode2: ' cookies, DB-backed RBAC, and explicit N+1 query prevention.',
      },
      turnos: {
        title: 'Dental Appointment System',
        role: 'Tech lead at UTN, Methodology I.',
        desc: 'Built with Spec-Driven Development (OpenSpec) and strict TDD across a FastAPI backend (pytest) and a React + TypeScript + Vite frontend (Vitest).',
      },
      othersLabel: 'Other repositories:',
      others: {
        bookstoreName: 'Full-Stack Web Bookstore',
        bookstoreDesc: ', deployed with Docker and Nginx on Easypanel.',
        dbName: 'Multi-Engine Data Layer',
        dbDesc: ', a comparative implementation over PostgreSQL (PL/pgSQL), MongoDB, and SQLite.',
      },
    },
    trajectory: {
      title: 'Background',
      eduTitle: 'Education',
      edu: [
        {
          when: 'Aug 2025 – Jul 2027, in progress',
          title: 'University Programming Degree (Tecnicatura), UTN Mendoza',
          note: 'De facto tech lead on team capstone projects.',
        },
        {
          when: '2024 – 2026',
          title: 'Full Stack Web Development, The Odin Project',
        },
      ],
      expTitle: 'Previous experience',
      exp: [
        {
          when: '2026 – present',
          title: 'Independent courier at PedidosYa',
          note: 'Self-managed daily operations.',
        },
        {
          when: '2020 – 2025',
          title: 'Independent residential maintenance',
          note: 'Hands-on diagnosis, direct client contact, and independent problem-solving.',
        },
        {
          when: '2020 – 2021',
          title: 'Data entry in the healthcare sector',
          note: 'Accurate entry and validation of sensitive records.',
        },
      ],
      langTitle: 'Languages',
      langs: [
        {
          title: 'Spanish',
          note: 'Native.',
        },
        {
          title: 'English B2, Upper-Intermediate',
          note: 'Full reading and listening comprehension; fluent writing for async remote work.',
        },
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'Email is the most direct way. I’m also on LinkedIn and GitHub.',
      copyBtn: 'Copy email',
      appLink: 'App Calorías in production',
    },
    footer: {
      name: 'Matías Nicolás Limina Núñez',
      location: 'Mendoza, Argentina. Available for remote work.',
    },
  },
};

export interface WeekDayBar {
  day: string;
  kcal: string;
  height?: number;
  isOver?: boolean;
  isToday?: boolean;
}

export const WEEK_DAYS: WeekDayBar[] = [
  { day: 'S', kcal: '-' },
  { day: 'D', kcal: '-' },
  { day: 'L', kcal: '1.973', height: 0.9 },
  { day: 'M', kcal: '1.790', height: 0.81 },
  { day: 'M', kcal: '2.288', height: 1, isOver: true },
  { day: 'J', kcal: '2.012', height: 0.91 },
  { day: 'V', kcal: '1.636', height: 0.74, isToday: true },
];

export interface MacroBar {
  label: string;
  pct: string;
  grams: string;
  colorVar: string;
  width: string;
}

export const MACROS: MacroBar[] = [
  { label: 'Proteínas', pct: '72%', grams: '115 / 160 g', colorVar: 'var(--cal-protein)', width: '72%' },
  { label: 'Grasas', pct: '89%', grams: '58,1 / 65 g', colorVar: 'var(--cal-fat)', width: '89%' },
  { label: 'Carbos', pct: '70%', grams: '154,7 / 220 g', colorVar: 'var(--cal-carbs)', width: '70%' },
];

export const TODAY_BREAKFAST = [
  { name: 'Pan blanco', amount: '85 g', kcal: '190', p: 'P 23', g: 'G 4,1', c: 'C 9,3' },
  { name: 'Azúcar', amount: '20 g', kcal: '80', p: 'P 0', g: 'G 0', c: 'C 20' },
] as const;

export const COMBOS = [
  { name: 'Desayuno pan y mermelada', meta: '3 ítems', kcal: '313 kcal' },
  { name: 'Prote + banana', meta: '3 ítems', kcal: '276 kcal' },
] as const;

export const FREQUENTS = [
  { name: 'Empanada de carne', amount: '67 g', kcal: '223 kcal' },
  { name: 'Pan blanco', amount: '85 g', kcal: '190 kcal' },
  { name: 'Cafe', amount: '30 g', kcal: '9 kcal' },
] as const;

export const VOICE_PARSED = [
  { name: 'Huevo', qty: '2 unidades', rule: 'incluido', excluded: false },
  { name: 'Pan blanco', qty: '1 porción', rule: 'con', excluded: false },
  { name: 'Manteca', qty: 'no se agrega', rule: 'sin', excluded: true },
] as const;

export interface FoodItem {
  name: string;
  brand?: string;
  kcal: string;
  p: string;
  g: string;
  c: string;
  split: { v: number; c: string }[];
}

export const FOOD_CATALOG: FoodItem[] = [
  { name: 'Azúcar', kcal: '400', p: '0', g: '0', c: '100', split: [{ v: 100, c: 'var(--cal-carbs)' }] },
  {
    name: 'Banana',
    kcal: '89',
    p: '1,1',
    g: '0,3',
    c: '22,8',
    split: [
      { v: 1.1, c: 'var(--cal-protein)' },
      { v: 0.3, c: 'var(--cal-fat)' },
      { v: 22.8, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Cafe',
    kcal: '30',
    p: '15',
    g: '13',
    c: '1,2',
    split: [
      { v: 15, c: 'var(--cal-protein)' },
      { v: 13, c: 'var(--cal-fat)' },
      { v: 1.2, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Carrot cake',
    kcal: '321',
    p: '4,6',
    g: '13,3',
    c: '20,1',
    split: [
      { v: 4.6, c: 'var(--cal-protein)' },
      { v: 13.3, c: 'var(--cal-fat)' },
      { v: 20.1, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Cerveza',
    kcal: '43',
    p: '0,5',
    g: '0',
    c: '3,6',
    split: [
      { v: 0.5, c: 'var(--cal-protein)' },
      { v: 3.6, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Chocolinas Original',
    brand: 'Bagley',
    kcal: '453',
    p: '8,9',
    g: '17',
    c: '66',
    split: [
      { v: 8.9, c: 'var(--cal-protein)' },
      { v: 17, c: 'var(--cal-fat)' },
      { v: 66, c: 'var(--cal-carbs)' },
    ],
  },
  {
    name: 'Empanada de carne',
    kcal: '333',
    p: '12,1',
    g: '19,2',
    c: '27,4',
    split: [
      { v: 12.1, c: 'var(--cal-protein)' },
      { v: 19.2, c: 'var(--cal-fat)' },
      { v: 27.4, c: 'var(--cal-carbs)' },
    ],
  },
];
