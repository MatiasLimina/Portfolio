import { fireEvent, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Tendencia 7d interactiva y Completar el día (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('selects a day from either an SVG point or a day button, keeps both synchronized with readout, and announces "<día>: <valor> kg" in a dedicated polite live region', async () => {
    const { user } = renderPortfolio({ storage: { 'ml-revealed': '1' } });

    const section = document.getElementById('calorias')!;
    const inSection = within(section);

    await user.click(inSection.getByRole('tab', { name: 'Tendencia 7d' }));
    const progresoPanel = inSection.getByRole('tabpanel', { name: 'Tendencia 7d' });
    expect(progresoPanel).toBeVisible();

    const daysGroup = within(progresoPanel).getByRole('group', { name: /Elegí un día/i });
    const dayButtons = within(daysGroup).getAllByRole('button');
    expect(dayButtons).toHaveLength(7);

    // Default selection is the last day (Martes, 77,7 kg)
    expect(dayButtons[6]).toHaveAttribute('aria-pressed', 'true');
    expect(progresoPanel).toHaveTextContent('Martes');
    expect(progresoPanel).toHaveTextContent('77,7 kg');

    // Dedicated polite live region distinct from #copy-status and #replay-note
    const liveRegion = document.getElementById('trend-readout');
    expect(liveRegion).not.toBeNull();
    expect(liveRegion).toHaveAttribute('aria-live', 'polite');
    expect(liveRegion?.id).not.toBe('copy-status');
    expect(liveRegion?.id).not.toBe('replay-note');

    // Click an SVG point (index 0: Miércoles, 78,6 kg) with generous hit circle
    const hitCircles = progresoPanel.querySelectorAll<SVGCircleElement>('circle.cal-hit');
    expect(hitCircles).toHaveLength(7);
    expect(Number(hitCircles[0].getAttribute('r'))).toBeGreaterThanOrEqual(18);

    fireEvent.click(hitCircles[0]);

    expect(dayButtons[0]).toHaveAttribute('aria-pressed', 'true');
    expect(dayButtons[6]).toHaveAttribute('aria-pressed', 'false');
    expect(progresoPanel.querySelectorAll('circle.cal-pt.is-on')).toHaveLength(1);
    expect(progresoPanel.querySelectorAll('circle.cal-pt')[0]).toHaveClass('is-on');
    expect(progresoPanel).toHaveTextContent('Miércoles');
    expect(progresoPanel).toHaveTextContent('78,6 kg');
    expect(liveRegion).toHaveTextContent('Miércoles: 78,6 kg');

    // Click a day button (index 5: Lunes, 77,9 kg)
    await user.click(dayButtons[5]);

    expect(dayButtons[5]).toHaveAttribute('aria-pressed', 'true');
    expect(dayButtons[0]).toHaveAttribute('aria-pressed', 'false');
    expect(progresoPanel.querySelectorAll('circle.cal-pt')[5]).toHaveClass('is-on');
    expect(progresoPanel.querySelectorAll('circle.cal-pt')[0]).not.toHaveClass('is-on');
    expect(progresoPanel).toHaveTextContent('Lunes');
    expect(progresoPanel).toHaveTextContent('77,9 kg');
    expect(liveRegion).toHaveTextContent('Lunes: 77,9 kg');
  });

  it('moves both selection and DOM focus with ArrowRight, ArrowLeft (wrapping both ends), Home, and End', async () => {
    const { user } = renderPortfolio({ storage: { 'ml-revealed': '1' } });

    const section = document.getElementById('calorias')!;
    const inSection = within(section);

    await user.click(inSection.getByRole('tab', { name: 'Tendencia 7d' }));
    const progresoPanel = inSection.getByRole('tabpanel', { name: 'Tendencia 7d' });
    const daysGroup = within(progresoPanel).getByRole('group', { name: /Elegí un día/i });
    const dayButtons = within(daysGroup).getAllByRole('button');
    const liveRegion = document.getElementById('trend-readout')!;

    // Start focused on last day (index 6: Martes)
    dayButtons[6].focus();
    expect(dayButtons[6]).toHaveFocus();

    // ArrowRight wraps from last (index 6) -> first (index 0: Miércoles, 78,6 kg)
    await user.keyboard('{ArrowRight}');
    expect(dayButtons[0]).toHaveFocus();
    expect(dayButtons[0]).toHaveAttribute('aria-pressed', 'true');
    expect(liveRegion).toHaveTextContent('Miércoles: 78,6 kg');

    // ArrowLeft wraps from first (index 0) -> last (index 6: Martes, 77,7 kg)
    await user.keyboard('{ArrowLeft}');
    expect(dayButtons[6]).toHaveFocus();
    expect(dayButtons[6]).toHaveAttribute('aria-pressed', 'true');
    expect(liveRegion).toHaveTextContent('Martes: 77,7 kg');

    // ArrowLeft moves from 6 -> 5 (Lunes, 77,9 kg)
    await user.keyboard('{ArrowLeft}');
    expect(dayButtons[5]).toHaveFocus();
    expect(dayButtons[5]).toHaveAttribute('aria-pressed', 'true');
    expect(liveRegion).toHaveTextContent('Lunes: 77,9 kg');

    // Home jumps to index 0 (Miércoles, 78,6 kg)
    await user.keyboard('{Home}');
    expect(dayButtons[0]).toHaveFocus();
    expect(dayButtons[0]).toHaveAttribute('aria-pressed', 'true');
    expect(liveRegion).toHaveTextContent('Miércoles: 78,6 kg');

    // End jumps to index 6 (Martes, 77,7 kg)
    await user.keyboard('{End}');
    expect(dayButtons[6]).toHaveFocus();
    expect(dayButtons[6]).toHaveAttribute('aria-pressed', 'true');
    expect(liveRegion).toHaveTextContent('Martes: 77,7 kg');
  });

  it('explicitly marks the 7-day curve as illustrative inside the Phone and in the external caption in ES and EN', async () => {
    const { user } = renderPortfolio({ storage: { 'ml-revealed': '1' } });

    const section = document.getElementById('calorias')!;
    const inSection = within(section);

    await user.click(inSection.getByRole('tab', { name: 'Tendencia 7d' }));
    const progresoPanel = inSection.getByRole('tabpanel', { name: 'Tendencia 7d' });

    // Inside Phone
    expect(within(progresoPanel).getByText('Curva ilustrativa')).toBeVisible();
    const chartImg = within(progresoPanel).getByRole('img', { name: /Curva ilustrativa/i });
    expect(chartImg).toBeInTheDocument();

    // External caption in ES
    const esFigure = inSection.getByRole('figure');
    expect(esFigure).toHaveAccessibleName(/Tendencia 7d es ilustrativa/i);

    // Switch to EN
    await user.click(screen.getByRole('button', { name: 'EN' }));
    const enFigure = inSection.getByRole('figure');
    expect(enFigure).toHaveAccessibleName(/7-day trend curve is illustrative/i);
    expect(enFigure).toHaveAccessibleName(/in Spanish/i);

    // Phone remains Spanish and still displays Curva ilustrativa
    const enProgresoPanel = inSection.getByRole('tabpanel', { name: '7-day trend' });
    expect(within(enProgresoPanel).getByText('Curva ilustrativa')).toBeVisible();
  });

  it('opens "Completar el día" from Agregar and external pill, returns via "Volver a Agregar", shows prompt, valid JSON, validated totals, sample-data notice, and reconciles math with Hoy', async () => {
    const { user } = renderPortfolio({ storage: { 'ml-revealed': '1' } });

    const section = document.getElementById('calorias')!;
    const inSection = within(section);

    // Read Hoy baseline values directly from the rendered UI
    const hoyPanel = inSection.getByRole('tabpanel', { name: 'Hoy' });
    expect(hoyPanel).toBeVisible();
    expect(hoyPanel).toHaveTextContent(/564\s*kcal/);
    expect(hoyPanel).toHaveTextContent(/1\.636 \/ 2\.200 kcal/);
    expect(within(hoyPanel).getByText('115 / 160 g')).toBeInTheDocument();
    expect(within(hoyPanel).getByText('58,1 / 65 g')).toBeInTheDocument();
    expect(within(hoyPanel).getByText('154,7 / 220 g')).toBeInTheDocument();

    // Open Agregar tab and launch "Completar el día" from inside Agregar
    await user.click(inSection.getByRole('tab', { name: 'Agregar' }));
    const agregarPanel = inSection.getByRole('tabpanel', { name: 'Agregar' });
    expect(agregarPanel).toBeVisible();

    const flowsGroup = inSection.getByRole('group', { name: 'Flujos de Agregar' });
    const completePill = within(flowsGroup).getByRole('button', { name: 'Completar el día' });
    expect(completePill).toHaveAttribute('aria-pressed', 'false');

    const insideEntryBtn = within(agregarPanel).getByRole('button', { name: /Completar el día/i });
    await user.click(insideEntryBtn);

    expect(completePill).toHaveAttribute('aria-pressed', 'true');

    const completarView = agregarPanel.querySelector<HTMLElement>('[data-view="completar"]');
    expect(completarView).not.toBeNull();
    expect(completarView).toBeVisible();

    // 1. Sample-data notice
    expect(completarView).toHaveTextContent(/Datos de ejemplo/i);

    // 2. Prompt cites exact remaining budget from Hoy (2200 - 1636 = 564 kcal; 45 g P; 6,9 g G; 65,3 g C)
    const promptEl = completarView!.querySelector('.cal-cp-prompt');
    expect(promptEl).not.toBeNull();
    expect(promptEl).toHaveTextContent(/564 kcal/);
    expect(promptEl).toHaveTextContent(/45 g de proteínas/);
    expect(promptEl).toHaveTextContent(/6,9 g de grasas/);
    expect(promptEl).toHaveTextContent(/65,3 g de carbohidratos/);

    // 3. Pasted JSON reply parses cleanly and fits inside remaining budget
    const jsonCode = completarView!.querySelector('.cal-cp-json code');
    expect(jsonCode).not.toBeNull();
    const parsed = JSON.parse(jsonCode!.textContent ?? '') as {
      comida: string;
      plato: string;
      kcal: number;
      proteinas_g: number;
      grasas_g: number;
      carbos_g: number;
    };

    expect(parsed.comida).toBe('Cena');
    expect(parsed.plato.trim()).not.toBe('');
    expect(parsed.kcal).toBe(501);
    expect(parsed.proteinas_g).toBe(45);
    expect(parsed.grasas_g).toBe(6.8);
    expect(parsed.carbos_g).toBe(65);

    // Exact arithmetic reconciliation against Hoy (1636 kcal, 115 P, 58.1 G, 154.7 C; targets 2200, 160, 65, 220)
    expect(1636 + 564).toBe(2200);
    expect(parsed.kcal).toBeLessThanOrEqual(564);
    expect(1636 + parsed.kcal).toBe(2137);
    expect(115 + parsed.proteinas_g).toBe(160);
    expect(Number((58.1 + parsed.grasas_g).toFixed(1))).toBe(64.9);
    expect(Number((154.7 + parsed.carbos_g).toFixed(1))).toBe(219.7);

    // 4. Validated result shows the reconciled totals
    expect(completarView).toHaveTextContent(/JSON validado/i);
    expect(completarView).toHaveTextContent('2.137 / 2.200 kcal');
    expect(completarView).toHaveTextContent('P 160 / 160 g');
    expect(completarView).toHaveTextContent('G 64,9 / 65 g');
    expect(completarView).toHaveTextContent('C 219,7 / 220 g');

    // Return to Agregar main via "Volver a Agregar"
    await user.click(within(agregarPanel).getByRole('button', { name: 'Volver a Agregar' }));
    expect(completePill).toHaveAttribute('aria-pressed', 'false');
    expect(completarView).not.toBeVisible();
    expect(within(agregarPanel).getByText('Desayuno pan y mermelada')).toBeVisible();

    // Open again via external pill in EN
    await user.click(screen.getByRole('button', { name: 'EN' }));
    const enFlowsGroup = inSection.getByRole('group', { name: 'Add flows' });
    const enCompletePill = within(enFlowsGroup).getByRole('button', { name: 'Complete the day' });
    await user.click(enCompletePill);
    expect(enCompletePill).toHaveAttribute('aria-pressed', 'true');
    expect(completarView).toBeVisible();
  });
});
