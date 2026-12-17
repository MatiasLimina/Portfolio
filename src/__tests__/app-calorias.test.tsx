import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { URLS } from '../data/urls';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Lámina de App Calorías y Teléfono (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('renders the App Calorías chapter, header nav entry, live CTA, private code note with zero private repo link, and default Hoy real capture data', () => {
    renderPortfolio();

    const nav = screen.getByRole('navigation', { name: 'Secciones' });
    const navLink = within(nav).getByRole('link', { name: 'App Calorías' });
    expect(navLink).toHaveAttribute('href', '#calorias');

    const section = document.getElementById('calorias');
    expect(section).not.toBeNull();
    const inSection = within(section!);

    expect(inSection.getByRole('heading', { level: 2, name: 'App Calorías' })).toBeInTheDocument();
    expect(inSection.getByText('En producción en Vercel')).toBeInTheDocument();

    const liveCta = inSection.getByRole('link', { name: /Abrir App Calorías \(abre en una pestaña nueva\)/i });
    expect(liveCta).toHaveAttribute('href', URLS.appCaloriasLive);
    expect(liveCta).toHaveAttribute('target', '_blank');
    expect(liveCta).toHaveAttribute('rel', 'noopener noreferrer');

    expect(
      inSection.getByText('El código es privado; la app se puede verificar en producción.'),
    ).toBeInTheDocument();

    for (const link of inSection.getAllByRole('link')) {
      expect(link.getAttribute('href') ?? '').not.toContain('AppCaloriasPersonal');
    }

    const hoyPanel = inSection.getByRole('tabpanel', { name: 'Hoy' });
    expect(hoyPanel).toBeVisible();
    expect(within(hoyPanel).getByText('564')).toBeInTheDocument();
    expect(hoyPanel).toHaveTextContent(/1\.636 \/ 2\.200 kcal/);
    expect(within(hoyPanel).getByText('Proteínas')).toBeInTheDocument();
    expect(within(hoyPanel).getByText('115 / 160 g')).toBeInTheDocument();
    expect(within(hoyPanel).getByText('58,1 / 65 g')).toBeInTheDocument();
    expect(within(hoyPanel).getByText('154,7 / 220 g')).toBeInTheDocument();
    expect(within(hoyPanel).getByText('Pan blanco')).toBeInTheDocument();
    expect(within(hoyPanel).getByText('Azúcar')).toBeInTheDocument();
  });

  it('supports roving tabIndex and ArrowRight, ArrowLeft, Home, End keyboard navigation across the 4 Phone tabs', async () => {
    const { user } = renderPortfolio();

    const tablist = screen.getByRole('tablist', { name: 'Pantallas de App Calorías' });
    const hoyTab = within(tablist).getByRole('tab', { name: 'Hoy' });
    const agregarTab = within(tablist).getByRole('tab', { name: 'Agregar' });
    const alimentosTab = within(tablist).getByRole('tab', { name: 'Alimentos' });
    const progresoTab = within(tablist).getByRole('tab', { name: 'Tendencia 7d' });

    expect(hoyTab).toHaveAttribute('aria-selected', 'true');
    expect(hoyTab).toHaveAttribute('tabindex', '0');
    expect(agregarTab).toHaveAttribute('tabindex', '-1');
    expect(alimentosTab).toHaveAttribute('tabindex', '-1');
    expect(progresoTab).toHaveAttribute('tabindex', '-1');

    hoyTab.focus();
    await user.keyboard('{ArrowRight}');
    expect(agregarTab).toHaveFocus();
    expect(agregarTab).toHaveAttribute('aria-selected', 'true');
    expect(agregarTab).toHaveAttribute('tabindex', '0');
    expect(hoyTab).toHaveAttribute('tabindex', '-1');
    const agregarPanel = screen.getByRole('tabpanel', { name: 'Agregar' });
    expect(agregarPanel).toBeVisible();
    expect(within(agregarPanel).getByText('Desayuno pan y mermelada')).toBeInTheDocument();
    expect(within(agregarPanel).getByText('Empanada de carne')).toBeInTheDocument();

    await user.keyboard('{ArrowRight}');
    expect(alimentosTab).toHaveFocus();
    expect(alimentosTab).toHaveAttribute('aria-selected', 'true');
    const alimentosPanel = screen.getByRole('tabpanel', { name: 'Alimentos' });
    expect(alimentosPanel).toBeVisible();
    expect(within(alimentosPanel).getByText('Chocolinas Original')).toBeInTheDocument();
    expect(within(alimentosPanel).getByText('Carrot cake')).toBeInTheDocument();

    await user.keyboard('{End}');
    expect(progresoTab).toHaveFocus();
    expect(progresoTab).toHaveAttribute('aria-selected', 'true');
    const progresoPanel = screen.getByRole('tabpanel', { name: 'Tendencia 7d' });
    expect(progresoPanel).toBeVisible();
    expect(within(progresoPanel).getByText('Tendencia móvil de 7 días')).toBeInTheDocument();

    await user.keyboard('{ArrowRight}');
    expect(hoyTab).toHaveFocus();
    expect(hoyTab).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{ArrowLeft}');
    expect(progresoTab).toHaveFocus();
    expect(progresoTab).toHaveAttribute('aria-selected', 'true');

    await user.keyboard('{Home}');
    expect(hoyTab).toHaveFocus();
    expect(hoyTab).toHaveAttribute('aria-selected', 'true');
  });

  it('switches the Phone to the matching screen or subflow and marks aria-pressed for each of the 5 capability buttons', async () => {
    const { user } = renderPortfolio();

    const section = document.getElementById('calorias')!;
    const inSection = within(section);

    const capVoz = inSection.getByRole('button', { name: 'Voz natural en español' });
    const capCodigo = inSection.getByRole('button', { name: 'Escáner de códigos de barras' });
    const capFoto = inSection.getByRole('button', { name: 'Foto del plato sin API key propia' });
    const capVeloz = inSection.getByRole('button', { name: 'Registro veloz' });
    const capProgreso = inSection.getByRole('button', { name: 'Seguimiento real' });

    const allCaps = [capVoz, capCodigo, capFoto, capVeloz, capProgreso];
    for (const btn of allCaps) {
      expect(btn).toHaveAttribute('aria-pressed', 'false');
      expect(btn).toHaveAttribute('aria-controls', 'telefono');
    }
    expect(section.querySelector('figure#telefono.phone-stage')).not.toBeNull();

    await user.click(capVoz);
    expect(capVoz).toHaveAttribute('aria-pressed', 'true');
    expect(capCodigo).toHaveAttribute('aria-pressed', 'false');
    const agregarPanel = inSection.getByRole('tabpanel', { name: 'Agregar' });
    expect(agregarPanel).toBeVisible();
    expect(within(agregarPanel).getByText('Agregar por voz')).toBeVisible();
    expect(within(agregarPanel).getByText('“dos huevos con pan, sin manteca”')).toBeVisible();

    await user.click(capCodigo);
    expect(capCodigo).toHaveAttribute('aria-pressed', 'true');
    expect(capVoz).toHaveAttribute('aria-pressed', 'false');
    expect(within(agregarPanel).getByText('Escanear código')).toBeVisible();
    expect(within(agregarPanel).getByText('Chocolinas Original')).toBeVisible();

    await user.click(capFoto);
    expect(capFoto).toHaveAttribute('aria-pressed', 'true');
    expect(capCodigo).toHaveAttribute('aria-pressed', 'false');
    expect(within(agregarPanel).getByText('Formato verificado: 3 alimentos')).toBeVisible();

    await user.click(capVeloz);
    expect(capVeloz).toHaveAttribute('aria-pressed', 'true');
    expect(capFoto).toHaveAttribute('aria-pressed', 'false');
    expect(within(agregarPanel).getByText('Desayuno pan y mermelada')).toBeVisible();

    await user.click(capProgreso);
    expect(capProgreso).toHaveAttribute('aria-pressed', 'true');
    expect(capVeloz).toHaveAttribute('aria-pressed', 'false');
    const progresoPanel = inSection.getByRole('tabpanel', { name: 'Tendencia 7d' });
    expect(progresoPanel).toBeVisible();
    expect(within(progresoPanel).getByText('Tendencia móvil de 7 días')).toBeVisible();

    // Clicking the already-active capability toggles back to Hoy
    await user.click(capProgreso);
    expect(capProgreso).toHaveAttribute('aria-pressed', 'false');
    expect(inSection.getByRole('tabpanel', { name: 'Hoy' })).toBeVisible();
  });

  it('opens Voz, Código de barras, and Foto del plato identically from external pills, Lámina buttons, and inside-phone controls including Más menu Escape focus return', async () => {
    const { user } = renderPortfolio();

    const section = document.getElementById('calorias')!;
    const inSection = within(section);

    const flowsGroup = inSection.getByRole('group', { name: 'Flujos de Agregar' });
    const pillVoz = within(flowsGroup).getByRole('button', { name: 'Voz ES' });
    const pillCodigo = within(flowsGroup).getByRole('button', { name: 'Código de barras' });
    const pillFoto = within(flowsGroup).getByRole('button', { name: 'Foto del plato' });

    const capVoz = inSection.getByRole('button', { name: 'Voz natural en español' });
    const capCodigo = inSection.getByRole('button', { name: 'Escáner de códigos de barras' });
    const capFoto = inSection.getByRole('button', { name: 'Foto del plato sin API key propia' });
    const agregarTab = inSection.getByRole('tab', { name: 'Agregar' });

    // 1. Open Voz via external pill -> synchronizes Agregar tab, capability button, and phone subview
    await user.click(pillVoz);
    expect(agregarTab).toHaveAttribute('aria-selected', 'true');
    expect(pillVoz).toHaveAttribute('aria-pressed', 'true');
    expect(capVoz).toHaveAttribute('aria-pressed', 'true');
    const agregarPanel = inSection.getByRole('tabpanel', { name: 'Agregar' });
    expect(within(agregarPanel).getByText('Agregar por voz')).toBeVisible();

    // Return to Agregar main via inside-phone Volver a Agregar button
    const backFromVoz = within(agregarPanel).getByRole('button', { name: 'Volver a Agregar' });
    await user.click(backFromVoz);
    expect(pillVoz).toHaveAttribute('aria-pressed', 'false');
    expect(capVoz).toHaveAttribute('aria-pressed', 'false');
    expect(within(agregarPanel).getByText('Desayuno pan y mermelada')).toBeVisible();

    // 2. Open Más menu inside phone, close with Escape -> focus returns to Más button
    const moreBtn = within(agregarPanel).getByRole('button', { name: /Más/i });
    expect(moreBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(moreBtn);
    expect(moreBtn).toHaveAttribute('aria-expanded', 'true');
    expect(within(agregarPanel).getByRole('button', { name: 'Dictar por voz' })).toBeVisible();

    await user.keyboard('{Escape}');
    expect(moreBtn).toHaveAttribute('aria-expanded', 'false');
    expect(moreBtn).toHaveFocus();

    // 3. Open Código de barras from inside-phone Más menu -> synchronizes pillCodigo and capCodigo
    await user.click(moreBtn);
    await user.click(within(agregarPanel).getByRole('button', { name: 'Escanear código de barras' }));
    expect(pillCodigo).toHaveAttribute('aria-pressed', 'true');
    expect(capCodigo).toHaveAttribute('aria-pressed', 'true');
    expect(within(agregarPanel).getByText('Escanear código')).toBeVisible();

    // Open Foto del plato via external pill -> synchronizes capFoto and phone subview
    await user.click(pillFoto);
    expect(pillFoto).toHaveAttribute('aria-pressed', 'true');
    expect(capFoto).toHaveAttribute('aria-pressed', 'true');
    expect(pillCodigo).toHaveAttribute('aria-pressed', 'false');
    expect(within(agregarPanel).getByText('Formato verificado: 3 alimentos')).toBeVisible();

    // Back to Agregar main, then open Foto del plato from inside-phone button
    const backFromFoto = within(agregarPanel).getByRole('button', { name: 'Volver a Agregar' });
    await user.click(backFromFoto);
    expect(pillFoto).toHaveAttribute('aria-pressed', 'false');
    await user.click(within(agregarPanel).getByRole('button', { name: /Foto del plato/i }));
    expect(pillFoto).toHaveAttribute('aria-pressed', 'true');
    expect(capFoto).toHaveAttribute('aria-pressed', 'true');
    expect(within(agregarPanel).getByText('Formato verificado: 3 alimentos')).toBeVisible();

    // Open Voz from inside-phone Más menu too
    await user.click(within(agregarPanel).getByRole('button', { name: 'Volver a Agregar' }));
    await user.click(within(agregarPanel).getByRole('button', { name: /Más/i }));
    await user.click(within(agregarPanel).getByRole('button', { name: 'Dictar por voz' }));
    expect(pillVoz).toHaveAttribute('aria-pressed', 'true');
    expect(capVoz).toHaveAttribute('aria-pressed', 'true');
    expect(within(agregarPanel).getByText('Agregar por voz')).toBeVisible();
  });

  it('switches external tabs, subflow pills, capabilities, and private note to English under ?lang=en while keeping .cal-phone in Spanish with a clarifying caption', () => {
    renderPortfolio({ url: '/?lang=en' });

    const section = document.getElementById('calorias')!;
    const inSection = within(section);

    expect(inSection.getByText('In production on Vercel')).toBeInTheDocument();
    expect(
      inSection.getByText('The code is private; the app can be verified in production.'),
    ).toBeInTheDocument();

    const tablist = inSection.getByRole('tablist', { name: 'App Calorías screens' });
    expect(within(tablist).getByRole('tab', { name: 'Today' })).toBeInTheDocument();
    expect(within(tablist).getByRole('tab', { name: 'Add' })).toBeInTheDocument();
    expect(within(tablist).getByRole('tab', { name: 'Foods' })).toBeInTheDocument();
    expect(within(tablist).getByRole('tab', { name: '7-day trend' })).toBeInTheDocument();

    const flowsGroup = inSection.getByRole('group', { name: 'Add flows' });
    expect(within(flowsGroup).getByRole('button', { name: 'Spanish voice' })).toBeInTheDocument();
    expect(within(flowsGroup).getByRole('button', { name: 'Barcode' })).toBeInTheDocument();
    expect(within(flowsGroup).getByRole('button', { name: 'Plate photo' })).toBeInTheDocument();

    expect(inSection.getByRole('button', { name: 'Natural Spanish voice' })).toBeInTheDocument();
    expect(inSection.getByRole('button', { name: 'Barcode scanner' })).toBeInTheDocument();
    expect(inSection.getByRole('button', { name: 'Plate photo without an own API key' })).toBeInTheDocument();
    expect(inSection.getByRole('button', { name: 'Fast logging' })).toBeInTheDocument();
    expect(inSection.getByRole('button', { name: 'Real tracking' })).toBeInTheDocument();

    const phone = section.querySelector<HTMLElement>('.cal-phone');
    expect(phone).not.toBeNull();
    expect(phone).toHaveAttribute('lang', 'es');
    expect(within(phone!).getByText('Te quedan')).toBeInTheDocument();
    expect(within(phone!).getByText('Lo que comiste')).toBeInTheDocument();
    expect(within(phone!).getByText('Desayuno')).toBeInTheDocument();

    const figure = inSection.getByRole('figure');
    expect(figure).toHaveAccessibleName(/in Spanish/i);
  });
});
