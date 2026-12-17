import { METRICS } from '../data/metrics';
import { PORTFOLIO_EMAIL } from '../data/urls';
import type { Messages } from './types';

export const es = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio de Matías Limina, Junior AI Engineer. App Calorías en producción y mstack, workflow multi-agente. Mendoza, Argentina, remoto.',
  'skiplink': 'Saltar al contenido',
  'c.skip': 'Saltar',
  'c.replay': 'Repetir revelación',
  'c.gentle': 'Movimiento reducido activo: la revelación se reproduce como un fundido breve.',
  'nav.label': 'Secciones',
  'nav.projects': 'Proyectos',
  'nav.skills': 'Capacidades',
  'nav.contact': 'Contacto',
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
  'cap.title': 'Capacidades',
  'cap.a1T': 'Ingeniería agéntica y calidad',
  'cap.a1':
    'Workflows multi-agente (mstack), SDD con OpenSpec, TDD con Vitest y pytest, ADRs y glosarios de dominio, revisión cross-model, verificación E2E headless y CI con GitHub Actions.',
  'cap.a2T': 'Backend y datos',
  'cap.a2Pre':
    'Python 3.12+, FastAPI, SQLModel/SQLAlchemy async, Pydantic v2, PostgreSQL 16 y Alembic. Concurrencia transaccional con ',
  'cap.a2Post': ', triggers de auditoría en base de datos y JWT HttpOnly + RBAC.',
  'cap.a3T': 'Frontend y despliegue',
  'cap.a3':
    'TypeScript, React 19, Vite y Tailwind CSS v4. Expo / React Native con módulos nativos en Kotlin, PWA local-first con Dexie/IndexedDB, voz en español, ZXing WASM y gráficos SVG propios. Docker, Nginx, Vercel y Easypanel.',
  'edu.title': 'Formación',
  'edu.utn': 'UTN, Tecnicatura Universitaria en Programación',
  'edu.utnWhen': 'Graduación estimada en julio de 2027',
  'edu.odin': 'The Odin Project, Full Stack',
  'edu.expT': 'Experiencia previa',
  'edu.exp':
    'Mantenimiento residencial autónomo (2020–2025), data entry en sector salud (2020–2021) y reparto independiente (2026–presente).',
  'edu.langT': 'Idiomas',
  'edu.lang': 'Español nativo e inglés B2',
  'copy.btn': 'Copiar email',
  'copy.ok': 'Email copiado al portapapeles',
  'copy.fail': `No se pudo copiar. El email es ${PORTFOLIO_EMAIL}`,
  'cv.download': 'Descargar CV (inglés)',
  'contact.title': 'Contacto',
  'contact.lead':
    'Abierto a posiciones Junior AI Engineer y full-stack, en remoto. El email es la vía más rápida.',
  'contact.app': 'App Calorías en producción',
} as const satisfies Messages;
