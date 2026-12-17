import { METRICS } from '../data/metrics';
import { PORTFOLIO_EMAIL } from '../data/urls';
import type { Messages } from './types';

export const es = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio de Matías Limina, Junior AI Engineer. App Calorías en producción y mstack, workflow multi-agente. Mendoza, Argentina, remoto.',
  'og.locale': 'es_AR',
  'og.imageAlt':
    'Matías Limina, Junior AI Engineer. App Calorías en producción y mstack, sobre fondo índigo Evernight con sello eclipse carmesí.',
  'skiplink': 'Saltar al contenido',
  'c.skip': 'Saltar',
  'c.replay': 'Repetir revelación',
  'c.gentle': 'Movimiento reducido activo: la revelación se reproduce como un fundido breve.',
  'nav.label': 'Secciones',
  'nav.mstack': 'mstack',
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
  'nav.calorias': 'App Calorías',
  'cal.status': 'En producción en Vercel',
  'cal.summary':
    'PWA personal offline-first de seguimiento calórico y macronutrientes construida sin backend: los datos viven en el dispositivo con IndexedDB y se exportan e importan en JSON. Diseñada para registrar comidas en segundos desde el teléfono.',
  'cal.open': 'Abrir App Calorías',
  'cal.privateNote': 'El código es privado; la app se puede verificar en producción.',
  'cal.controls.tabsLabel': 'Pantallas de App Calorías',
  'cal.controls.flowsLabel': 'Flujos de Agregar',
  'cal.controls.hoy': 'Hoy',
  'cal.controls.agregar': 'Agregar',
  'cal.controls.alimentos': 'Alimentos',
  'cal.controls.progreso': 'Tendencia 7d',
  'cal.controls.voz': 'Voz ES',
  'cal.controls.codigo': 'Código de barras',
  'cal.controls.foto': 'Foto del plato',
  'cal.controls.caption':
    'Recreación interactiva de la app en producción, con los datos de una captura real. La curva de Progreso es ilustrativa.',
  'cal.doesTitle': 'Qué hace',
  'cal.cap.voz.title': 'Voz natural en español',
  'cal.cap.voz.body':
    'Un parser interpreta reglas de inclusión y exclusión (“con” / “sin”) y medidas caseras habituales.',
  'cal.cap.codigo.title': 'Escáner de códigos de barras',
  'cal.cap.codigo.before': 'Lectura con ',
  'cal.cap.codigo.middle': ' nativo, fallback en ',
  'cal.cap.codigo.after': ' y proxy a Open Food Facts desplegado en Vercel.',
  'cal.cap.foto.title': 'Foto del plato sin API key propia',
  'cal.cap.foto.body':
    'Flujo asistido por el chat de IA del propio usuario, con un parser estricto que valida la salida.',
  'cal.cap.veloz.title': 'Registro veloz',
  'cal.cap.veloz.body':
    'Combos en un toque, comidas frecuentes y catálogo base USDA más alimentos argentinos, con semántica de sombra y materialización.',
  'cal.cap.progreso.title': 'Seguimiento real',
  'cal.cap.progreso.body':
    'Tendencia móvil de peso a 7 días y respaldo completo por exportación e importación JSON.',
  'cal.builtWithMstack': 'Construida con mstack',
  'mstack.meta': 'Open source, MIT',
  'mstack.lead':
    'Workflow de ingeniería multi-agente para Claude Code y T3 Code: lleva cada cambio desde la spec hasta los tickets, TDD, verificación y PR.',
  'mstack.attribution':
    'La mayoría de las skills son adaptadas de stacks públicos, con crédito a sus autores. Sobre esa base construí piezas propias para controlar calidad y riesgo:',
  'mstack.metrics.label': 'Cifras de mstack',
  'mstack.metrics.prs': 'PRs mergeados',
  'mstack.metrics.issues': 'issues cerrados',
  'mstack.metrics.skills': 'skills',
  'mstack.repo': 'Ver repositorio en GitHub',
  'mstack.orig.title': 'Aportes propios',
  'mstack.orig.cross.title': 'Revisión cross-model',
  'mstack.orig.cross.body':
    'Loop de revisión entre proveedores distintos (Claude + Gemini) hasta llegar a acuerdo sobre el diff.',
  'mstack.orig.council.title': 'Councils multi-modelo',
  'mstack.orig.council.body':
    'Council de tres modelos de proveedores distintos y Security Council dedicado para decisiones y cambios sensibles.',
  'mstack.orig.gates.title': 'Gates por riesgo',
  'mstack.orig.gates.body':
    'Governance de cuatro niveles (LOW a CRITICAL) que escala las revisiones según el impacto del dominio.',
  'mstack.orig.dogfood.title': 'Construido con su propio workflow',
  'mstack.orig.dogfood.body':
    'mstack se diseña, testea, revisa y mergea aplicando sus propias reglas de punta a punta.',
  'mstack.flow.cap': 'Cada cambio recorre las mismas cinco fases.',
  'mstack.flow.verify': 'verificación',
  'mstack.flow.aria':
    'Órbita de cinco fases, de luna nueva a luna llena: spec, tickets, TDD, verificación y PR',
  'mstack.gov.label': 'Governance por riesgo',
  'mstack.gov.aria':
    'Escala de governance de cuatro niveles de riesgo, de menor a mayor revisión: LOW, MEDIUM, HIGH y CRITICAL',
} as const satisfies Messages;
