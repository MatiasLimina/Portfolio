import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactSection } from '../components/ContactSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { useCopyEmail } from '../hooks/useCopyEmail';
import { useLanguage } from '../i18n/LanguageContext';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';
import { renderSection, resetSectionEnvironment } from '../test/renderSection';

function LanguageSwitchHarness() {
  const { lang, setLang } = useLanguage();
  return (
    <div>
      <button type="button" onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>
        Toggle language
      </button>
      <ProjectsSection />
    </div>
  );
}

function ContactCopyHarness() {
  const copyEmail = useCopyEmail();
  return (
    <ContactSection
      copyFeedback={copyEmail.feedbackSource === 'contact' ? copyEmail.feedbackMessage : ''}
      onCopyEmail={() => {
        void copyEmail.copy('contact');
      }}
    />
  );
}

describe('renderPortfolio helper', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    resetPortfolioEnvironment();
  });

  it('starts revealed by default with ml-revealed=1 and without mounting an active Concealment veil', () => {
    const result = renderPortfolio();

    expect(window.localStorage.getItem('ml-revealed')).toBe('1');
    expect(document.documentElement).not.toHaveClass('is-concealing');
    expect(screen.queryByRole('button', { name: /Saltar/i })).not.toBeInTheDocument();
    expect(result.container.querySelector('.page-inert-root')).not.toHaveAttribute('inert');
  });

  it('preserves default revealed state when other storage keys are provided, unless firstVisit is requested', () => {
    const withLang = renderPortfolio({ storage: { 'ml-lang': 'en' } });
    expect(window.localStorage.getItem('ml-revealed')).toBe('1');
    expect(window.localStorage.getItem('ml-lang')).toBe('en');
    expect(document.documentElement).not.toHaveClass('is-concealing');
    withLang.unmount();

    const firstVisit = renderPortfolio({ firstVisit: true });
    expect(window.localStorage.getItem('ml-revealed')).toBeNull();
    expect(document.documentElement).toHaveClass('is-concealing');
    expect(screen.getByRole('button', { name: /Saltar/i })).toBeVisible();
    expect(firstVisit.container.querySelector('.page-inert-root')).toHaveAttribute('inert');
  });

  it('instantiates userEvent lazily, memoizes the instance, and preserves clipboard stubs', async () => {
    const setupSpy = vi.spyOn(userEvent, 'setup');
    const writeText = vi.fn().mockResolvedValue(undefined);

    const result = renderPortfolio({
      clipboard: { writeText, secureContext: true },
    });

    expect(setupSpy).not.toHaveBeenCalled();

    const firstUser = result.user;
    expect(setupSpy).toHaveBeenCalledTimes(1);
    expect(result.user).toBe(firstUser);
    expect(setupSpy).toHaveBeenCalledTimes(1);

    const copyButtons = screen.getAllByRole('button', { name: 'Copiar email' });
    await firstUser.click(copyButtons[0]!);
    expect(writeText).toHaveBeenCalledWith('matiaslimina@gmail.com');
  });
});

describe('renderSection helper', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    resetSectionEnvironment();
  });

  it('renders an isolated section wrapped in LanguageProvider in ES by default and EN on demand without App chrome', () => {
    const esView = renderSection(<ProjectsSection />);

    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('region', { name: 'Proyectos' })).toBeInTheDocument();
    expect(document.getElementById('concealment')).toBeNull();
    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
    esView.unmount();

    renderSection(<ProjectsSection />, { lang: 'en' });

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByRole('region', { name: 'Projects' })).toBeInTheDocument();
    expect(document.getElementById('concealment')).toBeNull();
  });

  it('supports live language switching and media query environment options', async () => {
    const result = renderSection(<LanguageSwitchHarness />, {
      lang: 'es',
      reducedMotion: true,
      forcedColors: true,
    });

    expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);
    expect(window.matchMedia('(forced-colors: active)').matches).toBe(true);
    expect(screen.getByRole('region', { name: 'Proyectos' })).toBeInTheDocument();

    await result.user.click(screen.getByRole('button', { name: 'Toggle language' }));

    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('ml-lang')).toBe('en');
    expect(screen.getByRole('region', { name: 'Projects' })).toBeInTheDocument();

    result.setLang('es');

    expect(document.documentElement.lang).toBe('es');
    expect(window.localStorage.getItem('ml-lang')).toBe('es');
    expect(screen.getByRole('region', { name: 'Proyectos' })).toBeInTheDocument();
  });

  it('instantiates userEvent lazily, memoizes it, and preserves clipboard stubs for isolated section interactions', async () => {
    const setupSpy = vi.spyOn(userEvent, 'setup');
    const writeText = vi.fn().mockResolvedValue(undefined);

    const result = renderSection(<ContactCopyHarness />, {
      lang: 'en',
      clipboard: { writeText, secureContext: true },
    });

    expect(setupSpy).not.toHaveBeenCalled();

    const firstUser = result.user;
    expect(setupSpy).toHaveBeenCalledTimes(1);
    expect(result.user).toBe(firstUser);
    expect(setupSpy).toHaveBeenCalledTimes(1);

    await firstUser.click(screen.getByRole('button', { name: 'Copy email' }));
    expect(writeText).toHaveBeenCalledWith('matiaslimina@gmail.com');
    expect(result.container.querySelector('.copy-note')).toHaveTextContent(
      'Email copied to the clipboard',
    );
  });
});
