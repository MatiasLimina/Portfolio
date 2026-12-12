import { useEffect, useRef, useState } from 'react';
import { AppCaloriasShowcase } from './components/AppCaloriasShowcase';
import { ConcealmentVeil } from './components/ConcealmentVeil';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { MoonRail } from './components/MoonRail';
import { ProjectsSection } from './components/ProjectsSection';
import { SvgSprite } from './components/SvgSprite';
import { TrajectorySection } from './components/TrajectorySection';
import type { Lang } from './data/content';
import { CONTENT, URLS } from './data/content';
import { useConcealment } from './hooks/useConcealment';
import { useEmailCopy } from './hooks/useEmailCopy';
import { useLunarSpine } from './hooks/useLunarSpine';

function resolveInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  const param = new URLSearchParams(window.location.search).get('lang');
  return param === 'en' ? 'en' : 'es';
}

export function App() {
  const [lang, setLang] = useState<Lang>(resolveInitialLang);
  const content = CONTENT[lang];

  const skipLinkRef = useRef<HTMLAnchorElement>(null);
  const monographRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const revealBtnRef = useRef<HTMLButtonElement>(null);

  const { phases, activeStopIndex } = useLunarSpine(lang);
  const { copyEmail, liveAnnouncement, flashState } = useEmailCopy(URLS.email, content.ui, lang);
  const {
    veilState,
    isShielded,
    isActive,
    isClosed,
    isWaxing,
    isParting,
    isInstant,
    conceal,
    revealCeremonial,
    revealInstant,
  } = useConcealment({ toggleRef, revealBtnRef, skipLinkRef });

  // Sync document lang, title, and description
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', content.meta.description);
    }
  }, [lang, content.meta.description, content.meta.title]);

  // Mirror `inert` cleanly as an HTML attribute on real DOM nodes for browsers & jsdom
  useEffect(() => {
    const targets = [monographRef.current, skipLinkRef.current];
    targets.forEach((el) => {
      if (!el) return;
      if (isShielded) {
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('inert');
      }
    });
  }, [isShielded]);

  const handleToggleVeil = () => {
    if (veilState === 'open') {
      conceal();
    } else {
      revealCeremonial();
    }
  };

  const handleRevealClick = () => {
    if (veilState === 'opening') {
      revealInstant();
    } else {
      revealCeremonial();
    }
  };

  return (
    <>
      <a ref={skipLinkRef} className="skip-link" href="#contenido">
        {content.skip}
      </a>

      <SvgSprite />

      <div ref={monographRef} className="monograph">
        <MoonRail
          content={content}
          lang={lang}
          onChangeLang={setLang}
          phases={phases}
          activeStopIndex={activeStopIndex}
          veilIsOpen={veilState === 'open'}
          onToggleVeil={handleToggleVeil}
          toggleRef={toggleRef}
        />

        <main id="contenido">
          <HeroSection
            content={content}
            onCopyEmail={copyEmail}
            flashMessage={flashState?.target === 'hero' ? flashState.message : null}
          />
          <AppCaloriasShowcase content={content} />
          <ProjectsSection content={content} />
          <TrajectorySection content={content} />
          <ContactSection
            content={content}
            onCopyEmail={copyEmail}
            flashMessage={flashState?.target === 'contact' ? flashState.message : null}
          />
        </main>

        <footer className="colophon">
          <p>{content.footer.name}</p>
          <p>{content.footer.location}</p>
        </footer>
      </div>

      {/* Única región de anuncios: confirmación de copia del correo */}
      <p id="live" className="sr-only" role="status" aria-live="polite">
        {liveAnnouncement}
      </p>

      <ConcealmentVeil
        content={content}
        veilState={veilState}
        isActive={isActive}
        isClosed={isClosed}
        isWaxing={isWaxing}
        isParting={isParting}
        isInstant={isInstant}
        onRevealClick={handleRevealClick}
        onBackgroundClick={revealInstant}
        revealBtnRef={revealBtnRef}
      />
    </>
  );
}

export default App;
