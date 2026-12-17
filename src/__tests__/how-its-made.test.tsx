import { within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Banda Cómo está hecha (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('renders the full-width "Cómo está hecha" / "How it is built" band inside #calorias immediately without clicking any tab', () => {
    const first = renderPortfolio();

    const section = document.getElementById('calorias');
    expect(section).not.toBeNull();
    const inSection = within(section!);

    const bandHeading = inSection.getByRole('heading', { level: 3, name: 'Cómo está hecha' });
    expect(bandHeading).toBeVisible();

    const band = bandHeading.closest('section');
    expect(band).not.toBeNull();
    expect(within(band!).queryByRole('tablist')).not.toBeInTheDocument();
    expect(within(band!).queryByRole('tab')).not.toBeInTheDocument();

    first.unmount();

    renderPortfolio({ url: '/?lang=en' });

    const enSection = document.getElementById('calorias');
    expect(enSection).not.toBeNull();
    const enHeading = within(enSection!).getByRole('heading', { level: 3, name: 'How it is built' });
    expect(enHeading).toBeVisible();
  });

  it('renders the local-first architecture diagram (desktop and mobile SVGs with markers) with full accessible descriptions in ES and EN', () => {
    const first = renderPortfolio();

    expect(document.getElementById('mk')).not.toBeNull();
    expect(document.getElementById('mk-x')).not.toBeNull();

    const bandEs = within(document.getElementById('calorias')!)
      .getByRole('heading', { level: 3, name: 'Cómo está hecha' })
      .closest('section')!;
    const diagramsEs = within(bandEs).getAllByRole('img', {
      name: /arquitectura local-first de App Calorías/i,
    });
    expect(diagramsEs).toHaveLength(2);
    expect(diagramsEs[0]).toHaveAttribute('viewBox', '0 0 900 272');
    expect(diagramsEs[1]).toHaveAttribute('viewBox', '0 0 340 600');

    for (const diagram of diagramsEs) {
      expect(diagram).toHaveAccessibleDescription(/IndexedDB/i);
      expect(diagram).toHaveAccessibleDescription(/ADR 0001/i);
      expect(diagram).toHaveAccessibleDescription(/solo el prompt sale, a mano, hacia el chat del usuario/i);
      expect(diagram).toHaveAccessibleDescription(/ADR 0002/i);
      expect(diagram.querySelector('[marker-end="url(#mk)"]')).not.toBeNull();
      expect(diagram.querySelector('[marker-end="url(#mk-x)"]')).not.toBeNull();
    }

    first.unmount();

    renderPortfolio({ url: '/?lang=en' });

    const bandEn = within(document.getElementById('calorias')!)
      .getByRole('heading', { level: 3, name: 'How it is built' })
      .closest('section')!;
    const diagramsEn = within(bandEn).getAllByRole('img', {
      name: /App Calorías local-first architecture/i,
    });
    expect(diagramsEn).toHaveLength(2);

    for (const diagram of diagramsEn) {
      expect(diagram).toHaveAccessibleDescription(/IndexedDB/i);
      expect(diagram).toHaveAccessibleDescription(/ADR 0001/i);
      expect(diagram).toHaveAccessibleDescription(/only the prompt leaves, by hand, to the user’s own chat/i);
      expect(diagram).toHaveAccessibleDescription(/ADR 0002/i);
    }
  });

  it('renders the four summarized ADRs (0001, 0002, 0004, 0007) and cites the total 8 ADRs in ES and EN', () => {
    const first = renderPortfolio();

    const bandEs = within(document.getElementById('calorias')!)
      .getByRole('heading', { level: 3, name: 'Cómo está hecha' })
      .closest('section')!;
    const inBandEs = within(bandEs);

    const adrsListEs = inBandEs.getByText('0001').closest('dl');
    expect(adrsListEs).not.toBeNull();
    const inAdrsEs = within(adrsListEs!);
    expect(inAdrsEs.getByText('0001')).toBeVisible();
    expect(inAdrsEs.getByText('0002')).toBeVisible();
    expect(inAdrsEs.getByText('0004')).toBeVisible();
    expect(inAdrsEs.getByText('0007')).toBeVisible();
    expect(inAdrsEs.getByText(/IndexedDB vía Dexie\. No hay backend propio\./i)).toBeVisible();
    expect(inAdrsEs.getByText(/chat del propio usuario/i)).toBeVisible();
    expect(inAdrsEs.getByText(/reglas de sombra/i)).toBeVisible();
    expect(inAdrsEs.getByText(/restore es parcial/i)).toBeVisible();
    expect(inBandEs.getByText('Cuatro de los 8 ADRs del repositorio, resumidos.')).toBeVisible();

    first.unmount();

    renderPortfolio({ url: '/?lang=en' });

    const bandEn = within(document.getElementById('calorias')!)
      .getByRole('heading', { level: 3, name: 'How it is built' })
      .closest('section')!;
    const inBandEn = within(bandEn);

    const adrsListEn = inBandEn.getByText('0001').closest('dl');
    expect(adrsListEn).not.toBeNull();
    const inAdrsEn = within(adrsListEn!);
    expect(inAdrsEn.getByText('0001')).toBeVisible();
    expect(inAdrsEn.getByText('0002')).toBeVisible();
    expect(inAdrsEn.getByText('0004')).toBeVisible();
    expect(inAdrsEn.getByText('0007')).toBeVisible();
    expect(inAdrsEn.getByText(/IndexedDB through Dexie\. There is no backend of its own\./i)).toBeVisible();
    expect(inAdrsEn.getByText(/user’s own chat/i)).toBeVisible();
    expect(inAdrsEn.getByText(/shadowing rules/i)).toBeVisible();
    expect(inAdrsEn.getByText(/Restore is partial/i)).toBeVisible();
    expect(inBandEn.getByText('Four of the repository’s 8 ADRs, summarized.')).toBeVisible();
  });

  it('renders the 49-star test sky, summary metrics, all 4 verification layers without per-layer counts, and zero links to AppCaloriasPersonal', () => {
    const first = renderPortfolio();

    const caloriasEs = document.getElementById('calorias')!;
    const bandEs = within(caloriasEs)
      .getByRole('heading', { level: 3, name: 'Cómo está hecha' })
      .closest('section')!;
    const inBandEs = within(bandEs);

    const skySvg = bandEs.querySelector('svg.test-sky');
    expect(skySvg).not.toBeNull();
    expect(skySvg!.querySelectorAll('use[href="#star4"]')).toHaveLength(49);
    expect(skySvg!.querySelectorAll('path').length).toBeGreaterThanOrEqual(4);
    expect(inBandEs.getByText('Una estrella por archivo de tests.')).toBeVisible();

    expect(inBandEs.getByText(/archivos de tests con Vitest/i)).toHaveTextContent(/49\s+archivos de tests con Vitest/i);
    expect(inBandEs.getByText('ADRs')).toHaveTextContent(/8\s+ADRs/i);
    expect(inBandEs.getByText('GLOSSARY.md')).toBeVisible();

    const layersHeadingEs = inBandEs.getByRole('heading', {
      level: 4,
      name: 'Qué capas cubre la verificación',
    });
    const layersSectionEs = layersHeadingEs.closest('section')!;
    const layerItemsEs = layersSectionEs.querySelectorAll('dl > div');
    expect(layerItemsEs).toHaveLength(4);
    expect(within(layersSectionEs).getByText('Dominio nutricional y catálogo')).toBeVisible();
    expect(within(layersSectionEs).getByText(/Captura multimodal/i)).toBeVisible();
    expect(within(layersSectionEs).getByText('Persistencia IndexedDB y restore parcial')).toBeVisible();
    expect(within(layersSectionEs).getByText('Verificación E2E en Edge headless')).toBeVisible();

    for (const item of layerItemsEs) {
      expect(item.textContent ?? '').not.toMatch(/\b\d+\b/);
    }

    for (const link of caloriasEs.querySelectorAll('a')) {
      expect(link.getAttribute('href') ?? '').not.toContain('AppCaloriasPersonal');
    }
    expect(bandEs.textContent ?? '').not.toContain('AppCaloriasPersonal');

    first.unmount();

    renderPortfolio({ url: '/?lang=en' });

    const caloriasEn = document.getElementById('calorias')!;
    const bandEn = within(caloriasEn)
      .getByRole('heading', { level: 3, name: 'How it is built' })
      .closest('section')!;
    const inBandEn = within(bandEn);

    expect(bandEn.querySelectorAll('svg.test-sky use[href="#star4"]')).toHaveLength(49);
    expect(inBandEn.getByText('One star per test file.')).toBeVisible();
    expect(inBandEn.getByText(/Vitest test files/i)).toHaveTextContent(/49\s+Vitest test files/i);
    expect(inBandEn.getByText('ADRs')).toHaveTextContent(/8\s+ADRs/i);
    expect(inBandEn.getByText('GLOSSARY.md')).toBeVisible();

    const layersHeadingEn = inBandEn.getByRole('heading', {
      level: 4,
      name: 'Which layers the verification covers',
    });
    const layersSectionEn = layersHeadingEn.closest('section')!;
    const layerItemsEn = layersSectionEn.querySelectorAll('dl > div');
    expect(layerItemsEn).toHaveLength(4);
    expect(within(layersSectionEn).getByText('Nutrition domain and catalog')).toBeVisible();
    expect(within(layersSectionEn).getByText(/Multimodal capture/i)).toBeVisible();
    expect(within(layersSectionEn).getByText('IndexedDB persistence and partial restore')).toBeVisible();
    expect(within(layersSectionEn).getByText('End-to-end verification in headless Edge')).toBeVisible();

    for (const item of layerItemsEn) {
      expect(item.textContent ?? '').not.toMatch(/\b\d+\b/);
    }

    for (const link of caloriasEn.querySelectorAll('a')) {
      expect(link.getAttribute('href') ?? '').not.toContain('AppCaloriasPersonal');
    }
    expect(bandEn.textContent ?? '').not.toContain('AppCaloriasPersonal');
  });
});
