import { METRICS } from '../data/metrics';
import { PORTFOLIO_EMAIL } from '../data/urls';
import type { Messages } from './types';

export const en = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio of Matías Limina, Junior AI Engineer. App Calorías in production and mstack, a multi-agent workflow. Mendoza, Argentina, remote.',
  'og.locale': 'en_US',
  'og.imageAlt':
    'Matías Limina, Junior AI Engineer. App Calorías in production and mstack, on an Evernight indigo canvas with a crimson eclipse seal.',
  'skiplink': 'Skip to content',
  'c.skip': 'Skip',
  'c.replay': 'Replay reveal',
  'c.gentle': 'Reduced motion is on: the reveal plays as a short fade.',
  'nav.label': 'Sections',
  'nav.mstack': 'mstack',
  'nav.projects': 'Projects',
  'nav.skills': 'Capabilities',
  'nav.contact': 'Contact',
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
  'projects.title': 'Projects',
  'projects.repo': 'View repository',
  'projects.sticker.meta': 'Native Android app',
  'projects.sticker.descPre':
    'Creates static and animated WhatsApp stickers from images, GIFs, and videos. Built with Expo, React Native, and TypeScript, bridged to Kotlin native modules for WhatsApp’s ',
  'projects.sticker.descMid': ' contract and vendored ',
  'projects.sticker.descPost': ' for animated WebP encoding.',
  'projects.turnos.title': 'Dental Appointment System',
  'projects.turnos.role': 'Tech Lead at UTN',
  'projects.turnos.descPre':
    'Built with Spec-Driven Development (OpenSpec) and strict TDD across a FastAPI backend (',
  'projects.turnos.descMid': ') and a React, TypeScript, and Vite frontend (',
  'projects.turnos.descPost': ').',
  'projects.libreria.title': 'Full-Stack Web Bookstore',
  'projects.libreria.desc':
    'Full-stack web application built with FastAPI, PostgreSQL, and Alembic, packaged with Docker and Nginx and deployed on Easypanel.',
  'projects.taller.lead': 'Also on backend: ',
  'projects.taller.title': 'Mechanic Workshop',
  'projects.taller.descPre':
    ' (Tech Lead at UTN): async Python and FastAPI REST API on PostgreSQL with ',
  'projects.taller.descMid': ', audit triggers, and ',
  'projects.taller.descPost': ' JWT with RBAC.',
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
  'copy.btn': 'Copy email',
  'copy.ok': 'Email copied to the clipboard',
  'copy.fail': `Could not copy. The email is ${PORTFOLIO_EMAIL}`,
  'cv.download': 'Download CV',
  'contact.title': 'Contact',
  'contact.lead':
    'Open to Junior AI Engineer and full-stack roles, remote. Email is the fastest way to reach me.',
  'contact.app': 'App Calorías in production',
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
  'cal.builtWithMstack': 'Built with mstack',
  'mstack.meta': 'Open source, MIT',
  'mstack.lead':
    'Multi-agent engineering workflow for Claude Code and T3 Code: takes every change from spec to tickets, TDD, verification and PR.',
  'mstack.attribution':
    'Most skills are adapted from public stacks, with credit to their authors. On top of that base I built original pieces to control quality and risk:',
  'mstack.metrics.label': 'mstack metrics',
  'mstack.metrics.prs': 'merged PRs',
  'mstack.metrics.issues': 'closed issues',
  'mstack.metrics.skills': 'skills',
  'mstack.repo': 'View repository on GitHub',
  'mstack.orig.title': 'Original contributions',
  'mstack.orig.cross.title': 'Cross-model review',
  'mstack.orig.cross.body':
    'Review loop across independent providers (Claude + Gemini) until both models agree on the diff.',
  'mstack.orig.council.title': 'Multi-model councils',
  'mstack.orig.council.body':
    'Three-model Council across different providers and a dedicated Security Council for sensitive decisions and changes.',
  'mstack.orig.gates.title': 'Risk-based governance gates',
  'mstack.orig.gates.body':
    'Four-tier governance (LOW to CRITICAL) that scales required review with the risk of the domain.',
  'mstack.orig.dogfood.title': 'Built with its own workflow',
  'mstack.orig.dogfood.body':
    'mstack is designed, tested, reviewed and merged using its own rules end to end.',
  'mstack.flow.cap': 'Every change moves through the same five phases.',
  'mstack.flow.verify': 'verify',
  'mstack.flow.aria':
    'Five-phase orbit, from new moon to full moon: spec, tickets, TDD, verify and PR',
  'mstack.gov.label': 'Risk-based governance',
  'mstack.gov.aria':
    'Four-tier governance risk scale, from lightest to heaviest review: LOW, MEDIUM, HIGH and CRITICAL',
} as const satisfies Messages;
