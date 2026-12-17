import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Night Vanilla en los umbrales (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('renders static Night Vanilla thresholds below Hero content and before Contact content with dual framing and 3 depth planes', () => {
    renderPortfolio({ navigatorLanguage: 'es-AR' });

    const hero = screen.getByRole('region', { name: 'Matías Limina' });
    const contact = screen.getByRole('region', { name: 'Contacto' });

    const heroThreshold = hero.querySelector<HTMLElement>('.nv-threshold--hero');
    const contactThreshold = contact.querySelector<HTMLElement>('.nv-threshold--contact');

    expect(heroThreshold).not.toBeNull();
    expect(contactThreshold).not.toBeNull();

    // Threshold 1 sits cleanly AFTER Hero content so flowers never climb behind text
    const heroFolio = hero.querySelector('.folio.grid');
    expect(heroFolio).not.toBeNull();
    expect(
      heroFolio!.compareDocumentPosition(heroThreshold!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    // Threshold 2 sits cleanly BEFORE Contact heading & content
    const contactHead = contact.querySelector('.chapter-head');
    expect(contactHead).not.toBeNull();
    expect(
      contactThreshold!.compareDocumentPosition(contactHead!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    for (const threshold of [heroThreshold!, contactThreshold!]) {
      const wide = threshold.querySelector<SVGSVGElement>('svg.nv-threshold-wide');
      const narrow = threshold.querySelector<SVGSVGElement>('svg.nv-threshold-narrow');

      expect(wide).not.toBeNull();
      expect(narrow).not.toBeNull();

      expect(wide).toHaveAttribute('viewBox', '0 -60 1200 320');
      expect(wide).toHaveAttribute('preserveAspectRatio', 'xMidYMax slice');

      expect(narrow).toHaveAttribute('viewBox', '0 -56 400 296');
      expect(narrow).toHaveAttribute('preserveAspectRatio', 'xMidYMax meet');

      for (const svg of [wide!, narrow!]) {
        expect(svg.querySelector('g.nv-far')).not.toBeNull();
        expect(svg.querySelector('g.nv-mid')).not.toBeNull();
        expect(svg.querySelector('g.nv-near')).not.toBeNull();
        expect(svg.querySelectorAll('use[href^="#nv"]').length).toBeGreaterThanOrEqual(8);
      }
    }
  });

  it('mounts shared botanical <defs> for all 4 species (9 variants) using CSS visual tokens and zero hardcoded v1 hex colors', () => {
    const { container } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const defsSvg = container.querySelector<SVGSVGElement>('svg[data-night-vanilla-defs]');
    expect(defsSvg).not.toBeNull();
    expect(container.querySelectorAll('svg[data-night-vanilla-defs]')).toHaveLength(1);

    const requiredIds = [
      'nvPetal',
      'nvBell',
      'nvOrb',
      'nvFog',
      'nvMid',
      'nvBloom',
      'nvA1',
      'nvA1v',
      'nvA1c',
      'nvA2',
      'nvA2v',
      'nvA2c',
      'nvA3',
      'nvA3v',
      'nvA3c',
      'nvB1',
      'nvB1v',
      'nvB1c',
      'nvB2',
      'nvB2v',
      'nvB2c',
      'nvC1',
      'nvC1v',
      'nvC1c',
      'nvC2',
      'nvC2v',
      'nvC2c',
      'nvD1',
      'nvD1v',
      'nvD1c',
      'nvD2',
      'nvD2v',
      'nvD2c',
    ];

    for (const id of requiredIds) {
      expect(defsSvg!.querySelector(`#${id}`), `missing #${id}`).not.toBeNull();
    }

    // Every <use href="#..."> in both thresholds must resolve to an existing definition in NightVanillaDefs
    const uses = container.querySelectorAll<SVGUseElement>('.nv-threshold use[href]');
    expect(uses.length).toBeGreaterThan(0);
    for (const useEl of uses) {
      const href = useEl.getAttribute('href')!;
      expect(href.startsWith('#nv')).toBe(true);
      expect(defsSvg!.querySelector(href), `broken reference ${href}`).not.toBeNull();
    }

    // Collect all SVG markup belonging to Night Vanilla (defs + both thresholds)
    const nvSvgs = [
      defsSvg!,
      ...Array.from(container.querySelectorAll<SVGSVGElement>('.nv-threshold svg')),
    ];
    expect(nvSvgs).toHaveLength(5);

    const forbiddenHardcodedHex = [
      '#38bdf8',
      '#7dd3fc',
      '#bae6fd',
      '#e0f2fe',
      '#f0f9ff',
      '#f8fdff',
      '#173b66',
      '#0c1930',
    ];

    let tokenColorUsages = 0;
    for (const svg of nvSvgs) {
      const markup = svg.outerHTML.toLowerCase();
      for (const hex of forbiddenHardcodedHex) {
        expect(markup).not.toContain(hex);
      }
      // Every color attribute (stop-color, fill, stroke) that isn't 'none' or 'url(...)' must use var(--...)
      for (const el of svg.querySelectorAll('[stop-color], [fill], [stroke]')) {
        for (const attr of ['stop-color', 'fill', 'stroke']) {
          const val = el.getAttribute(attr);
          if (!val || val === 'none' || val.startsWith('url(#nv')) {
            continue;
          }
          expect(val, `expected CSS variable in ${attr} on <${el.tagName}>`).toMatch(
            /^var\(--[a-z0-9-]+\)$/,
          );
          tokenColorUsages += 1;
        }
      }
    }

    expect(tokenColorUsages).toBeGreaterThan(20);
  });

  it('keeps Night Vanilla strictly decorative, hidden from screen readers, and free of canvas elements', () => {
    const { container } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    // Zero <canvas> elements anywhere in the portfolio
    expect(container.querySelectorAll('canvas')).toHaveLength(0);

    const defsSvg = container.querySelector<SVGSVGElement>('svg[data-night-vanilla-defs]')!;
    expect(defsSvg).toHaveAttribute('aria-hidden', 'true');
    expect(defsSvg).toHaveAttribute('focusable', 'false');

    const thresholds = container.querySelectorAll<HTMLElement>('.nv-threshold');
    expect(thresholds).toHaveLength(2);

    for (const threshold of thresholds) {
      expect(threshold).toHaveAttribute('aria-hidden', 'true');
      // Zero interactive or focusable elements inside decorative thresholds
      expect(
        threshold.querySelectorAll('a, button, input, select, textarea, [tabindex]'),
      ).toHaveLength(0);

      const svgs = threshold.querySelectorAll<SVGSVGElement>('svg');
      expect(svgs).toHaveLength(2);
      for (const svg of svgs) {
        expect(svg).toHaveAttribute('aria-hidden', 'true');
        expect(svg).toHaveAttribute('focusable', 'false');
      }
    }
  });

  it('styles Night Vanilla via src/styles/night-vanilla.css derived from tokens.css with dual framing at <=640px and zero animation', () => {
    const cssPath = resolve(process.cwd(), 'src', 'styles', 'night-vanilla.css');
    expect(existsSync(cssPath)).toBe(true);

    const mainTsx = readFileSync(resolve(process.cwd(), 'src', 'main.tsx'), 'utf8');
    expect(mainTsx).toContain("./styles/night-vanilla.css");

    const css = readFileSync(cssPath, 'utf8');
    // Zero CSS animations, keyframes, or transitions
    expect(css).not.toMatch(/@keyframes/i);
    expect(css).not.toMatch(/\banimation\b\s*:/i);
    expect(css).not.toMatch(/\banimation-[a-z-]+\s*:/i);
    expect(css).not.toMatch(/\btransition\b\s*:/i);

    // Every --nv-* custom property derives from Evernight tokens.css variables (zero raw hex colors)
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    const nvTokenRefs = [
      '--nv-fog-base',
      '--nv-fog-deep',
      '--nv-glow',
      '--nv-stem',
      '--nv-petal-mid',
      '--nv-petal-light',
      '--nv-vein',
      '--nv-core',
    ];
    for (const token of nvTokenRefs) {
      expect(css).toContain(`${token}:`);
    }
    expect(css).toContain('var(--vanilla)');
    expect(css).toContain('var(--vanilla-pale)');
    expect(css).toContain('var(--slate-deep)');

    // Dual framing switches at max-width: 640px and ignores pointer events
    expect(css).toMatch(/@media\s*\(max-width:\s*640px\)/);
    expect(css).toContain('.nv-threshold-wide');
    expect(css).toContain('.nv-threshold-narrow');
    expect(css).not.toContain('.flora');
    expect(css).toContain('pointer-events: none');
  });
});
