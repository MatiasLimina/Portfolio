import { createContext, useContext } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { EvernightDefs } from './components/EvernightDefs';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

export type BuildMode = 'development' | 'preview' | 'production';

export interface AppProps {
  readonly buildMode?: BuildMode;
}

const BuildModeContext = createContext<BuildMode>('production');

export function useBuildMode(): BuildMode {
  return useContext(BuildModeContext);
}

function PortfolioContent() {
  const { messages } = useLanguage();

  return (
    <>
      <EvernightDefs />

      <a className="skiplink" href="#main">
        {messages['skiplink']}
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ProjectsSection />
        <CapabilitiesSection />
      </main>
    </>
  );
}

export function App({ buildMode = __BUILD_MODE__ }: AppProps) {
  return (
    <BuildModeContext.Provider value={buildMode}>
      <LanguageProvider>
        <PortfolioContent />
      </LanguageProvider>
    </BuildModeContext.Provider>
  );
}

export default App;
