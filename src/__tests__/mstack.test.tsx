import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { METRICS } from '../data/metrics';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('mstack section (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('renders the #mstack chapter between App Calorías and Projects with the 5-phase orbit and 4-level governance scale with accessible names in ES and EN', async () => {
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const section = document.getElementById('mstack');
    expect(section).not.toBeNull();
    expect(section).toHaveAccessibleName('mstack');

    const calorias = document.getElementById('calorias');
    const proyectos = document.getElementById('proyectos');
    expect(calorias).not.toBeNull();
    expect(proyectos).not.toBeNull();
    expect(
      calorias!.compareDocumentPosition(section!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      section!.compareDocumentPosition(proyectos!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    const inSection = within(section!);
    expect(inSection.getByRole('heading', { level: 2, name: 'mstack' })).toBeInTheDocument();
    expect(inSection.getByText(/Open source, MIT/i)).toBeInTheDocument();

    const orbitEs = inSection.getByRole('list', {
      name: /órbita de cinco fases.*spec.*tickets.*TDD.*verificación.*PR/i,
    });
    const phasesEs = within(orbitEs)
      .getAllByRole('listitem')
      .map((item) => item.textContent?.trim());
    expect(phasesEs).toEqual(['spec', 'tickets', 'TDD', 'verificación', 'PR']);

    const govEs = inSection.getByRole('list', {
      name: /governance.*LOW.*MEDIUM.*HIGH.*CRITICAL/i,
    });
    const levelsEs = within(govEs)
      .getAllByRole('listitem')
      .map((item) => item.textContent?.trim());
    expect(levelsEs).toEqual(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);

    await user.click(screen.getByRole('button', { name: 'EN' }));

    const orbitEn = inSection.getByRole('list', {
      name: /five-phase orbit.*spec.*tickets.*TDD.*verify.*PR/i,
    });
    const phasesEn = within(orbitEn)
      .getAllByRole('listitem')
      .map((item) => item.textContent?.trim());
    expect(phasesEn).toEqual(['spec', 'tickets', 'TDD', 'verify', 'PR']);

    const govEn = inSection.getByRole('list', {
      name: /governance.*LOW.*MEDIUM.*HIGH.*CRITICAL/i,
    });
    const levelsEn = within(govEn)
      .getAllByRole('listitem')
      .map((item) => item.textContent?.trim());
    expect(levelsEn).toEqual(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);
  });

  it('frames skills honestly with credit, highlights original contributions, renders metrics from METRICS.mstack, and links visibly to the public repository in ES and EN', async () => {
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });
    const section = document.getElementById('mstack')!;
    const inSection = within(section);

    // Honest CV framing in ES
    expect(section).toHaveTextContent(
      /mayoría de las skills son adaptadas de stacks públicos, con crédito/i,
    );
    expect(section).toHaveTextContent(/revisión cross-model/i);
    expect(section).toHaveTextContent(/Claude \+ Gemini/i);
    expect(section).toHaveTextContent(/council/i);
    expect(section).toHaveTextContent(/Security Council/i);
    expect(section).toHaveTextContent(/gates por riesgo/i);
    expect(section).toHaveTextContent(/propio workflow/i);
    expect(section).toHaveTextContent(/CI en GitHub Actions/i);

    // Metrics from METRICS.mstack (54 merged PRs, 74 closed issues, 20 skills)
    const metricsEs = inSection.getByRole('list', { name: 'Cifras de mstack' });
    const metricItemsEs = within(metricsEs)
      .getAllByRole('listitem')
      .map((item) => item.textContent?.trim());
    expect(metricItemsEs).toEqual([
      `${METRICS.mstack.mergedPrs} PRs mergeados`,
      `${METRICS.mstack.closedIssues} issues cerrados`,
      `${METRICS.mstack.skills} skills`,
    ]);
    expect(metricItemsEs).toEqual(['54 PRs mergeados', '74 issues cerrados', '20 skills']);

    // Visible repo link in ES
    const repoLinkEs = inSection.getByRole('link', {
      name: /Ver repositorio.*\(abre en una pestaña nueva\)/i,
    });
    expect(repoLinkEs).toHaveAttribute('href', 'https://github.com/MatiasLimina/mstack');
    expect(repoLinkEs).toHaveAttribute('target', '_blank');
    expect(repoLinkEs).toHaveAttribute('rel', 'noopener noreferrer');

    await user.click(screen.getByRole('button', { name: 'EN' }));

    // Honest CV framing in EN
    expect(section).toHaveTextContent(
      /most skills are adapted from public stacks, with credit/i,
    );
    expect(section).toHaveTextContent(/cross-model review/i);
    expect(section).toHaveTextContent(/Claude \+ Gemini/i);
    expect(section).toHaveTextContent(/council/i);
    expect(section).toHaveTextContent(/Security Council/i);
    expect(section).toHaveTextContent(/risk-based.*gates|governance gates/i);
    expect(section).toHaveTextContent(/own workflow/i);
    expect(section).toHaveTextContent(/GitHub Actions CI/i);

    // Metrics in EN
    const metricsEn = inSection.getByRole('list', { name: 'mstack metrics' });
    const metricItemsEn = within(metricsEn)
      .getAllByRole('listitem')
      .map((item) => item.textContent?.trim());
    expect(metricItemsEn).toEqual([
      `${METRICS.mstack.mergedPrs} merged PRs`,
      `${METRICS.mstack.closedIssues} closed issues`,
      `${METRICS.mstack.skills} skills`,
    ]);
    expect(metricItemsEn).toEqual(['54 merged PRs', '74 closed issues', '20 skills']);

    // Visible repo link in EN
    const repoLinkEn = inSection.getByRole('link', {
      name: /View repository.*\(opens in a new tab\)/i,
    });
    expect(repoLinkEn).toHaveAttribute('href', 'https://github.com/MatiasLimina/mstack');
    expect(repoLinkEn).toHaveAttribute('target', '_blank');
    expect(repoLinkEn).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('places mstack in Header navigation strictly between App Calorías and Proyectos / Projects', async () => {
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const navEs = screen.getByRole('navigation', { name: 'Secciones' });
    const linksEs = within(navEs).getAllByRole('link');
    const labelsEs = linksEs.map((link) => link.textContent?.trim());
    const hrefsEs = linksEs.map((link) => link.getAttribute('href'));

    const calIdxEs = labelsEs.indexOf('App Calorías');
    const mstackIdxEs = labelsEs.indexOf('mstack');
    const projIdxEs = labelsEs.indexOf('Proyectos');
    expect(calIdxEs).toBeGreaterThanOrEqual(0);
    expect(mstackIdxEs).toBe(calIdxEs + 1);
    expect(projIdxEs).toBe(mstackIdxEs + 1);
    expect(hrefsEs[mstackIdxEs]).toBe('#mstack');

    await user.click(screen.getByRole('button', { name: 'EN' }));

    const navEn = screen.getByRole('navigation', { name: 'Sections' });
    const linksEn = within(navEn).getAllByRole('link');
    const labelsEn = linksEn.map((link) => link.textContent?.trim());
    const hrefsEn = linksEn.map((link) => link.getAttribute('href'));

    const calIdxEn = labelsEn.indexOf('App Calorías');
    const mstackIdxEn = labelsEn.indexOf('mstack');
    const projIdxEn = labelsEn.indexOf('Projects');
    expect(calIdxEn).toBeGreaterThanOrEqual(0);
    expect(mstackIdxEn).toBe(calIdxEn + 1);
    expect(projIdxEn).toBe(mstackIdxEn + 1);
    expect(hrefsEn[mstackIdxEn]).toBe('#mstack');
  });

  it('closes the App Calorías Lámina with a Construida con mstack / Built with mstack link to #mstack', async () => {
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const calorias = document.getElementById('calorias')!;
    const inCalorias = within(calorias);

    const closingLinkEs = inCalorias.getByRole('link', { name: 'Construida con mstack' });
    expect(closingLinkEs).toHaveAttribute('href', '#mstack');

    // Verify it appears at the end of the Lámina (after the capability buttons)
    const lastCapBtn = inCalorias.getByRole('button', { name: 'Seguimiento real' });
    expect(
      lastCapBtn.compareDocumentPosition(closingLinkEs) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'EN' }));

    const closingLinkEn = inCalorias.getByRole('link', { name: 'Built with mstack' });
    expect(closingLinkEn).toHaveAttribute('href', '#mstack');
  });
});
