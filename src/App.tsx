import { AppCaloriasSection } from './components/AppCaloriasSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ConcealmentVeil } from './components/ConcealmentVeil';
import { ContactSection } from './components/ContactSection';
import { EvernightDefs } from './components/EvernightDefs';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { useConcealment } from './hooks/useConcealment';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

function PortfolioContent() {
  const { messages } = useLanguage();
  const concealment = useConcealment();

  return (
    <>
      <EvernightDefs />
      <ConcealmentVeil concealment={concealment} />

      {/* Región aria-live fuera del subárbol inert para garantizar lectura bajo reduced-motion. */}
      <div id="replay-note" className="sr-only" role="status" aria-live="polite">
        {concealment.replayNotice}
      </div>

      <div
        ref={concealment.refs.inertRootRef}
        className="page-inert-root"
        inert={concealment.isConcealing ? true : undefined}
      >
        <a className="skiplink" href="#main">
          {messages['skiplink']}
        </a>

        <Header onReplay={concealment.replay} />

        <main id="main" ref={concealment.refs.mainRef} tabIndex={-1}>
          <HeroSection heroSealRef={concealment.refs.heroSealRef} />
          <AppCaloriasSection />
          <ProjectsSection />
          <CapabilitiesSection />
          <ContactSection />
        </main>

        <Footer replayNotice={concealment.replayNotice} onReplay={concealment.replay} />
      </div>
    </>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}

export default App;
