import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ContactSection } from '../components/ContactSection';
import { HeroSection } from '../components/HeroSection';
import { NightVanillaDefs } from '../components/NightVanillaDefs';
import { NightVanillaThreshold } from '../components/NightVanillaThreshold';
import { renderSection, resetSectionEnvironment } from '../test/renderSection';

describe('Night Vanilla en los umbrales (Seam 1)', () => {
  afterEach(() => {
    resetSectionEnvironment();
  });

  it('renders static Night Vanilla thresholds below Hero content and before Contact content with dual framing and 3 depth planes', () => {
    renderSection(
      <>
        <HeroSection />
        <ContactSection />
      </>,
    );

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
    const { container } = renderSection(
      <>
        <NightVanillaDefs />
        <NightVanillaThreshold variant="hero" />
        <NightVanillaThreshold variant="contact" />
      </>,
    );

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
    const { container } = renderSection(
      <>
        <NightVanillaDefs />
        <NightVanillaThreshold variant="hero" />
        <NightVanillaThreshold variant="contact" />
      </>,
    );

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
});
