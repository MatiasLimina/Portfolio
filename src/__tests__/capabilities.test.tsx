import { within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { CapabilitiesSection } from '../components/CapabilitiesSection';
import { renderSection, resetSectionEnvironment } from '../test/renderSection';

describe('Capabilities, Education & Languages (Seam 1)', () => {
  afterEach(() => {
    resetSectionEnvironment();
  });

  it('renders the #capacidades chapter with its lunar phase mask and heading in ES and EN', () => {
    const { setLang } = renderSection(<CapabilitiesSection />);

    const sectionEs = document.getElementById('capacidades');
    expect(sectionEs).toBeInTheDocument();
    expect(
      within(sectionEs!).getByRole('heading', { level: 2, name: 'Capacidades' }),
    ).toBeInTheDocument();
    expect(sectionEs!.querySelector('circle[mask="url(#m-ph3)"]')).toBeInTheDocument();

    setLang('en');

    const sectionEn = document.getElementById('capacidades');
    expect(
      within(sectionEn!).getByRole('heading', { level: 2, name: 'Capabilities' }),
    ).toBeInTheDocument();
  });

  it('renders three CV-aligned capability groups in ES and EN with no unbacked technology claims', () => {
    const { setLang } = renderSection(<CapabilitiesSection />);
    const section = document.getElementById('capacidades')!;
    const forbiddenClaims = [
      'MongoDB',
      'Java 21',
      'MySQL',
      'PL/pgSQL',
      'SQLite',
      'SQLModel',
      'SQLAlchemy',
      'Pydantic',
      'Tailwind',
    ];

    const assertBackedGroupContent = (
      headings: readonly [string, string, string],
      expectedSnippets: readonly RegExp[],
    ) => {
      const [h1, h2, h3] = headings;
      expect(within(section).getByRole('heading', { level: 3, name: h1 })).toBeInTheDocument();
      expect(within(section).getByRole('heading', { level: 3, name: h2 })).toBeInTheDocument();
      expect(within(section).getByRole('heading', { level: 3, name: h3 })).toBeInTheDocument();

      const fullText = section.textContent ?? '';
      for (const snippet of expectedSnippets) {
        expect(fullText).toMatch(snippet);
      }
      for (const forbidden of forbiddenClaims) {
        expect(fullText).not.toContain(forbidden);
      }
    };

    assertBackedGroupContent(
      ['Ingeniería agéntica y calidad', 'Backend y datos', 'Frontend y despliegue'],
      [
        /mstack/i,
        /OpenSpec/i,
        /Vitest/i,
        /pytest/i,
        /ADRs/i,
        /cross-model/i,
        /E2E/i,
        /GitHub Actions/i,
        /Python 3\.12\+/i,
        /FastAPI/i,
        /PostgreSQL 16/i,
        /Alembic/i,
        /SELECT \.\.\. FOR UPDATE/,
        /triggers de auditoría/i,
        /JWT HttpOnly \+ RBAC/i,
        /TypeScript/i,
        /React 19/i,
        /Vite/i,
        /Expo \/ React Native/i,
        /Kotlin/i,
        /Dexie\/IndexedDB/i,
        /voz en español/i,
        /ZXing WASM/i,
        /SVG/i,
        /Docker/i,
        /Nginx/i,
        /Vercel/i,
        /Easypanel/i,
      ],
    );

    setLang('en');

    assertBackedGroupContent(
      ['Agentic engineering and quality', 'Backend and data', 'Frontend and deployment'],
      [
        /mstack/i,
        /OpenSpec/i,
        /Vitest/i,
        /pytest/i,
        /ADRs/i,
        /cross-model review/i,
        /headless E2E/i,
        /GitHub Actions/i,
        /Python 3\.12\+/i,
        /FastAPI/i,
        /PostgreSQL 16/i,
        /Alembic/i,
        /SELECT \.\.\. FOR UPDATE/,
        /audit triggers/i,
        /HttpOnly JWT \+ RBAC/i,
        /TypeScript/i,
        /React 19/i,
        /Vite/i,
        /Expo \/ React Native/i,
        /Kotlin/i,
        /Dexie\/IndexedDB/i,
        /Spanish voice input/i,
        /ZXing WASM/i,
        /SVG charts/i,
        /Docker/i,
        /Nginx/i,
        /Vercel/i,
        /Easypanel/i,
      ],
    );
  });

  it('renders Education with UTN (July 2027), The Odin Project, and one single prior-experience line in ES and EN', () => {
    const { setLang } = renderSection(<CapabilitiesSection />);
    const section = document.getElementById('capacidades')!;

    expect(
      within(section).getByRole('heading', { level: 3, name: 'Formación' }),
    ).toBeInTheDocument();
    expect(
      within(section).getByText('UTN, Tecnicatura Universitaria en Programación'),
    ).toBeInTheDocument();
    expect(within(section).getByText(/julio de 2027/i)).toBeInTheDocument();
    expect(within(section).getByText('The Odin Project, Full Stack')).toBeInTheDocument();
    expect(within(section).getByText('2024–2026')).toBeInTheDocument();

    const expTermEs = within(section).getByText('Experiencia previa');
    const expRowEs = expTermEs.parentElement;
    expect(expRowEs).toBeInTheDocument();
    const expDetailsEs = expRowEs!.querySelectorAll('dd');
    expect(expDetailsEs).toHaveLength(1);
    expect(expDetailsEs[0]).toHaveTextContent(/mantenimiento residencial autónomo \(2020–2025\)/i);
    expect(expDetailsEs[0]).toHaveTextContent(/data entry en sector salud \(2020–2021\)/i);
    expect(expDetailsEs[0]).toHaveTextContent(/reparto independiente \(2026–presente\)/i);

    setLang('en');

    expect(
      within(section).getByRole('heading', { level: 3, name: 'Education' }),
    ).toBeInTheDocument();
    expect(
      within(section).getByText('UTN, Associate Degree in Programming'),
    ).toBeInTheDocument();
    expect(within(section).getByText(/July 2027/i)).toBeInTheDocument();
    expect(within(section).getByText('The Odin Project, Full Stack')).toBeInTheDocument();
    expect(within(section).getByText('2024–2026')).toBeInTheDocument();

    const expTermEn = within(section).getByText('Prior experience');
    const expRowEn = expTermEn.parentElement;
    expect(expRowEn).toBeInTheDocument();
    const expDetailsEn = expRowEn!.querySelectorAll('dd');
    expect(expDetailsEn).toHaveLength(1);
    expect(expDetailsEn[0]).toHaveTextContent(/independent residential maintenance \(2020–2025\)/i);
    expect(expDetailsEn[0]).toHaveTextContent(/healthcare data entry \(2020–2021\)/i);
    expect(expDetailsEn[0]).toHaveTextContent(/independent delivery \(2026–present\)/i);
  });

  it('renders Languages with native Spanish and English B2 in ES and EN', () => {
    const { setLang } = renderSection(<CapabilitiesSection />);
    const section = document.getElementById('capacidades')!;

    const langTermEs = within(section).getByText('Idiomas');
    const langRowEs = langTermEs.parentElement;
    expect(langRowEs).toBeInTheDocument();
    expect(langRowEs).toHaveTextContent(/español nativo/i);
    expect(langRowEs).toHaveTextContent(/inglés B2/i);

    setLang('en');

    const langTermEn = within(section).getByText('Languages');
    const langRowEn = langTermEn.parentElement;
    expect(langRowEn).toBeInTheDocument();
    expect(langRowEn).toHaveTextContent(/native spanish/i);
    expect(langRowEn).toHaveTextContent(/english B2/i);
  });
});
