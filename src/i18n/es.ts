import { METRICS } from '../data/metrics';
import type { Messages } from './types';

export const es = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio de Matías Limina, Junior AI Engineer. App Calorías en producción y mstack, workflow multi-agente. Mendoza, Argentina, remoto.',
  'skiplink': 'Saltar al contenido',
  'nav.label': 'Secciones',
  'nav.projects': 'Proyectos',
  'lang.label': 'Idioma',
  'hero.baseLabel': 'Base',
  'hero.base': 'Mendoza, Argentina (UTC−3)',
  'hero.modeLabel': 'Modalidad',
  'hero.mode': 'Remoto',
  'hero.langLabel': 'Idiomas',
  'hero.langs': 'Español nativo, inglés B2',
  'hero.fullLabel': 'Nombre completo',
  'hero.role': 'Junior AI Engineer',
  'hero.stack': 'Python/FastAPI, PostgreSQL, TypeScript/React y workflows multi-agente.',
  'hero.proof': `Hoy en producción: App Calorías (${METRICS.appCalorias.testFiles} archivos de tests y ${METRICS.appCalorias.adrs} ADRs), construida con mstack (${METRICS.mstack.mergedPrs} PRs mergeados de ${METRICS.mstack.closedIssues} issues y ${METRICS.mstack.skills} skills).`,
  'hero.live': 'App Calorías en vivo',
  'a11y.newtab': '(abre en una pestaña nueva)',
  'projects.title': 'Proyectos',
  'projects.repo': 'Ver repositorio',
  'projects.sticker.meta': 'App Android nativa',
  'projects.sticker.descPre':
    'Crea stickers estáticos y animados de WhatsApp a partir de imágenes, GIFs y videos. Construida con Expo, React Native y TypeScript, integrando módulos nativos en Kotlin para el contrato ',
  'projects.sticker.descMid': ' de WhatsApp y ',
  'projects.sticker.descPost': ' vendorizado para codificación WebP animada.',
  'projects.turnos.title': 'Sistema de Turnos Odontológicos',
  'projects.turnos.role': 'Tech Lead en UTN',
  'projects.turnos.descPre':
    'Ejecutado con Spec-Driven Development (OpenSpec) y TDD estricto sobre un backend FastAPI (',
  'projects.turnos.descMid': ') y un frontend React, TypeScript y Vite (',
  'projects.turnos.descPost': ').',
  'projects.libreria.title': 'Librería Web Full-Stack',
  'projects.libreria.desc':
    'Aplicación web full-stack con FastAPI, PostgreSQL y Alembic, empaquetada con Docker y Nginx y desplegada en Easypanel.',
  'projects.taller.lead': 'También en backend: ',
  'projects.taller.title': 'Taller Mecánico',
  'projects.taller.descPre':
    ' (Tech Lead en UTN): API REST asíncrona en Python y FastAPI sobre PostgreSQL con ',
  'projects.taller.descMid': ', triggers de auditoría y JWT en cookies ',
  'projects.taller.descPost': ' con RBAC.',
} as const satisfies Messages;
