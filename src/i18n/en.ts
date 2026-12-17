import { METRICS } from '../data/metrics';
import type { Messages } from './types';

export const en = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio of Matías Limina, Junior AI Engineer. App Calorías in production and mstack, a multi-agent workflow. Mendoza, Argentina, remote.',
  'skiplink': 'Skip to content',
  'nav.label': 'Sections',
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
  'nav.calorias': 'App Calorías',
  'cal.status': 'In production on Vercel',
  'cal.summary':
    'Offline-first personal PWA for calorie and macronutrient tracking built with zero backend: data stays on-device in IndexedDB with JSON export and import, designed to log meals in seconds on mobile.',
  'cal.open': 'Open App Calorías',
  'cal.privateNote': 'The code is private; the app can be verified in production.',
  'cal.controls.tabsLabel': 'App Calorías screens',
  'cal.controls.flowsLabel': 'Add flows',
  'cal.controls.hoy': 'Today',
  'cal.controls.agregar': 'Add',
  'cal.controls.alimentos': 'Foods',
  'cal.controls.progreso': '7-day trend',
  'cal.controls.voz': 'Spanish voice',
  'cal.controls.codigo': 'Barcode',
  'cal.controls.foto': 'Plate photo',
  'cal.controls.caption':
    'Interactive recreation of the live app using data from a real production capture. The Progress curve is illustrative. The live app UI is in Spanish.',
  'cal.doesTitle': 'What it does',
  'cal.cap.voz.title': 'Natural Spanish voice',
  'cal.cap.voz.body':
    'A parser handles inclusion and exclusion rules (“con” / “sin”, with / without) and common household measures.',
  'cal.cap.codigo.title': 'Barcode scanner',
  'cal.cap.codigo.before': 'Native ',
  'cal.cap.codigo.middle': ' with a ',
  'cal.cap.codigo.after': ' fallback and an Open Food Facts proxy deployed on Vercel.',
  'cal.cap.foto.title': 'Plate photo without an own API key',
  'cal.cap.foto.body':
    'An assisted flow through the user’s own AI chat, with a strict parser that validates the output.',
  'cal.cap.veloz.title': 'Fast logging',
  'cal.cap.veloz.body':
    'One-tap combos, frequent meals, and a base USDA catalog plus Argentine foods, with shadow and materialization semantics.',
  'cal.cap.progreso.title': 'Real tracking',
  'cal.cap.progreso.body': '7-day moving weight trend and full backup through JSON export and import.',
} as const satisfies Messages;
