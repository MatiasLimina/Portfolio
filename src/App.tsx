import { createContext, useContext } from 'react';
import { ContactSection } from './components/ContactSection';
import { EvernightDefs } from './components/EvernightDefs';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { useCopyEmail } from './hooks/useCopyEmail';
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
  const copyEmail = useCopyEmail();

  return (
    <>
      <EvernightDefs />

      <a className="skiplink" href="#main">
        {messages['skiplink']}
      </a>

      <div className="sr-only" id="copy-status" role="status" aria-live="polite" aria-atomic="true">
        {copyEmail.announcement}
      </div>

      <Header />

      <main id="main" tabIndex={-1}>
        <HeroSection
          copyFeedback={copyEmail.feedbackSource === 'hero' ? copyEmail.feedbackMessage : ''}
          onCopyEmail={() => {
            void copyEmail.copy('hero');
          }}
        />
        <ContactSection
          copyFeedback={copyEmail.feedbackSource === 'contact' ? copyEmail.feedbackMessage : ''}
          onCopyEmail={() => {
            void copyEmail.copy('contact');
          }}
        />
      </main>

      <Footer />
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
