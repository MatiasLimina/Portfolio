import { METRICS } from '../data/metrics';
import { PORTFOLIO_EMAIL } from '../data/urls';
import type { Messages } from './types';

export const en = {
  'doc.title': 'Matías Limina, Junior AI Engineer',
  'doc.description':
    'Portfolio of Matías Limina, Junior AI Engineer. App Calorías in production and mstack, a multi-agent workflow. Mendoza, Argentina, remote.',
  'skiplink': 'Skip to content',
  'nav.label': 'Sections',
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
  'copy.btn': 'Copy email',
  'copy.ok': 'Email copied to the clipboard',
  'copy.fail': `Could not copy. The email is ${PORTFOLIO_EMAIL}`,
  'cv.download': 'Download CV',
  'contact.title': 'Contact',
  'contact.lead':
    'Open to Junior AI Engineer and full-stack roles, remote. Email is the fastest way to reach me.',
  'contact.app': 'App Calorías in production',
} as const satisfies Messages;
