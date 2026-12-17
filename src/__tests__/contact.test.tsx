import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

describe('Contact section, Copy email, and Public CV (Seam 1)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('renders Contact section, nav anchor, external links, and sober colophon footer in ES and EN', async () => {
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const nav = screen.getByRole('navigation', { name: 'Secciones' });
    const contactNavLink = within(nav).getByRole('link', { name: 'Contacto' });
    expect(contactNavLink).toHaveAttribute('href', '#contacto');

    const contactSection = screen.getByRole('region', { name: 'Contacto' });
    expect(contactSection).toHaveAttribute('id', 'contacto');

    const mailLink = within(contactSection).getByRole('link', { name: 'matiaslimina@gmail.com' });
    expect(mailLink).toHaveAttribute('href', 'mailto:matiaslimina@gmail.com');

    const linkedInLink = within(contactSection).getByRole('link', {
      name: /LinkedIn \(abre en una pestaña nueva\)/i,
    });
    const githubLink = within(contactSection).getByRole('link', {
      name: /GitHub \(abre en una pestaña nueva\)/i,
    });
    const liveAppLink = within(contactSection).getByRole('link', {
      name: /App Calorías en producción \(abre en una pestaña nueva\)/i,
    });

    expect(linkedInLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/matias-nicolas-limina-nu%C3%B1ez-363699216',
    );
    expect(githubLink).toHaveAttribute('href', 'https://github.com/MatiasLimina');
    expect(liveAppLink).toHaveAttribute('href', 'https://app-calorias-personal.vercel.app/');

    for (const link of [linkedInLink, githubLink, liveAppLink]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent('Matías Nicolás Limina Núñez, Mendoza, Argentina (UTC−3)');

    await user.click(screen.getByRole('button', { name: 'EN' }));

    const enNav = screen.getByRole('navigation', { name: 'Sections' });
    expect(within(enNav).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contacto');

    const enContact = screen.getByRole('region', { name: 'Contact' });
    expect(
      within(enContact).getByRole('link', {
        name: /App Calorías in production \(opens in a new tab\)/i,
      }),
    ).toHaveAttribute('href', 'https://app-calorias-personal.vercel.app/');
  });

  it('copies email from Hero and Contact using a single aria-live status region and resets on language switch', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const { user } = renderPortfolio({
      navigatorLanguage: 'es-AR',
      clipboard: { writeText, secureContext: true },
    });

    const hero = screen.getByRole('region', { name: 'Matías Limina' });
    const contact = screen.getByRole('region', { name: 'Contacto' });

    const heroCopyBtn = within(hero).getByRole('button', { name: 'Copiar email' });
    const contactCopyBtn = within(contact).getByRole('button', { name: 'Copiar email' });

    const liveStatus = document.getElementById('copy-status')!;
    expect(liveStatus).toHaveAttribute('role', 'status');
    expect(liveStatus).toHaveAttribute('aria-live', 'polite');

    await user.click(heroCopyBtn);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenLastCalledWith('matiaslimina@gmail.com');
    const copyAnnouncements = screen
      .getAllByRole('status')
      .filter((el) => /copiado|copied/i.test(el.textContent ?? ''));
    expect(copyAnnouncements).toHaveLength(1);
    expect(liveStatus).toHaveTextContent('Email copiado al portapapeles');

    const heroFeedback = hero.querySelector('.copy-note');
    const contactFeedback = contact.querySelector('.copy-note');
    expect(heroFeedback).toHaveAttribute('aria-hidden', 'true');
    expect(heroFeedback).toHaveTextContent('Email copiado al portapapeles');
    expect(contactFeedback).toHaveTextContent('');

    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(liveStatus).toHaveTextContent('');
    expect(heroFeedback).toHaveTextContent('');

    const enContact = screen.getByRole('region', { name: 'Contact' });
    const enContactCopyBtn = within(enContact).getByRole('button', { name: 'Copy email' });
    await user.click(enContactCopyBtn);

    expect(writeText).toHaveBeenCalledTimes(2);
    expect(writeText).toHaveBeenLastCalledWith('matiaslimina@gmail.com');
    const enCopyAnnouncements = screen
      .getAllByRole('status')
      .filter((el) => /copiado|copied/i.test(el.textContent ?? ''));
    expect(enCopyAnnouncements).toHaveLength(1);
    expect(liveStatus).toHaveTextContent('Email copied to the clipboard');
    expect(enContact.querySelector('.copy-note')).toHaveAttribute('aria-hidden', 'true');
    expect(enContact.querySelector('.copy-note')).toHaveTextContent('Email copied to the clipboard');
    expect(hero.querySelector('.copy-note')).toHaveTextContent('');
    expect(contactCopyBtn).toBeInTheDocument();
  });

  it('falls back to document.execCommand("copy") when navigator.clipboard.writeText fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'));
    const execCommand = vi.fn().mockReturnValue(true);

    const { user } = renderPortfolio({
      navigatorLanguage: 'es-AR',
      clipboard: { writeText, execCommand, secureContext: true },
    });

    const hero = screen.getByRole('region', { name: 'Matías Limina' });
    await user.click(within(hero).getByRole('button', { name: 'Copiar email' }));

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(document.getElementById('copy-status')).toHaveTextContent('Email copiado al portapapeles');
    expect(hero.querySelector('.copy-note')).toHaveTextContent('Email copiado al portapapeles');
  });

  it('uses document.execCommand("copy") directly when not in a secure context', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const execCommand = vi.fn().mockReturnValue(true);

    const { user } = renderPortfolio({
      navigatorLanguage: 'en-US',
      clipboard: { writeText, execCommand, secureContext: false },
    });

    const contact = screen.getByRole('region', { name: 'Contact' });
    await user.click(within(contact).getByRole('button', { name: 'Copy email' }));

    expect(writeText).not.toHaveBeenCalled();
    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(document.getElementById('copy-status')).toHaveTextContent('Email copied to the clipboard');
    expect(contact.querySelector('.copy-note')).toHaveTextContent('Email copied to the clipboard');
  });

  it('includes the written email in both status announcement and visible feedback when clipboard fails in ES and EN', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Clipboard unavailable'));
    const execCommand = vi.fn().mockReturnValue(false);

    const { user } = renderPortfolio({
      navigatorLanguage: 'es-AR',
      clipboard: { writeText, execCommand, secureContext: true },
    });

    const contact = screen.getByRole('region', { name: 'Contacto' });
    await user.click(within(contact).getByRole('button', { name: 'Copiar email' }));

    const liveStatus = document.getElementById('copy-status')!;
    expect(liveStatus).toHaveTextContent('No se pudo copiar. El email es matiaslimina@gmail.com');
    const contactFeedback = contact.querySelector('.copy-note');
    expect(contactFeedback).toHaveAttribute('aria-hidden', 'true');
    expect(contactFeedback).toHaveTextContent('No se pudo copiar. El email es matiaslimina@gmail.com');

    await user.click(screen.getByRole('button', { name: 'EN' }));
    const hero = screen.getByRole('region', { name: 'Matías Limina' });
    await user.click(within(hero).getByRole('button', { name: 'Copy email' }));

    expect(liveStatus).toHaveTextContent('Could not copy. The email is matiaslimina@gmail.com');
    expect(hero.querySelector('.copy-note')).toHaveTextContent(
      'Could not copy. The email is matiaslimina@gmail.com',
    );
  });

  it('renders Download CV links in Hero and Contact clarifying "(inglés)" in ES and pointing to the same PDF in ES and EN', async () => {
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const hero = screen.getByRole('region', { name: 'Matías Limina' });
    const contact = screen.getByRole('region', { name: 'Contacto' });

    const esHeroCv = within(hero).getByRole('link', { name: 'Descargar CV (inglés)' });
    const esContactCv = within(contact).getByRole('link', { name: 'Descargar CV (inglés)' });

    for (const link of [esHeroCv, esContactCv]) {
      expect(link).toHaveAttribute('href', '/Matias-Limina-CV.pdf');
      expect(link).toHaveAttribute('download', 'Matias-Limina-CV.pdf');
    }

    await user.click(screen.getByRole('button', { name: 'EN' }));

    const enContact = screen.getByRole('region', { name: 'Contact' });
    const enHeroCv = within(hero).getByRole('link', { name: 'Download CV' });
    const enContactCv = within(enContact).getByRole('link', { name: 'Download CV' });

    for (const link of [enHeroCv, enContactCv]) {
      expect(link).toHaveAttribute('href', '/Matias-Limina-CV.pdf');
      expect(link).toHaveAttribute('download', 'Matias-Limina-CV.pdf');
    }
  });

  it('serves a valid provisional public CV PDF with public profile details and zero phone numbers (ADR-0002)', () => {
    const cvPath = resolve(process.cwd(), 'public', 'Matias-Limina-CV.pdf');
    expect(existsSync(cvPath)).toBe(true);

    const rawBytes = readFileSync(cvPath);
    const pdfText = rawBytes.toString('latin1');

    expect(pdfText.startsWith('%PDF-')).toBe(true);
    expect(pdfText.trimEnd().endsWith('%%EOF')).toBe(true);

    // Extract text runs from PDF Tj operators (handling escaped parentheses, excluding xref byte offsets)
    const contentText = Array.from(pdfText.matchAll(/\(((?:\\.|[^\\()])*)\)\s*Tj/g), (m) =>
      m[1].replace(/\\\(/g, '(').replace(/\\\)/g, ')').replace(/\\\\/g, '\\'),
    ).join('\n');

    expect(contentText).toContain('Matias Limina');
    expect(contentText).toContain('Junior AI Engineer');
    expect(contentText).toContain('matiaslimina@gmail.com');
    expect(contentText).toContain('Mendoza, Argentina');
    expect(contentText).toContain('LinkedIn');
    expect(contentText).toContain('GitHub');
    expect(contentText).toContain('App Calorias');
    expect(contentText).toContain('mstack');
    expect(contentText).toContain('UTN');
    expect(contentText).toContain('The Odin Project');

    // ADR-0002: zero phone numbers and zero private repo references
    expect(contentText).not.toMatch(/\+54/);
    expect(contentText).not.toMatch(/\b0?261\b/);
    expect(contentText).not.toMatch(/\d{8,}/);
    expect(contentText).not.toMatch(/(?:\+?\d{1,3}[\s.-])?(?:\(?\d{2,4}\)?[\s.-]){2,}\d{3,4}/);
    expect(pdfText).not.toContain('AppCaloriasPersonal');
  });

  it('contains zero links or DOM HTML referencing the private AppCaloriasPersonal repository (ADR-0002)', async () => {
    const { container, user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    const assertNoPrivateRepo = () => {
      const links = screen.getAllByRole('link');
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) {
        expect(link.getAttribute('href') ?? '').not.toContain('AppCaloriasPersonal');
      }
      expect(container.innerHTML).not.toContain('AppCaloriasPersonal');
    };

    assertNoPrivateRepo();
    await user.click(screen.getByRole('button', { name: 'EN' }));
    assertNoPrivateRepo();
  });
});
