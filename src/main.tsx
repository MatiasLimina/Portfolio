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

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// After load, lift content-visibility on mid-page sections during idle time so scrolling into them never pays a first render.
function warmScrollSections(): void {
  const run = () => document.documentElement.classList.add('cv-ready');
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(run, { timeout: 1200 });
  } else {
    window.setTimeout(run, 300);
  }
}

if (document.readyState === 'complete') {
  warmScrollSections();
} else {
  window.addEventListener('load', warmScrollSections, { once: true });
}
