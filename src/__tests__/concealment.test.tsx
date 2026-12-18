import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Concealment y Revelación (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('plays Concealment on Primera visita and skips it on a repeat visit', async () => {
    const first = renderPortfolio({ firstVisit: true });

    const skipBtn = screen.getByRole('button', { name: /Saltar/i });
    expect(skipBtn).toBeVisible();
    expect(document.documentElement).toHaveClass('is-concealing');

    await first.user.click(skipBtn);

    await waitFor(() => {
      expect(document.documentElement).not.toHaveClass('is-concealing');
      expect(screen.queryByRole('button', { name: /Saltar/i })).not.toBeInTheDocument();
    });
    expect(window.localStorage.getItem('ml-revealed')).toBe('1');
    first.unmount();

    // Repeat visit with persisted state: Concealment must not play
    renderPortfolio({ storage: { 'ml-revealed': '1' } });
    expect(document.documentElement).not.toHaveClass('is-concealing');
    expect(screen.queryByRole('button', { name: /Saltar/i })).not.toBeInTheDocument();
  });

  it('forces Revelación with ?intro=1 on repeat visits, skips it with ?revealed=1 on Primera visita, and ignores #revealed hash', () => {
    const forced = renderPortfolio({
      url: '/?intro=1',
      storage: { 'ml-revealed': '1' },
    });
    expect(document.documentElement).toHaveClass('is-concealing');
    const forcedSkip = screen.getByRole('button', { name: /Saltar/i });
    expect(forcedSkip).toBeVisible();
    expect(forcedSkip).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.getElementById('main')).toHaveFocus();
    forced.unmount();

    const skippedQuery = renderPortfolio({ url: '/?revealed=1', firstVisit: true });
    expect(document.documentElement).not.toHaveClass('is-concealing');
    expect(screen.queryByRole('button', { name: /Saltar/i })).not.toBeInTheDocument();
    expect(window.localStorage.getItem('ml-revealed')).toBeNull();
    skippedQuery.unmount();

    // #revealed hash is NOT a supported bypass per Spec #1 & ADR-0001
    const hashIgnored = renderPortfolio({ url: '/#revealed', firstVisit: true });
    expect(document.documentElement).toHaveClass('is-concealing');
    expect(screen.getByRole('button', { name: /Saltar/i })).toBeVisible();
    hashIgnored.unmount();

    // ?revealed=1 takes precedence over ?intro=1
    renderPortfolio({ url: '/?intro=1&revealed=1', firstVisit: true });
    expect(document.documentElement).not.toHaveClass('is-concealing');
    expect(screen.queryByRole('button', { name: /Saltar/i })).not.toBeInTheDocument();
  });

  it('plays a gentle fade and announces outside inert under prefers-reduced-motion on Primera visita and ?intro=1', async () => {
    const first = renderPortfolio({ reducedMotion: true, firstVisit: true });

    expect(document.documentElement).toHaveClass('is-concealing', 'is-gentle');
    expect(screen.getByRole('button', { name: /Saltar/i })).toBeVisible();

    const inertRoot = first.container.querySelector('.page-inert-root')!;
    const liveRegion = document.getElementById('replay-note')!;
    expect(liveRegion).toHaveAttribute('role', 'status');
    expect(inertRoot.contains(liveRegion)).toBe(false);
    expect(liveRegion).toHaveTextContent(/Movimiento reducido activo/i);

    await first.user.click(screen.getByRole('button', { name: /Saltar/i }));
    await waitFor(() => {
      expect(document.documentElement).not.toHaveClass('is-concealing');
      expect(document.documentElement).not.toHaveClass('is-gentle');
    });
    expect(window.localStorage.getItem('ml-revealed')).toBe('1');
    first.unmount();

    // Repeat visit with reduced motion skips
    const repeat = renderPortfolio({
      reducedMotion: true,
      storage: { 'ml-revealed': '1' },
    });
    expect(document.documentElement).not.toHaveClass('is-concealing');
    expect(screen.queryByRole('button', { name: /Saltar/i })).not.toBeInTheDocument();
    repeat.unmount();

    // ?intro=1 with reduced motion in English plays gentle fade with English announcement
    renderPortfolio({
      url: '/?lang=en&intro=1',
      reducedMotion: true,
      storage: { 'ml-revealed': '1' },
    });
    expect(document.documentElement).toHaveClass('is-concealing', 'is-gentle');
    expect(screen.getByRole('button', { name: /Skip/i })).toBeVisible();
    expect(document.getElementById('replay-note')).toHaveTextContent(/Reduced motion is on/i);
  });

  it('never shows the veil under forced-colors: active, even on Primera visita or ?intro=1', () => {
    const first = renderPortfolio({ forcedColors: true, firstVisit: true });
    expect(document.documentElement).not.toHaveClass('is-concealing');
    expect(screen.queryByRole('button', { name: /Saltar/i })).not.toBeInTheDocument();
    first.unmount();

    renderPortfolio({ url: '/?intro=1', forcedColors: true });
    expect(document.documentElement).not.toHaveClass('is-concealing');
    expect(screen.queryByRole('button', { name: /Saltar/i })).not.toBeInTheDocument();
  });

  it('moves focus immediately to Skip on Primera visita, sets inert, traps Tab on Skip, finishes on Escape, restores focus to #main, and works under StrictMode', async () => {
    const { container } = renderPortfolio({ strictMode: true, firstVisit: true });

    const inertRoot = container.querySelector('.page-inert-root')!;
    const veil = document.getElementById('concealment')!;
    const skipBtn = screen.getByRole('button', { name: /Saltar/i });

    expect(inertRoot).toHaveAttribute('inert');
    expect(veil).not.toHaveAttribute('hidden');
    expect(veil).toHaveClass('run');
    // Immediately focused inside the veil even before pressing Tab
    expect(skipBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab' });
    expect(skipBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(skipBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(inertRoot).not.toHaveAttribute('inert');
      expect(veil).toHaveAttribute('hidden');
      expect(document.getElementById('main')).toHaveFocus();
    });
    expect(window.localStorage.getItem('ml-revealed')).toBe('1');
  });

  it('finishes Revelación via backdrop click, veil animationEnd (ignoring bubbled child events), and safety timer', async () => {
    // 1. Backdrop click
    const r1 = renderPortfolio({ firstVisit: true });
    fireEvent.click(document.getElementById('concealment')!);
    await waitFor(() => {
      expect(document.getElementById('concealment')).toHaveAttribute('hidden');
      expect(document.getElementById('main')).toHaveFocus();
    });
    expect(window.localStorage.getItem('ml-revealed')).toBe('1');
    r1.unmount();

    // 2. animationEnd on .veil-layer (child svg animationEnd must NOT prematurely finish)
    const r2 = renderPortfolio({ firstVisit: true });
    const veilLayer = document.querySelector('.veil-layer')!;
    const childSvg = veilLayer.querySelector('svg')!;
    fireEvent.animationEnd(childSvg);
    expect(document.getElementById('concealment')).not.toHaveAttribute('hidden');

    fireEvent.animationEnd(veilLayer);
    await waitFor(() => {
      expect(document.getElementById('concealment')).toHaveAttribute('hidden');
    });
    expect(window.localStorage.getItem('ml-revealed')).toBe('1');
    r2.unmount();

    // 3. Safety timer fallback (2200ms)
    vi.useFakeTimers();
    try {
      const r4 = renderPortfolio({ firstVisit: true });
      expect(document.getElementById('concealment')).not.toHaveAttribute('hidden');

      act(() => {
        vi.advanceTimersByTime(2200);
      });

      expect(document.getElementById('concealment')).toHaveAttribute('hidden');
      expect(window.localStorage.getItem('ml-revealed')).toBe('1');
      expect(document.getElementById('main')).toHaveFocus();
      r4.unmount();
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders Replay button in development and preview modes, replays with focus restoration to trigger, and omits it completely in production', async () => {
    // Development mode: button exists, replays, focuses Skip, and restores focus to trigger button
    const dev = renderPortfolio({
      buildMode: 'development',
      storage: { 'ml-revealed': '1' },
      strictMode: true,
    });
    const replayBtn = screen.getByRole('button', { name: 'Repetir revelación' });
    expect(replayBtn).toBeInTheDocument();

    const inertRoot = dev.container.querySelector('.page-inert-root')!;
    await dev.user.click(replayBtn);

    const skipBtn = screen.getByRole('button', { name: /Saltar/i });
    expect(inertRoot).toHaveAttribute('inert');
    expect(skipBtn).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(inertRoot).not.toHaveAttribute('inert');
      expect(replayBtn).toHaveFocus();
    });
    dev.unmount();

    // Preview mode: button exists (and translates to English)
    const preview = renderPortfolio({
      buildMode: 'preview',
      url: '/?lang=en&revealed=1',
      reducedMotion: true,
    });
    const previewReplay = screen.getByRole('button', { name: 'Replay reveal' });
    expect(previewReplay).toBeInTheDocument();

    await preview.user.click(previewReplay);
    expect(document.documentElement).toHaveClass('is-concealing', 'is-gentle');
    expect(document.getElementById('replay-note')).toHaveTextContent(/Reduced motion is on/i);
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(previewReplay).toHaveFocus();
    });
    preview.unmount();

    // Production mode: Replay button MUST NOT exist in the DOM at all (ADR-0001)
    const prod = renderPortfolio({
      buildMode: 'production',
      storage: { 'ml-revealed': '1' },
    });
    expect(screen.queryByRole('button', { name: /Repetir revelación|Replay reveal/i })).not.toBeInTheDocument();
    expect(prod.container.querySelector('.js-replay')).toBeNull();
    prod.unmount();
  });

  it('aims the veil seal onto the Hero #seal when visible in the viewport', () => {
    const origWidth = window.innerWidth;
    const origHeight = window.innerHeight;
    const origGetRect = SVGElement.prototype.getBoundingClientRect;
    const origOffsetWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth');

    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1280 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 });
    SVGElement.prototype.getBoundingClientRect = function () {
      if (this.id === 'seal') {
        return {
          left: 880,
          top: 140,
          right: 1180,
          bottom: 440,
          width: 300,
          height: 300,
          x: 880,
          y: 140,
          toJSON: () => ({}),
        };
      }
      return origGetRect.call(this);
    };
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
      configurable: true,
      get() {
        if (this.classList.contains('veil-seal')) return 400;
        return 0;
      },
    });

    try {
      renderPortfolio({ firstVisit: true });
      const veil = document.getElementById('concealment')!;
      expect(veil).toHaveClass('run', 'lands');
      // Target center (1030, 290) minus viewport center (640, 400) = (+390px, -110px), scale 300/400 = 0.75
      expect(veil.style.getPropertyValue('--tx')).toBe('390.0px');
      expect(veil.style.getPropertyValue('--ty')).toBe('-110.0px');
      expect(veil.style.getPropertyValue('--k')).toBe('0.7500');
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: origWidth });
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: origHeight });
      SVGElement.prototype.getBoundingClientRect = origGetRect;
      if (origOffsetWidth) {
        Object.defineProperty(HTMLElement.prototype, 'offsetWidth', origOffsetWidth);
      } else {
        delete (HTMLElement.prototype as { offsetWidth?: number }).offsetWidth;
      }
    }
  });
});
