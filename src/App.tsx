import { Analytics } from '@vercel/analytics/react';
import { createContext, useContext } from 'react';
import { AppCaloriasSection } from './components/AppCaloriasSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ConcealmentVeil } from './components/ConcealmentVeil';
import { ContactSection } from './components/ContactSection';
import { EvernightDefs } from './components/EvernightDefs';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MstackSection } from './components/MstackSection';
import { NightVanillaDefs } from './components/NightVanillaDefs';
import { ProjectsSection } from './components/ProjectsSection';
import { useConcealment } from './hooks/useConcealment';
import { useCopyEmail } from './hooks/useCopyEmail';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import type { Lang } from './i18n/types';

export type BuildMode = 'development' | 'preview' | 'production';

export interface AppProps {
  readonly buildMode?: BuildMode;
  readonly initialLang?: Lang;
}

const BuildModeContext = createContext<BuildMode>('production');

export function useBuildMode(): BuildMode {
  return useContext(BuildModeContext);
}

function PortfolioContent() {
  const { messages } = useLanguage();
  const concealment = useConcealment();
  const copyEmail = useCopyEmail();

  return (
    <>
      <EvernightDefs />
      <NightVanillaDefs />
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

        <div className="sr-only" id="copy-status" role="status" aria-live="polite" aria-atomic="true">
          {copyEmail.announcement}
        </div>

        <Header onReplay={concealment.replay} />

        <main id="main" ref={concealment.refs.mainRef} tabIndex={-1}>
          <HeroSection
            heroSealRef={concealment.refs.heroSealRef}
            copyFeedback={copyEmail.feedbackSource === 'hero' ? copyEmail.feedbackMessage : ''}
            onCopyEmail={() => {
              void copyEmail.copy('hero');
            }}
          />
          <AppCaloriasSection />
          <MstackSection />
          <ProjectsSection />
          <CapabilitiesSection />
          <ContactSection
            copyFeedback={copyEmail.feedbackSource === 'contact' ? copyEmail.feedbackMessage : ''}
            onCopyEmail={() => {
              void copyEmail.copy('contact');
            }}
          />
        </main>

        <Footer />
      </div>
    </>
  );
}

export function App({ buildMode = __BUILD_MODE__, initialLang }: AppProps) {
  return (
    <BuildModeContext.Provider value={buildMode}>
      <LanguageProvider initialLang={initialLang}>
        <PortfolioContent />
      </LanguageProvider>
      {buildMode === 'production' && <Analytics mode="production" />}
    </BuildModeContext.Provider>
  );
}

export default App;
