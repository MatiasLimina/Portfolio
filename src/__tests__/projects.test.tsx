import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Projects section (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('renders the #proyectos chapter with its heading and a navigation link in the header', () => {
    renderPortfolio();

    const nav = screen.getByRole('navigation', { name: 'Secciones' });
    const navLink = within(nav).getByRole('link', { name: 'Proyectos' });
    expect(navLink).toHaveAttribute('href', '#proyectos');

    const section = screen.getByRole('region', { name: 'Proyectos' });
    expect(section).toHaveAttribute('id', 'proyectos');
    expect(within(section).getByRole('heading', { level: 2, name: 'Proyectos' })).toBeInTheDocument();
  });

  it('renders the three equal-tier secondary projects with descriptions, UTN Tech Lead role, and distinct accessible repository links', () => {
    renderPortfolio();

    const section = screen.getByRole('region', { name: 'Proyectos' });
    const articles = within(section).getAllByRole('article');
    expect(articles).toHaveLength(3);

    const sticker = within(section).getByRole('article', { name: 'StickerCreator' });
    expect(sticker).toHaveTextContent(/Android/i);
    expect(sticker).toHaveTextContent(/Expo/);
    expect(sticker).toHaveTextContent(/React Native/);
    expect(sticker).toHaveTextContent(/TypeScript/);
    expect(sticker).toHaveTextContent(/Kotlin/);
    expect(sticker).toHaveTextContent(/ContentProvider/);
    expect(sticker).toHaveTextContent(/libwebp/);

    const stickerRepo = within(sticker).getByRole('link', {
      name: 'Ver repositorio StickerCreator (abre en una pestaña nueva)',
    });
    expect(stickerRepo).toHaveTextContent('Ver repositorio');
    expect(stickerRepo).toHaveAttribute('href', 'https://github.com/MatiasLimina/StickerCreator');
    expect(stickerRepo).toHaveAttribute('target', '_blank');
    expect(stickerRepo).toHaveAttribute('rel', 'noopener noreferrer');

    const turnos = within(section).getByRole('article', { name: 'Sistema de Turnos Odontológicos' });
    expect(turnos).toHaveTextContent(/Tech Lead en UTN/i);
    expect(turnos).toHaveTextContent(/OpenSpec/);
    expect(turnos).toHaveTextContent(/TDD/);
    expect(turnos).toHaveTextContent(/FastAPI/);
    expect(turnos).toHaveTextContent(/pytest/);
    expect(turnos).toHaveTextContent(/Vitest/);

    const turnosRepo = within(turnos).getByRole('link', {
      name: 'Ver repositorio Sistema de Turnos Odontológicos (abre en una pestaña nueva)',
    });
    expect(turnosRepo).toHaveTextContent('Ver repositorio');
    expect(turnosRepo).toHaveAttribute('href', 'https://github.com/MatiasLimina/TPI-SDD-y-activeStack');
    expect(turnosRepo).toHaveAttribute('target', '_blank');
    expect(turnosRepo).toHaveAttribute('rel', 'noopener noreferrer');

    const libreria = within(section).getByRole('article', { name: 'Librería Web Full-Stack' });
    expect(libreria).toHaveTextContent(/FastAPI/);
    expect(libreria).toHaveTextContent(/PostgreSQL/);
    expect(libreria).toHaveTextContent(/Alembic/);
    expect(libreria).toHaveTextContent(/Docker/);
    expect(libreria).toHaveTextContent(/Nginx/);
    expect(libreria).toHaveTextContent(/Easypanel/);

    const libreriaRepo = within(libreria).getByRole('link', {
      name: 'Ver repositorio Librería Web Full-Stack (abre en una pestaña nueva)',
    });
    expect(libreriaRepo).toHaveTextContent('Ver repositorio');
    expect(libreriaRepo).toHaveAttribute('href', 'https://github.com/MatiasLimina/Integrador_Prog3');
    expect(libreriaRepo).toHaveAttribute('target', '_blank');
    expect(libreriaRepo).toHaveAttribute('rel', 'noopener noreferrer');

    expect(within(section).queryByText(/\bmstack\b/i)).not.toBeInTheDocument();
  });

  it('renders Taller Mecánico as a single brief backend line with its repo link and omits archive repos completely', () => {
    renderPortfolio();

    const section = screen.getByRole('region', { name: 'Proyectos' });
    expect(within(section).getAllByRole('article')).toHaveLength(3);

    const tallerLink = within(section).getByRole('link', {
      name: 'Taller Mecánico (abre en una pestaña nueva)',
    });
    expect(tallerLink).toHaveAttribute('href', 'https://github.com/MatiasLimina/TP-Taller-mecanico');
    expect(tallerLink).toHaveAttribute('target', '_blank');
    expect(tallerLink).toHaveAttribute('rel', 'noopener noreferrer');

    const tallerLine = tallerLink.closest('p');
    expect(tallerLine).not.toBeNull();
    expect(tallerLine).toHaveTextContent(/Tech Lead en UTN/i);
    expect(tallerLine).toHaveTextContent(/Python/i);
    expect(tallerLine).toHaveTextContent(/FastAPI/i);
    expect(tallerLine).toHaveTextContent(/PostgreSQL/i);
    expect(tallerLine).toHaveTextContent(/SELECT \.\.\. FOR UPDATE/);
    expect(tallerLine).toHaveTextContent(/triggers/i);
    expect(tallerLine).toHaveTextContent(/HttpOnly/);
    expect(tallerLine).toHaveTextContent(/JWT/);
    expect(tallerLine).toHaveTextContent(/RBAC/);

    expect(document.body.textContent).not.toMatch(/BaseDeDatos2/i);
    expect(document.body.textContent).not.toMatch(/Integrador_Prog2/i);
    expect(document.body.textContent).not.toMatch(/Registro de archivo|Archive ledger/i);
  });

  it('translates the full Projects section, nav entry, accessible repository links, and Taller Mecánico line into English', async () => {
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    await user.click(screen.getByRole('button', { name: 'EN' }));

    const nav = screen.getByRole('navigation', { name: 'Sections' });
    expect(within(nav).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#proyectos');

    const section = screen.getByRole('region', { name: 'Projects' });
    expect(within(section).getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument();

    const sticker = within(section).getByRole('article', { name: 'StickerCreator' });
    expect(sticker).toHaveTextContent(/Native Android app/i);
    expect(sticker).toHaveTextContent(/ContentProvider/);
    expect(sticker).toHaveTextContent(/libwebp/);
    const stickerRepo = within(sticker).getByRole('link', {
      name: 'View repository StickerCreator (opens in a new tab)',
    });
    expect(stickerRepo).toHaveTextContent('View repository');
    expect(stickerRepo).toHaveAttribute('href', 'https://github.com/MatiasLimina/StickerCreator');

    const turnos = within(section).getByRole('article', { name: 'Dental Appointment System' });
    expect(turnos).toHaveTextContent(/Tech Lead at UTN/i);
    expect(turnos).toHaveTextContent(/Spec-Driven Development \(OpenSpec\)/);
    expect(turnos).toHaveTextContent(/strict TDD/i);
    const turnosRepo = within(turnos).getByRole('link', {
      name: 'View repository Dental Appointment System (opens in a new tab)',
    });
    expect(turnosRepo).toHaveTextContent('View repository');
    expect(turnosRepo).toHaveAttribute('href', 'https://github.com/MatiasLimina/TPI-SDD-y-activeStack');

    const libreria = within(section).getByRole('article', { name: 'Full-Stack Web Bookstore' });
    expect(libreria).toHaveTextContent(/FastAPI, PostgreSQL, and Alembic/);
    expect(libreria).toHaveTextContent(/Docker and Nginx/);
    expect(libreria).toHaveTextContent(/Easypanel/);
    const libreriaRepo = within(libreria).getByRole('link', {
      name: 'View repository Full-Stack Web Bookstore (opens in a new tab)',
    });
    expect(libreriaRepo).toHaveTextContent('View repository');
    expect(libreriaRepo).toHaveAttribute('href', 'https://github.com/MatiasLimina/Integrador_Prog3');

    const tallerLink = within(section).getByRole('link', {
      name: 'Mechanic Workshop (opens in a new tab)',
    });
    expect(tallerLink).toHaveAttribute('href', 'https://github.com/MatiasLimina/TP-Taller-mecanico');
    const tallerLine = tallerLink.closest('p');
    expect(tallerLine).toHaveTextContent(/Tech Lead at UTN/i);
    expect(tallerLine).toHaveTextContent(/SELECT \.\.\. FOR UPDATE/);
    expect(tallerLine).toHaveTextContent(/audit triggers/i);
    expect(tallerLine).toHaveTextContent(/HttpOnly/);
    expect(tallerLine).toHaveTextContent(/RBAC/);

    expect(section.textContent).not.toMatch(/Ver repositorio|BaseDeDatos2|Integrador_Prog2/i);
  });
});
