import { StrictMode } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { App } from './App';
import { setReducedMotionMock } from './test/setup';

describe('Matías Limina Portfolio', () => {
  describe('Concealment veil lifecycle', () => {
    afterEach(() => {
      vi.useRealTimers();
    });

    it('starts veiled with inert background on default visit under StrictMode and unveils automatically', () => {
      vi.useFakeTimers();
      render(
        <StrictMode>
          <App />
        </StrictMode>,
      );

      const monograph = document.querySelector('.monograph')!;
      const veil = document.getElementById('veil')!;
      const revealBtn = within(veil).getByRole('button', { name: 'Revelar' });

      expect(monograph).toHaveAttribute('inert');
      expect(veil).toHaveClass('is-active', 'is-closed');
      expect(revealBtn).toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(1600);
      });

      expect(monograph).not.toHaveAttribute('inert');
      expect(veil).not.toHaveClass('is-active');
      expect(document.getElementById('veil-toggle-text')).toHaveTextContent('Velar');
    });

    it('skips initial veil immediately when prefers-reduced-motion is reduce', () => {
      setReducedMotionMock(true);
      render(<App />);

      expect(document.querySelector('.monograph')).not.toHaveAttribute('inert');
      expect(document.getElementById('veil')).not.toHaveClass('is-active');
    });

    it('skips initial veil immediately with ?revealed=1', () => {
      window.history.replaceState({}, '', '/?revealed=1');
      render(<App />);

      expect(document.querySelector('.monograph')).not.toHaveAttribute('inert');
      expect(document.getElementById('veil')).not.toHaveClass('is-active');
    });

    it('holds veil closed with ?intro=hold, traps Tab focus on Revelar, and dismisses cleanly on Escape', () => {
      vi.useFakeTimers();
      window.history.replaceState({}, '', '/?intro=hold');
      render(<App />);

      const monograph = document.querySelector('.monograph')!;
      const veil = document.getElementById('veil')!;
      const revealBtn = within(veil).getByRole('button', { name: 'Revelar' });

      act(() => {
        vi.advanceTimersByTime(5000);
      });

      expect(monograph).toHaveAttribute('inert');
      expect(veil).toHaveClass('is-active', 'is-closed');
      expect(revealBtn).toHaveFocus();

      fireEvent.keyDown(document, { key: 'Tab' });
      expect(revealBtn).toHaveFocus();

      fireEvent.keyDown(document, { key: 'Escape' });

      expect(monograph).not.toHaveAttribute('inert');
      expect(veil).not.toHaveClass('is-active');
    });

    it('supports manual Velar toggle and Escape restore focus', async () => {
      window.history.replaceState({}, '', '/?revealed=1');
      const user = userEvent.setup();
      render(<App />);

      const toggleBtn = screen.getByRole('button', { name: 'Velar' });
      const monograph = document.querySelector('.monograph')!;

      await user.click(toggleBtn);

      expect(monograph).toHaveAttribute('inert');
      expect(document.getElementById('veil')).toHaveClass('is-active');
      expect(document.getElementById('veil-toggle-text')).toHaveTextContent('Revelar');

      await user.keyboard('{Escape}');

      expect(monograph).not.toHaveAttribute('inert');
      expect(document.getElementById('veil')).not.toHaveClass('is-active');
      expect(document.getElementById('veil-toggle-text')).toHaveTextContent('Velar');

      await act(async () => {
        await new Promise((r) => setTimeout(r, 20));
      });
      expect(toggleBtn).toHaveFocus();
    });
  });

  describe('Bilingual ES / EN switching', () => {
    it('defaults to Spanish and switches full document state to English including Integrador_Prog3 bookstore translation', async () => {
      window.history.replaceState({}, '', '/?revealed=1');
      const user = userEvent.setup();
      render(<App />);

      expect(document.documentElement.lang).toBe('es');
      expect(document.title).toBe('Matías Limina, desarrollador Full-Stack & AI-Native');
      expect(screen.getByText('Desarrollador Full-Stack & AI-Native')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'EN' }));

      expect(document.documentElement.lang).toBe('en');
      expect(document.title).toBe('Matías Limina, AI-Native Full-Stack Developer');
      expect(screen.getByText('AI-Native Full-Stack Developer')).toBeInTheDocument();
      expect(screen.getByText('Auto-Repair Workshop')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Full-Stack Web Bookstore/i })).toBeInTheDocument();

      const phone = document.querySelector('.cal-phone')!;
      expect(phone).toHaveAttribute('lang', 'es');
      expect(screen.getByText(/Live app UI in Spanish\./)).toBeInTheDocument();
    });

    it('honors ?lang=en on initial mount', () => {
      window.history.replaceState({}, '', '/?revealed=1&lang=en');
      render(<App />);

      expect(document.documentElement.lang).toBe('en');
      expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument();
    });
  });

  describe('App Calorías interactive showcase', () => {
    it('renders Hoy by default with accurate data, unique Wednesday over-goal highlight, and zero duplicates', () => {
      window.history.replaceState({}, '', '/?revealed=1');
      render(<App />);

      const hoyTab = screen.getByRole('tab', { name: 'Hoy' });
      expect(hoyTab).toHaveAttribute('aria-selected', 'true');

      const hoyPanel = document.getElementById('scr-hoy')!;
      expect(hoyPanel).toHaveTextContent('564kcal');
      expect(hoyPanel).toHaveTextContent('1.636 / 2.200 kcal');

      const overDays = hoyPanel.querySelectorAll('.cal-week .is-over');
      expect(overDays).toHaveLength(1);
      expect(overDays[0]).toHaveTextContent('2.288');

      const breakfastItems = hoyPanel.querySelectorAll('.cal-meal .cal-entry');
      expect(breakfastItems).toHaveLength(2);
    });

    it('supports WAI-ARIA tab clicks and keyboard ArrowRight / End / Home navigation', async () => {
      window.history.replaceState({}, '', '/?revealed=1');
      const user = userEvent.setup();
      render(<App />);

      const hoyTab = screen.getByRole('tab', { name: 'Hoy' });
      const agregarTab = screen.getByRole('tab', { name: 'Agregar' });
      const alimentosTab = screen.getByRole('tab', { name: 'Alimentos' });
      const progresoTab = screen.getByRole('tab', { name: 'Tendencia 7d' });

      hoyTab.focus();
      await user.keyboard('{ArrowRight}');
      expect(agregarTab).toHaveFocus();
      expect(agregarTab).toHaveAttribute('aria-selected', 'true');
      expect(document.getElementById('scr-agregar')).not.toHaveAttribute('hidden');

      await user.keyboard('{End}');
      expect(progresoTab).toHaveFocus();
      expect(progresoTab).toHaveAttribute('aria-selected', 'true');
      expect(document.getElementById('scr-progreso')).not.toHaveAttribute('hidden');

      await user.keyboard('{Home}');
      expect(hoyTab).toHaveFocus();
      expect(hoyTab).toHaveAttribute('aria-selected', 'true');

      await user.click(alimentosTab);
      expect(alimentosTab).toHaveAttribute('aria-selected', 'true');
      expect(document.getElementById('scr-alimentos')).toHaveTextContent('Chocolinas Original');
    });

    it('switches Agregar sub-flows via top flow pills, Más dropdown, and left capability buttons', async () => {
      window.history.replaceState({}, '', '/?revealed=1');
      const user = userEvent.setup();
      render(<App />);

      const scrAgregar = document.getElementById('scr-agregar')!;

      // Top flow pills
      await user.click(screen.getByRole('button', { name: 'Voz ES' }));
      expect(scrAgregar.querySelector('[data-view="voz"]')).not.toHaveAttribute('hidden');
      expect(scrAgregar).toHaveTextContent('“dos huevos con pan, sin manteca”');

      // Capability buttons on left column
      await user.click(screen.getByRole('button', { name: 'Código de barras por cámara' }));
      expect(scrAgregar.querySelector('[data-view="codigo"]')).not.toHaveAttribute('hidden');
      expect(scrAgregar).toHaveTextContent('Chocolinas Original');
      expect(scrAgregar).toHaveTextContent('Bagley');

      const fotoCapBtn = screen.getByRole('button', { name: 'Foto del plato sin API key propia' });
      await user.click(fotoCapBtn);
      expect(fotoCapBtn).toHaveAttribute('aria-pressed', 'true');
      expect(scrAgregar.querySelector('[data-view="foto"]')).not.toHaveAttribute('hidden');
      expect(scrAgregar).toHaveTextContent('Formato verificado: 3 alimentos');

      // Clicking the active capability toggles back to Hoy cleanly
      await user.click(fotoCapBtn);
      expect(fotoCapBtn).toHaveAttribute('aria-pressed', 'false');
      expect(screen.getByRole('tab', { name: 'Hoy' })).toHaveAttribute('aria-selected', 'true');

      // Switch back to Agregar, open Foto sub-view, test Back button and Más Escape close
      await user.click(fotoCapBtn);
      const fotoView = scrAgregar.querySelector('[data-view="foto"]')! as HTMLElement;
      await user.click(within(fotoView).getByRole('button', { name: 'Volver a Agregar' }));
      expect(scrAgregar.querySelector('[data-view="main"]')).not.toHaveAttribute('hidden');

      const moreBtn = screen.getByRole('button', { name: /Más/ });
      await user.click(moreBtn);
      expect(moreBtn).toHaveAttribute('aria-expanded', 'true');
      expect(document.getElementById('cal-more-menu')).not.toHaveAttribute('hidden');

      await user.keyboard('{Escape}');
      expect(moreBtn).toHaveAttribute('aria-expanded', 'false');
      expect(moreBtn).toHaveFocus();
    });
  });

  describe('Link integrity and strict repo privacy', () => {
    it('includes all verified public links with noopener noreferrer and never exposes private AppCaloriasPersonal repo', () => {
      window.history.replaceState({}, '', '/?revealed=1');
      render(<App />);

      const links = screen.getAllByRole('link');
      const hrefs = links.map((a) => a.getAttribute('href') ?? '');

      expect(hrefs).toContain('https://app-calorias-personal.vercel.app/');
      expect(hrefs).toContain('https://www.linkedin.com/in/matias-nicolas-limina-nu%C3%B1ez-363699216');
      expect(hrefs).toContain('https://github.com/MatiasLimina');
      expect(hrefs).toContain('https://github.com/MatiasLimina/mstack');
      expect(hrefs).toContain('https://github.com/MatiasLimina/StickerCreator');
      expect(hrefs).toContain('https://github.com/MatiasLimina/TP-Taller-mecanico');
      expect(hrefs).toContain('https://github.com/MatiasLimina/TPI-SDD-y-activeStack');
      expect(hrefs).toContain('https://github.com/MatiasLimina/Integrador_Prog3');
      expect(hrefs).toContain('https://github.com/MatiasLimina/BaseDeDatos2');

      links
        .filter((a) => a.getAttribute('target') === '_blank')
        .forEach((a) => {
          expect(a).toHaveAttribute('rel', 'noopener noreferrer');
        });

      const fullHtml = document.body.innerHTML;
      expect(fullHtml).not.toMatch(/AppCaloriasPersonal/i);
    });
  });

  describe('Email copy and accessibility structure', () => {
    const origSecureDesc = Object.getOwnPropertyDescriptor(window, 'isSecureContext');
    const origExecDesc = Object.getOwnPropertyDescriptor(document, 'execCommand');

    afterEach(() => {
      vi.useRealTimers();
      vi.restoreAllMocks();
      if (origSecureDesc) {
        Object.defineProperty(window, 'isSecureContext', origSecureDesc);
      } else {
        delete (window as unknown as Record<string, unknown>).isSecureContext;
      }
      if (origExecDesc) {
        Object.defineProperty(document, 'execCommand', origExecDesc);
      } else {
        delete (document as unknown as Record<string, unknown>).execCommand;
      }
    });

    it('copies matiaslimina@gmail.com via clipboard and announces via a single aria-live region', async () => {
      window.history.replaceState({}, '', '/?revealed=1');
      Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
      const user = userEvent.setup();
      const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);

      render(<App />);

      const liveRegions = document.querySelectorAll('[aria-live]');
      expect(liveRegions).toHaveLength(1);

      const copyButtons = screen.getAllByRole('button', { name: 'Copiar correo' });
      await user.click(copyButtons[0]);

      expect(writeText).toHaveBeenCalledWith('matiaslimina@gmail.com');

      await act(async () => {
        await new Promise((r) => setTimeout(r, 60));
      });
      expect(liveRegions[0]).toHaveTextContent('Correo copiado al portapapeles.');
    });

    it('falls back gracefully when clipboard writeText fails', async () => {
      window.history.replaceState({}, '', '/?revealed=1');
      Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
      const user = userEvent.setup();
      vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
      document.execCommand = vi.fn().mockReturnValue(false);

      render(<App />);

      await user.click(screen.getAllByRole('button', { name: 'Copiar correo' })[0]);

      await act(async () => {
        await new Promise((r) => setTimeout(r, 60));
      });

      const live = document.getElementById('live')!;
      expect(live).toHaveTextContent('No se pudo copiar. El correo es matiaslimina@gmail.com.');
    });

    it('has proper landmarks, skip link, and single h1', () => {
      window.history.replaceState({}, '', '/?revealed=1');
      render(<App />);

      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(screen.getByRole('navigation')).toBeInTheDocument();
      expect(screen.getByRole('main')).toBeInTheDocument();
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toHaveAttribute('href', '#contenido');
    });
  });
});
