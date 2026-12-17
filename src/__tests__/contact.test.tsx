import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { inflateSync } from 'node:zlib';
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

  it('serves a valid public CV PDF with public profile details and zero phone numbers (ADR-0002)', () => {
    const cvPath = resolve(process.cwd(), 'public', 'Matias-Limina-CV.pdf');
    expect(existsSync(cvPath)).toBe(true);

    const rawBytes = readFileSync(cvPath);
    const pdfText = rawBytes.toString('latin1');

    expect(pdfText.startsWith('%PDF-')).toBe(true);
    expect(pdfText.trimEnd().endsWith('%%EOF')).toBe(true);

    // Inflate FlateDecode streams and decode Type0 ToUnicode CMaps (plus plain Tj fallback)
    const objs = new Map<number, { body: string; dec: string }>();
    for (const m of pdfText.matchAll(/(\d+)\s+0\s+obj\b([\s\S]*?)endobj/g)) {
      const id = Number(m[1]);
      const body = m[2];
      let dec = '';
      const streamRel = m[0].indexOf('stream');
      if (streamRel !== -1 && m.index !== undefined) {
        let start = m.index + streamRel + 6;
        if (rawBytes[start] === 0x0d && rawBytes[start + 1] === 0x0a) start += 2;
        else if (rawBytes[start] === 0x0a) start += 1;
        const end = rawBytes.indexOf('endstream', start);
        if (end !== -1) {
          try {
            dec = inflateSync(rawBytes.subarray(start, end)).toString('latin1');
          } catch {
            dec = rawBytes.subarray(start, end).toString('latin1');
          }
        }
      }
      objs.set(id, { body, dec });
    }

    const decodeUtf16Hex = (hex: string): string => {
      let result = '';
      for (let i = 0; i < hex.length; i += 4) {
        result += String.fromCharCode(parseInt(hex.slice(i, i + 4), 16));
      }
      return result;
    };

    const fontMaps = new Map<string, Map<string, string>>();
    for (const [, o] of objs) {
      for (const fm of o.body.matchAll(/\/(F\d+)\s+(\d+)\s+0\s+R/g)) {
        const fObj = objs.get(Number(fm[2]));
        const tu = fObj?.body.match(/\/ToUnicode\s+(\d+)\s+0\s+R/);
        if (!tu) continue;
        const cmap = objs.get(Number(tu[1]))?.dec ?? '';
        const map = new Map<string, string>();
        for (const section of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
          for (const c of section[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) {
            map.set(c[1].toUpperCase(), decodeUtf16Hex(c[2]));
          }
        }
        for (const section of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
          for (const r of section[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) {
            const lo = parseInt(r[1], 16);
            const hi = parseInt(r[2], 16);
            let dst = parseInt(r[3], 16);
            for (let code = lo; code <= hi; code += 1, dst += 1) {
              map.set(code.toString(16).toUpperCase().padStart(r[1].length, '0'), String.fromCharCode(dst));
            }
          }
        }
        fontMaps.set(fm[1], map);
      }
    }

    let contentText = '';
    for (const [, o] of objs) {
      if (!o.dec.includes('BT') || !o.dec.includes('TJ')) continue;
      let curFont = '';
      for (const tok of o.dec.matchAll(/\/(F\d+)\s+[\d.]+\s+Tf|\[([^\]]*)\]\s*TJ/g)) {
        if (tok[1]) {
          curFont = tok[1];
          continue;
        }
        const map = fontMaps.get(curFont);
        if (!map) continue;
        for (const part of tok[2].matchAll(/<([0-9A-Fa-f]+)>|(-?\d+)/g)) {
          if (part[2] && Number(part[2]) < -120) {
            contentText += ' ';
          } else if (part[1]) {
            for (let i = 0; i < part[1].length; i += 4) {
              contentText += map.get(part[1].slice(i, i + 4).toUpperCase()) ?? '';
            }
          }
        }
        contentText += '\n';
      }
    }
    if (!contentText.trim()) {
      contentText = Array.from(pdfText.matchAll(/\(((?:\\.|[^\\()])*)\)\s*Tj/g), (m) =>
        m[1].replace(/\\\(/g, '(').replace(/\\\)/g, ')').replace(/\\\\/g, '\\'),
      ).join('\n');
    }

    const normalizedText = contentText.replace(/\s+/g, ' ');
    expect(normalizedText).toContain('Matias Limina');
    expect(normalizedText).toContain('Junior AI Engineer');
    expect(normalizedText).toContain('matiaslimina@gmail.com');
    expect(normalizedText).toContain('Mendoza, Argentina');
    expect(normalizedText).toContain('mstack');
    expect(normalizedText).toContain('UTN');
    expect(normalizedText).toContain('The Odin Project');

    const uris = Array.from(pdfText.matchAll(/\/URI\s*\(([^)]+)\)/g), (m) => m[1]);
    expect(uris).toContain('mailto:matiaslimina@gmail.com');
    expect(uris).toContain('https://github.com/MatiasLimina');
    expect(uris.some((u) => u.includes('linkedin.com/in/matias-nicolas-limina'))).toBe(true);

    // ADR-0002: zero phone numbers, zero tel: links, and zero private repo references
    const textWithoutLinkedInId = normalizedText.replace(/363699216/g, '');
    expect(textWithoutLinkedInId).not.toMatch(/\+54/);
    expect(textWithoutLinkedInId).not.toMatch(/\b0?261\b/);
    expect(textWithoutLinkedInId).not.toMatch(/\d{8,}/);
    expect(textWithoutLinkedInId).not.toMatch(/(?:\+?\d{1,3}[\s.-])?(?:\(?\d{2,4}\)?[\s.-]){2,}\d{3,4}/);
    expect(uris.some((u) => /^tel:/i.test(u))).toBe(false);
    expect(pdfText).not.toContain('AppCaloriasPersonal');
    expect(normalizedText).not.toContain('AppCaloriasPersonal');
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
