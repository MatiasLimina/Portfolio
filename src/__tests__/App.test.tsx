import { StrictMode } from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

function setMetaDescription(): HTMLMetaElement {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = '';
  return meta;
}

describe('Portfolio App integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
    document.documentElement.className = 'js';
    document.documentElement.lang = 'es';
    document.title = '';
    setMetaDescription();
  });

  it('defaults to Spanish, renders verified project/contact hrefs, and switches live to English', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('heading', { level: 1, name: 'Matías Limina' })).toBeInTheDocument();

    const hrefs = screen.getAllByRole('link').map((el) => el.getAttribute('href'));
    expect(hrefs).toEqual(
      expect.arrayContaining([
        'https://app-calorias-personal.vercel.app/',
        'https://github.com/MatiasLimina/AppCaloriasPersonal',
        'https://github.com/MatiasLimina/mstack',
        'https://github.com/MatiasLimina/TP-Taller-mecanico',
        'https://github.com/MatiasLimina/TPI-SDD-y-activeStack',
        'https://github.com/MatiasLimina/Integrador_Prog3',
        'https://github.com/MatiasLimina/BaseDeDatos2',
        'https://github.com/MatiasLimina/Integrador_Prog2',
        'mailto:matiaslimina@gmail.com',
      ]),
    );

    const repoLinks = screen.getAllByRole('link', { name: /Ver repositorio/i });
    expect(repoLinks).toHaveLength(4);

    const enButton = screen.getByRole('button', { name: 'EN' });
    await user.click(enButton);

    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('Junior AI-Native');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
      'App Calorías in production',
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Selected projects' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /View repository/i })).toHaveLength(4);
    expect(screen.getByRole('tab', { name: 'Architecture & 8 ADRs' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('heading', { level: 2, name: 'Proyectos seleccionados' })).toBeInTheDocument();
  });

  it('switches the App Calorías engineering tabs by click and keyboard arrows', async () => {
    const user = userEvent.setup();
    render(<App />);

    const tabUi = screen.getByRole('tab', { name: /Interfaz/i });
    const tabArch = screen.getByRole('tab', { name: /Arquitectura/i });
    const tabTests = screen.getByRole('tab', { name: /48 tests y E2E/i });

    expect(tabUi).toHaveAttribute('aria-selected', 'true');
    expect(document.getElementById('view-ui')).not.toHaveAttribute('hidden');
    expect(document.getElementById('view-arch')).toHaveAttribute('hidden');

    await user.click(tabArch);
    expect(tabArch).toHaveAttribute('aria-selected', 'true');
    expect(document.getElementById('view-arch')).not.toHaveAttribute('hidden');
    expect(screen.getByText(/Los datos viven solo en el dispositivo/i)).toBeInTheDocument();

    tabArch.focus();
    await user.keyboard('{ArrowRight}');
    expect(tabTests).toHaveFocus();
    expect(tabTests).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Dominio nutricional y catálogo')).toBeInTheDocument();

    await user.keyboard('{Home}');
    expect(tabUi).toHaveFocus();
    expect(tabUi).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{End}');
    expect(tabTests).toHaveFocus();
    expect(tabTests).toHaveAttribute('aria-selected', 'true');
  });

  it('toggles the BYO-chat Completar el día preview and translates its content live', async () => {
    const user = userEvent.setup();
    render(<App />);

    const completeBtn = screen.getByRole('button', { name: /Completar el día/i });
    const preview = document.getElementById('complete-preview');
    expect(completeBtn).toHaveAttribute('aria-expanded', 'false');
    expect(preview).toHaveAttribute('hidden');

    await user.click(completeBtn);
    expect(completeBtn).toHaveAttribute('aria-expanded', 'true');
    expect(preview).not.toHaveAttribute('hidden');
    expect(within(preview!).getByText(/2\.080 de 2\.100 kcal/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(within(preview!).getByText(/2,080 of 2,100 kcal/i)).toBeInTheDocument();
  });

  it('keeps SVG weight points, #days buttons, arrow keys, and aria-live synchronized', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    const hitCircles = container.querySelectorAll('svg .pt-g .hit');
    expect(hitCircles).toHaveLength(7);

    await user.click(hitCircles[2]);
    const daysGroup = document.getElementById('days')!;
    const dayButtons = within(daysGroup).getAllByRole('button');
    expect(dayButtons[2]).toHaveAttribute('aria-pressed', 'true');
    expect(document.getElementById('readout-day')).toHaveTextContent('Miércoles');
    expect(document.getElementById('readout-live')?.textContent).toMatch(/Miércoles: 78[.,]5 kg/);

    dayButtons[0].focus();
    fireEvent.keyDown(daysGroup, { key: 'ArrowLeft' });
    expect(dayButtons[6]).toHaveFocus();
    expect(dayButtons[6]).toHaveAttribute('aria-pressed', 'true');

    fireEvent.keyDown(daysGroup, { key: 'Home' });
    expect(dayButtons[0]).toHaveFocus();
    expect(dayButtons[0]).toHaveAttribute('aria-pressed', 'true');

    fireEvent.keyDown(daysGroup, { key: 'End' });
    expect(dayButtons[6]).toHaveFocus();

    fireEvent.keyDown(daysGroup, { key: 'ArrowRight' });
    expect(dayButtons[0]).toHaveFocus();
    expect(dayButtons[0]).toHaveAttribute('aria-pressed', 'true');
  });

  it('sets inert on page content during Concealment under StrictMode, focuses Skip immediately on Replay, and announces reduced-motion outside inert', async () => {
    const user = userEvent.setup();
    document.documentElement.classList.add('is-concealing', 'is-first');
    const { container } = render(
      <StrictMode>
        <App />
      </StrictMode>,
    );

    const inertRoot = container.querySelector('.page-inert-root')!;
    const veil = document.getElementById('concealment')!;
    const skipBtn = document.getElementById('skip')!;

    expect(inertRoot).toHaveAttribute('inert');
    expect(veil).not.toHaveAttribute('hidden');
    expect(veil).toHaveClass('run');

    fireEvent.keyDown(document, { key: 'Tab' });
    expect(skipBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(inertRoot).not.toHaveAttribute('inert');
      expect(veil).toHaveAttribute('hidden');
      expect(document.getElementById('main')).toHaveFocus();
    });

    // Replay under prefers-reduced-motion: reduce announces via #replay-note outside inertRoot
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      const headerReplay = document.querySelector<HTMLButtonElement>('header .js-replay')!;
      await user.click(headerReplay);

      expect(inertRoot).toHaveAttribute('inert');
      expect(skipBtn).toHaveFocus();

      const liveRegion = document.getElementById('replay-note')!;
      expect(inertRoot.contains(liveRegion)).toBe(false);
      expect(liveRegion).toHaveTextContent(/Movimiento reducido activo/i);

      fireEvent.keyDown(document, { key: 'Escape' });

      await waitFor(() => {
        expect(inertRoot).not.toHaveAttribute('inert');
        expect(headerReplay).toHaveFocus();
      });
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('copies email to clipboard and announces confirmation in aria-live region', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    const heroCopyBtn = document.querySelector<HTMLButtonElement>('#top .js-copy')!;
    await user.click(heroCopyBtn);

    expect(writeText).toHaveBeenCalledWith('matiaslimina@gmail.com');
    await waitFor(() => {
      expect(document.getElementById('copy-note-hero')).toHaveTextContent('Email copiado al portapapeles');
    });
  });
});
