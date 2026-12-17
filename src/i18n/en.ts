import { METRICS } from '../data/metrics';
import type { Messages } from './types';

export const en = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio of Matías Limina, Junior AI Engineer. App Calorías in production and mstack, a multi-agent workflow. Mendoza, Argentina, remote.',
  'skiplink': 'Skip to content',
  'nav.label': 'Sections',
  'nav.skills': 'Capabilities',
  'lang.label': 'Language',
  'hero.baseLabel': 'Based in',
  'hero.base': 'Mendoza, Argentina (UTC−3)',
  'hero.modeLabel': 'Work mode',
  'hero.mode': 'Remote',
  'hero.langLabel': 'Languages',
  'hero.langs': 'Native Spanish, English B2',
  'hero.fullLabel': 'Full name',
  'hero.role': 'Junior AI Engineer',
  'hero.stack': 'Python/FastAPI, PostgreSQL, TypeScript/React and multi-agent workflows.',
  'hero.proof': `In production today: App Calorías (${METRICS.appCalorias.testFiles} test files and ${METRICS.appCalorias.adrs} ADRs), built with mstack (${METRICS.mstack.mergedPrs} merged PRs across ${METRICS.mstack.closedIssues} closed issues and ${METRICS.mstack.skills} skills).`,
  'hero.live': 'App Calorías, live',
  'a11y.newtab': '(opens in a new tab)',
  'cap.title': 'Capabilities',
  'cap.a1T': 'Agentic engineering and quality',
  'cap.a1':
    'Multi-agent workflows (mstack), SDD with OpenSpec, TDD with Vitest and pytest, ADRs and domain glossaries, cross-model review, headless E2E verification, and CI with GitHub Actions.',
  'cap.a2T': 'Backend and data',
  'cap.a2Pre':
    'Python 3.12+, FastAPI, async SQLModel/SQLAlchemy, Pydantic v2, PostgreSQL 16, and Alembic. Transactional concurrency with ',
  'cap.a2Post': ', database audit triggers, and HttpOnly JWT + RBAC.',
  'cap.a3T': 'Frontend and deployment',
  'cap.a3':
    'TypeScript, React 19, Vite, and Tailwind CSS v4. Expo / React Native with Kotlin native modules, local-first PWA with Dexie/IndexedDB, Spanish voice input, ZXing WASM, and hand-built SVG charts. Docker, Nginx, Vercel, and Easypanel.',
  'edu.title': 'Education',
  'edu.utn': 'UTN, Associate Degree in Programming',
  'edu.utnWhen': 'Expected graduation: July 2027',
  'edu.odin': 'The Odin Project, Full Stack',
  'edu.expT': 'Prior experience',
  'edu.exp':
    'Independent residential maintenance (2020–2025), healthcare data entry (2020–2021), and independent delivery (2026–present).',
  'edu.langT': 'Languages',
  'edu.lang': 'Native Spanish and English B2',
} as const satisfies Messages;
