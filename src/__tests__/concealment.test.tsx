import { fireEvent, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Concealment y Revelación — política y accesibilidad (Seam 1)', () => {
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
});
