import { METRICS } from '../data/metrics';
import type { Messages } from './types';

export const en = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio of Matías Limina, Junior AI Engineer. App Calorías in production and mstack, a multi-agent workflow. Mendoza, Argentina, remote.',
  'skiplink': 'Skip to content',
  'nav.label': 'Sections',
  'nav.projects': 'Projects',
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
} as const satisfies Messages;
