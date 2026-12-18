import { renderToString } from 'react-dom/server';
import { App, type BuildMode } from './App';
import { AppCaloriasPhone } from './components/AppCaloriasPhone';
import type { PhoneAddFlow, PhoneTab } from './data/appCaloriasCapture';
import { LanguageProvider } from './i18n/LanguageContext';
import type { Lang } from './i18n/types';

export function renderPortfolioHtml(lang: Lang, buildMode: BuildMode): string {
  return renderToString(<App initialLang={lang} buildMode={buildMode} />);
}

const noopSelect = () => {};

export function renderPhoneViewHtml(tab: PhoneTab, flow: PhoneAddFlow = ''): string {
  return renderToString(
    <LanguageProvider initialLang="es">
      <AppCaloriasPhone activeTab={tab} activeFlow={flow} onSelect={noopSelect} />
    </LanguageProvider>,
  );
}
