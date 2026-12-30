import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';
import { renderSection } from '../test/renderSection';

describe('Portfolio App (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('renders the Spanish hero with Full-Stack Developer, marginalia, proof line, skip link, and accessible external links', () => {
    renderPortfolio();

    expect(screen.getByRole('heading', { level: 1, name: 'Matías Limina' })).toBeInTheDocument();
    expect(screen.getByText('Full-Stack Developer')).toBeInTheDocument();
    expect(screen.getByText('Mendoza, Argentina (UTC−3)')).toBeInTheDocument();
    expect(screen.getByText('Remoto')).toBeInTheDocument();
    expect(screen.getByText('Español nativo, inglés B2')).toBeInTheDocument();
    expect(screen.getByText('Matías Nicolás Limina Núñez')).toBeInTheDocument();

    const proof = screen.getByText(/App Calorías/i, { selector: 'p' });
    expect(proof).toHaveTextContent(/49/);
    expect(proof).toHaveTextContent(/8 ADRs/);
    expect(proof).toHaveTextContent(/mstack/i);
    expect(proof).toHaveTextContent(/54/);
    expect(proof).toHaveTextContent(/74/);
    expect(proof).toHaveTextContent(/20 skills/);

    const skipLink = screen.getByRole('link', { name: 'Saltar al contenido' });
    expect(skipLink).toHaveAttribute('href', '#main');
    expect(document.getElementById('main')).toBeInTheDocument();

    const hero = screen.getByRole('region', { name: 'Matías Limina' });
    const liveLink = within(hero).getByRole('link', {
      name: /App Calorías en vivo \(abre en una pestaña nueva\)/i,
    });
    const githubLink = within(hero).getByRole('link', {
      name: /GitHub \(abre en una pestaña nueva\)/i,
    });
    const linkedInLink = within(hero).getByRole('link', {
      name: /LinkedIn \(abre en una pestaña nueva\)/i,
    });

    expect(liveLink).toHaveAttribute('href', 'https://app-calorias-personal.vercel.app/');
    expect(githubLink).toHaveAttribute('href', 'https://github.com/MatiasLimina');
    expect(linkedInLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/matias-nicolas-limina-nu%C3%B1ez-363699216',
    );

    for (const link of [liveLink, githubLink, linkedInLink]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('starts in English when the browser language starts with en', () => {
    renderPortfolio({ navigatorLanguage: 'en-US' });

    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Matías Limina, Full-Stack Developer');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'App Calorías in production',
    );
    expect(screen.getByText('Full-Stack Developer')).toBeInTheDocument();
    expect(screen.getByText('Remote')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'false');
    expect(
      screen.getByRole('link', { name: /App Calorías, live \(opens in a new tab\)/i }),
    ).toBeInTheDocument();
  });

  it('forces English via ?lang=en even when the browser is in Spanish', () => {
    renderSection(
      <>
        <Header />
        <HeroSection />
      </>,
      { url: '/?lang=en', lang: 'es' },
    );

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByText('Remote')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('gives saved manual language choice precedence over both ?lang and navigator.language', () => {
    const first = renderSection(
      <>
        <Header />
        <HeroSection />
      </>,
      {
        url: '/?lang=en',
        lang: 'en',
        storage: { 'ml-lang': 'es' },
      },
    );

    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByText('Remoto')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'true');
    first.unmount();

    renderSection(
      <>
        <Header />
        <HeroSection />
      </>,
      {
        url: '/?lang=es',
        lang: 'es',
        storage: { 'ml-lang': 'en' },
      },
    );

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByText('Remote')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('gives ?lang=es precedence over an English browser language when no manual choice is stored', () => {
    renderSection(<Header />, { url: '/?lang=es', lang: 'en' });

    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('navigation', { name: 'Secciones' })).toBeInTheDocument();
  });

  it('switches language live, persists manual choice in localStorage, and updates document metadata', async () => {
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    expect(document.documentElement.lang).toBe('es');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'App Calorías en producción',
    );
    expect(screen.getByRole('navigation', { name: 'Secciones' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'EN' }));

    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Matías Limina, Full-Stack Developer');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'App Calorías in production',
    );
    expect(window.localStorage.getItem('ml-lang')).toBe('en');
    expect(screen.getByRole('navigation', { name: 'Sections' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Native Spanish, English B2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'ES' }));

    expect(document.documentElement.lang).toBe('es');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'App Calorías en producción',
    );
    expect(window.localStorage.getItem('ml-lang')).toBe('es');
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Español nativo, inglés B2')).toBeInTheDocument();
  });

  it('renders Header navigation in exact chapter order, main section landmarks, shared SVG defs, and colophon footer in ES and EN', async () => {
    const { container, user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const expectedHrefs = ['#calorias', '#mstack', '#proyectos', '#capacidades', '#contacto'];

    const navEs = screen.getByRole('navigation', { name: 'Secciones' });
    const linksEs = within(navEs).getAllByRole('link');
    expect(linksEs.map((link) => link.textContent?.trim())).toEqual([
      'App Calorías',
      'mstack',
      'Proyectos',
      'Capacidades',
      'Contacto',
    ]);
    expect(linksEs.map((link) => link.getAttribute('href'))).toEqual(expectedHrefs);

    const orderedSectionIds = ['top', 'calorias', 'mstack', 'proyectos', 'capacidades', 'contacto'];
    const sections = orderedSectionIds.map((id) => {
      const el = document.getElementById(id);
      expect(el, `missing #${id}`).not.toBeNull();
      return el!;
    });
    for (let i = 0; i < sections.length - 1; i += 1) {
      expect(
        sections[i]!.compareDocumentPosition(sections[i + 1]!) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }

    expect(document.getElementById('mk')).not.toBeNull();
    expect(document.getElementById('mk-x')).not.toBeNull();
    expect(document.getElementById('star4')).not.toBeNull();
    expect(container.querySelectorAll('svg[data-night-vanilla-defs]')).toHaveLength(1);
    expect(container.querySelectorAll('canvas')).toHaveLength(0);

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent('Matías Nicolás Limina Núñez, Mendoza, Argentina (UTC−3)');

    await user.click(screen.getByRole('button', { name: 'EN' }));

    const navEn = screen.getByRole('navigation', { name: 'Sections' });
    const linksEn = within(navEn).getAllByRole('link');
    expect(linksEn.map((link) => link.textContent?.trim())).toEqual([
      'App Calorías',
      'mstack',
      'Projects',
      'Capabilities',
      'Contact',
    ]);
    expect(linksEn.map((link) => link.getAttribute('href'))).toEqual(expectedHrefs);
  });

  it('copies email from Hero and Contact using a single aria-live status region and resets on language switch', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const { user } = renderPortfolio({
      navigatorLanguage: 'es-AR',
      clipboard: { writeText, secureContext: true },
    });

    const hero = screen.getByRole('region', { name: 'Matías Limina' });
    const contact = screen.getByRole('region', { name: 'Contacto' });

    const heroCopyBtn = within(hero).getByRole('button', { name: 'Copiar email' });
    const contactCopyBtn = within(contact).getByRole('button', { name: 'Copiar email' });

    const liveStatus = document.getElementById('copy-status')!;
    expect(liveStatus).toHaveAttribute('role', 'status');
    expect(liveStatus).toHaveAttribute('aria-live', 'polite');

    await user.click(heroCopyBtn);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenLastCalledWith('matiaslimina@gmail.com');
    const copyAnnouncements = screen
      .getAllByRole('status')
      .filter((el) => /copiado|copied/i.test(el.textContent ?? ''));
    expect(copyAnnouncements).toHaveLength(1);
    expect(liveStatus).toHaveTextContent('Email copiado al portapapeles');

    const heroFeedback = hero.querySelector('.copy-note');
    const contactFeedback = contact.querySelector('.copy-note');
    expect(heroFeedback).toHaveAttribute('aria-hidden', 'true');
    expect(heroFeedback).toHaveTextContent('Email copiado al portapapeles');
    expect(contactFeedback).toHaveTextContent('');

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(liveStatus).toHaveTextContent('');
    expect(heroFeedback).toHaveTextContent('');

    const enContact = screen.getByRole('region', { name: 'Contact' });
    const enContactCopyBtn = within(enContact).getByRole('button', { name: 'Copy email' });
    await user.click(enContactCopyBtn);

    expect(writeText).toHaveBeenCalledTimes(2);
    expect(writeText).toHaveBeenLastCalledWith('matiaslimina@gmail.com');
    const enCopyAnnouncements = screen
      .getAllByRole('status')
      .filter((el) => /copiado|copied/i.test(el.textContent ?? ''));
    expect(enCopyAnnouncements).toHaveLength(1);
    expect(liveStatus).toHaveTextContent('Email copied to the clipboard');
    expect(enContact.querySelector('.copy-note')).toHaveAttribute('aria-hidden', 'true');
    expect(enContact.querySelector('.copy-note')).toHaveTextContent('Email copied to the clipboard');
    expect(hero.querySelector('.copy-note')).toHaveTextContent('');
    expect(contactCopyBtn).toBeInTheDocument();
  });

  it('authoritatively enforces ADR-0002 across the full rendered page in ES and EN (no private App Calorías repo, no archived repos, no exposed phone numbers)', async () => {
    const { container, user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const forbiddenRepoFragments = ['AppCaloriasPersonal', 'BaseDeDatos2', 'Integrador_Prog2'];
    const forbiddenArchiveCopy = /Registro de archivo|Archive ledger/i;
    const forbiddenPhonePattern = /\+54\b|\b261[\s-]?\d{3}/;

    const assertAdr0002 = () => {
      const links = screen.getAllByRole('link');
      expect(links.length).toBeGreaterThan(0);

      for (const link of links) {
        const href = link.getAttribute('href') ?? '';
        expect(href.toLowerCase().startsWith('tel:')).toBe(false);
        for (const fragment of forbiddenRepoFragments) {
          expect(href).not.toContain(fragment);
        }
      }

      const html = container.innerHTML;
      const text = document.body.textContent ?? '';
      for (const fragment of forbiddenRepoFragments) {
        expect(html).not.toContain(fragment);
        expect(text).not.toContain(fragment);
      }
      expect(html.toLowerCase()).not.toContain('href="tel:');
      expect(text).not.toMatch(forbiddenArchiveCopy);
      expect(text).not.toMatch(forbiddenPhonePattern);
    };

    assertAdr0002();
    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.documentElement.lang).toBe('en');
    assertAdr0002();
  });
});
