import { createContext, useContext } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ConcealmentVeil } from './components/ConcealmentVeil';
import { EvernightDefs } from './components/EvernightDefs';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { useConcealment } from './hooks/useConcealment';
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
  const concealment = useConcealment();

  return (
    <>
      <EvernightDefs />
      <ConcealmentVeil concealment={concealment} />

      {/* Región aria-live fuera del subárbol inert para anunciar movimiento reducido. */}
      <div id="replay-note" className="sr-only" role="status" aria-live="polite">
        {concealment.replayNotice}
      </div>

      <div
        className="page-inert-root"
        inert={concealment.isConcealing ? true : undefined}
      >
        <a className="skiplink" href="#main">
          {messages['skiplink']}
        </a>

        <Header onReplay={concealment.replay} />

        <main id="main" ref={concealment.refs.mainRef} tabIndex={-1}>
          <HeroSection heroSealRef={concealment.refs.heroSealRef} />
          <ProjectsSection />
          <CapabilitiesSection />
        </main>
      </div>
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
