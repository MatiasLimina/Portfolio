import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/portfolio.css';
import './styles/concealment.css';
import './styles/app-calorias.css';
import './styles/app-calorias-interactive.css';
import './styles/how-its-made.css';
import './styles/mstack.css';
import './styles/projects.css';
import './styles/capabilities.css';
import './styles/contact.css';
import './styles/night-vanilla.css';

import { StrictMode, startTransition } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { resolveInitialLang } from './i18n/LanguageContext';
import { resolveConcealmentPolicy } from './lib/concealmentPolicy';

const rootEl = document.getElementById('root')!;
const appTree = (
  <StrictMode>
    <App />
  </StrictMode>
);

const ssrLang = rootEl.getAttribute('data-ssr-lang');
const canHydrate =
  rootEl.hasChildNodes() &&
  ssrLang === resolveInitialLang() &&
  !resolveConcealmentPolicy().shouldConceal;

if (canHydrate) {
  startTransition(() => {
    hydrateRoot(rootEl, appTree);
  });
} else {
  createRoot(rootEl).render(appTree);
}
