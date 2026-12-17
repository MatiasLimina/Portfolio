import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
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
