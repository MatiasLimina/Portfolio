import { METRICS } from '../data/metrics';
import type { Messages } from './types';

export const es = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio de Matías Limina, Junior AI Engineer. App Calorías en producción y mstack, workflow multi-agente. Mendoza, Argentina, remoto.',
  'skiplink': 'Saltar al contenido',
  'nav.label': 'Secciones',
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
} as const satisfies Messages;
