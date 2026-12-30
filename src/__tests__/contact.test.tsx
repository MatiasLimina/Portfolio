import { screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { useCopyEmail } from '../hooks/useCopyEmail';
import { renderSection, resetSectionEnvironment } from '../test/renderSection';

function ContactCopyHarness() {
  const copyEmail = useCopyEmail();
  return (
    <>
      <div className="sr-only" id="copy-status" role="status" aria-live="polite" aria-atomic="true">
        {copyEmail.announcement}
      </div>
      <ContactSection
        copyFeedback={copyEmail.feedbackSource === 'contact' ? copyEmail.feedbackMessage : ''}
        onCopyEmail={() => {
          void copyEmail.copy('contact');
        }}
      />
    </>
  );
}

describe('Contact section, Copy email, and Public CV (Seam 1)', () => {
  afterEach(() => {
    resetSectionEnvironment();
  });

  it('renders Contact section, external links, and sober colophon footer in ES and EN', () => {
    const { setLang } = renderSection(
      <>
        <ContactSection />
        <Footer />
      </>,
    );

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

    setLang('en');

    const enContact = screen.getByRole('region', { name: 'Contact' });
    expect(
      within(enContact).getByRole('link', {
        name: /App Calorías in production \(opens in a new tab\)/i,
      }),
    ).toHaveAttribute('href', 'https://app-calorias-personal.vercel.app/');
  });

  it('falls back to document.execCommand("copy") when navigator.clipboard.writeText fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'));
    const execCommand = vi.fn().mockReturnValue(true);

    const { user } = renderSection(<ContactCopyHarness />, {
      lang: 'es',
      clipboard: { writeText, execCommand, secureContext: true },
    });

    const contact = screen.getByRole('region', { name: 'Contacto' });
    await user.click(within(contact).getByRole('button', { name: 'Copiar email' }));

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(document.getElementById('copy-status')).toHaveTextContent('Email copiado al portapapeles');
    expect(contact.querySelector('.copy-note')).toHaveTextContent('Email copiado al portapapeles');
  });

  it('uses document.execCommand("copy") directly when not in a secure context', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const execCommand = vi.fn().mockReturnValue(true);

    const { user } = renderSection(<ContactCopyHarness />, {
      lang: 'en',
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

    const { user, setLang } = renderSection(<ContactCopyHarness />, {
      lang: 'es',
      clipboard: { writeText, execCommand, secureContext: true },
    });

    const contact = screen.getByRole('region', { name: 'Contacto' });
    await user.click(within(contact).getByRole('button', { name: 'Copiar email' }));

    const liveStatus = document.getElementById('copy-status')!;
    expect(liveStatus).toHaveTextContent('No se pudo copiar. El email es matiaslimina@gmail.com');
    const contactFeedback = contact.querySelector('.copy-note');
    expect(contactFeedback).toHaveAttribute('aria-hidden', 'true');
    expect(contactFeedback).toHaveTextContent('No se pudo copiar. El email es matiaslimina@gmail.com');

    setLang('en');
    const enContact = screen.getByRole('region', { name: 'Contact' });
    await user.click(within(enContact).getByRole('button', { name: 'Copy email' }));

    expect(liveStatus).toHaveTextContent('Could not copy. The email is matiaslimina@gmail.com');
    expect(enContact.querySelector('.copy-note')).toHaveTextContent(
      'Could not copy. The email is matiaslimina@gmail.com',
    );
  });

  it('renders Download CV links in Hero and Contact clarifying "(inglés)" in ES and pointing to the same PDF in ES and EN', () => {
    const { setLang } = renderSection(
      <>
        <HeroSection />
        <ContactSection />
      </>,
    );

    const hero = screen.getByRole('region', { name: 'Matías Limina' });
    const contact = screen.getByRole('region', { name: 'Contacto' });

    const esHeroCv = within(hero).getByRole('link', { name: 'Descargar CV (inglés)' });
    const esContactCv = within(contact).getByRole('link', { name: 'Descargar CV (inglés)' });

    for (const link of [esHeroCv, esContactCv]) {
      expect(link).toHaveAttribute('href', '/Matias-Limina-CV.pdf');
      expect(link).toHaveAttribute('download', 'Matias-Limina-CV.pdf');
    }

    setLang('en');

    const enContact = screen.getByRole('region', { name: 'Contact' });
    const enHeroCv = within(hero).getByRole('link', { name: 'Download CV' });
    const enContactCv = within(enContact).getByRole('link', { name: 'Download CV' });

    for (const link of [enHeroCv, enContactCv]) {
      expect(link).toHaveAttribute('href', '/Matias-Limina-CV.pdf');
      expect(link).toHaveAttribute('download', 'Matias-Limina-CV.pdf');
    }
  });

  it('invites freelance projects and full-stack roles in ES and EN', () => {
    const { setLang } = renderSection(<ContactSection />, { lang: 'es' });
    expect(screen.getByRole('region', { name: 'Contacto' })).toHaveTextContent(
      'Abierto a proyectos freelance y posiciones full-stack, en remoto.',
    );

    setLang('en');
    expect(screen.getByRole('region', { name: 'Contact' })).toHaveTextContent(
      'Open to freelance projects and full-stack roles, remote.',
    );
  });
});
