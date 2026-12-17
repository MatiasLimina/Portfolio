import { METRICS } from '../data/metrics';
import { PORTFOLIO_EMAIL } from '../data/urls';
import type { Messages } from './types';

export const es = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio de Matías Limina, Junior AI Engineer. App Calorías en producción y mstack, workflow multi-agente. Mendoza, Argentina, remoto.',
  'skiplink': 'Saltar al contenido',
  'nav.label': 'Secciones',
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
  'copy.btn': 'Copiar email',
  'copy.ok': 'Email copiado al portapapeles',
  'copy.fail': `No se pudo copiar. El email es ${PORTFOLIO_EMAIL}`,
  'cv.download': 'Descargar CV (inglés)',
  'contact.title': 'Contacto',
  'contact.lead':
    'Abierto a posiciones Junior AI Engineer y full-stack, en remoto. El email es la vía más rápida.',
  'contact.app': 'App Calorías en producción',
} as const satisfies Messages;
