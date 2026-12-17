import { METRICS } from '../data/metrics';
import type { Messages } from './types';

export const es = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio de Matías Limina, Junior AI Engineer. App Calorías en producción y mstack, workflow multi-agente. Mendoza, Argentina, remoto.',
  'og.locale': 'es_AR',
  'og.imageAlt':
    'Matías Limina, Junior AI Engineer. App Calorías en producción y mstack, sobre fondo índigo Evernight con sello eclipse carmesí.',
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
} as const satisfies Messages;
