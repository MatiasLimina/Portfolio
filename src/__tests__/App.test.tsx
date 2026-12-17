import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { METRICS_DATE } from '../data/metrics';
import { URLS } from '../data/urls';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Portfolio App (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('renders the Spanish hero with Junior AI Engineer, marginalia, proof line, skip link, and accessible external links', () => {
    renderPortfolio();

    expect(screen.getByRole('heading', { level: 1, name: 'Matías Limina' })).toBeInTheDocument();
    expect(screen.getByText('Junior AI Engineer')).toBeInTheDocument();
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
    expect(document.title).toBe('Matías Limina, Junior AI Engineer');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'App Calorías in production',
    );
    expect(screen.getByText('Junior AI Engineer')).toBeInTheDocument();
    expect(screen.getByText('Remote')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'false');
    expect(
      screen.getByRole('link', { name: /App Calorías, live \(opens in a new tab\)/i }),
    ).toBeInTheDocument();
  });

  it('forces English via ?lang=en even when the browser is in Spanish', () => {
    renderPortfolio({ url: '/?lang=en', navigatorLanguage: 'es-AR' });

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByText('Remote')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('gives saved manual language choice precedence over both ?lang and navigator.language', () => {
    const first = renderPortfolio({
      url: '/?lang=en',
      navigatorLanguage: 'en-US',
      storage: { 'ml-lang': 'es' },
    });

    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByText('Remoto')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ES' })).toHaveAttribute('aria-pressed', 'true');
    first.unmount();

    renderPortfolio({
      url: '/?lang=es',
      navigatorLanguage: 'es-AR',
      storage: { 'ml-lang': 'en' },
    });

    expect(document.documentElement.lang).toBe('en');
    expect(screen.getByText('Remote')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('gives ?lang=es precedence over an English browser language when no manual choice is stored', () => {
    renderPortfolio({ url: '/?lang=es', navigatorLanguage: 'en-GB' });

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
    expect(document.title).toBe('Matías Limina, Junior AI Engineer');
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

  it('never exposes the private AppCaloriasPersonal repository URL in the DOM, URLS catalog, or index.html (ADR-0002)', () => {
    renderPortfolio();

    const forbiddenRepoFragments = ['AppCaloriasPersonal', 'BaseDeDatos2', 'Integrador_Prog2'];
    const domHrefs = screen
      .getAllByRole('link')
      .map((el) => el.getAttribute('href') ?? '');
    const catalogUrls = Object.values(URLS);
    const indexHtml = readFileSync(resolve(process.cwd(), 'index.html'), 'utf-8');

    for (const fragment of forbiddenRepoFragments) {
      for (const href of [...domHrefs, ...catalogUrls]) {
        expect(href).not.toContain(fragment);
      }
      expect(indexHtml).not.toContain(fragment);
    }

    expect(METRICS_DATE).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
