import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

function getMetaContent(doc: Document, selector: string): string | null {
  return doc.querySelector(selector)?.getAttribute('content') ?? null;
}

function mountSocialMetaTags(imageBase = ''): () => void {
  const tags: Array<{ attr: 'property' | 'name'; key: string; content: string }> = [
    { attr: 'property', key: 'og:locale', content: 'es_AR' },
    { attr: 'property', key: 'og:title', content: 'Matías Limina, Full-Stack Developer' },
    { attr: 'property', key: 'og:description', content: '' },
    { attr: 'property', key: 'og:image', content: `${imageBase}/og-es.png` },
    { attr: 'property', key: 'og:image:alt', content: '' },
    { attr: 'name', key: 'twitter:title', content: 'Matías Limina, Full-Stack Developer' },
    { attr: 'name', key: 'twitter:description', content: '' },
    { attr: 'name', key: 'twitter:image', content: `${imageBase}/og-es.png` },
  ];

  const created = tags.map(({ attr, key, content }) => {
    const meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    meta.setAttribute('content', content);
    document.head.appendChild(meta);
    return meta;
  });

  return () => {
    for (const el of created) {
      el.remove();
    }
  };
}

describe('Client-side Open Graph & Twitter metadata synchronization', () => {
  let cleanupMeta: (() => void) | null = null;

  afterEach(() => {
    cleanupMeta?.();
    cleanupMeta = null;
    resetPortfolioEnvironment();
  });

  it('updates OG and Twitter meta tags live when switching between ES and EN, preserving absolute origin', async () => {
    cleanupMeta = mountSocialMetaTags('https://matiaslimina.vercel.app');
    const { user } = renderPortfolio({ navigatorLanguage: 'es-AR' });

    expect(getMetaContent(document, 'meta[property="og:locale"]')).toBe('es_AR');
    expect(getMetaContent(document, 'meta[property="og:title"]')).toBe(
      'Matías Limina, Full-Stack Developer',
    );
    expect(getMetaContent(document, 'meta[property="og:description"]')).toContain(
      'App Calorías en producción',
    );
    expect(getMetaContent(document, 'meta[property="og:image"]')).toBe(
      'https://matiaslimina.vercel.app/og-es.png',
    );
    expect(getMetaContent(document, 'meta[property="og:image:alt"]')).toContain(
      'App Calorías en producción',
    );
    expect(getMetaContent(document, 'meta[name="twitter:title"]')).toBe(
      'Matías Limina, Full-Stack Developer',
    );
    expect(getMetaContent(document, 'meta[name="twitter:description"]')).toContain(
      'App Calorías en producción',
    );
    expect(getMetaContent(document, 'meta[name="twitter:image"]')).toBe(
      'https://matiaslimina.vercel.app/og-es.png',
    );

    await user.click(screen.getByRole('button', { name: 'EN' }));

    expect(getMetaContent(document, 'meta[property="og:locale"]')).toBe('en_US');
    expect(getMetaContent(document, 'meta[property="og:description"]')).toContain(
      'App Calorías in production',
    );
    expect(getMetaContent(document, 'meta[property="og:image"]')).toBe(
      'https://matiaslimina.vercel.app/og-en.png',
    );
    expect(getMetaContent(document, 'meta[property="og:image:alt"]')).toContain(
      'App Calorías in production',
    );
    expect(getMetaContent(document, 'meta[name="twitter:description"]')).toContain(
      'App Calorías in production',
    );
    expect(getMetaContent(document, 'meta[name="twitter:image"]')).toBe(
      'https://matiaslimina.vercel.app/og-en.png',
    );

    await user.click(screen.getByRole('button', { name: 'ES' }));

    expect(getMetaContent(document, 'meta[property="og:locale"]')).toBe('es_AR');
    expect(getMetaContent(document, 'meta[property="og:image"]')).toBe(
      'https://matiaslimina.vercel.app/og-es.png',
    );
    expect(getMetaContent(document, 'meta[name="twitter:image"]')).toBe(
      'https://matiaslimina.vercel.app/og-es.png',
    );
  });
});

describe('Vercel Web Analytics (cookie-free, production only)', () => {
  afterEach(() => {
    resetPortfolioEnvironment();
  });

  it('mounts Vercel Web Analytics in production mode without rendering any cookie banner', () => {
    renderPortfolio({ buildMode: 'production' });

    const analyticsScript = document.head.querySelector<HTMLScriptElement>(
      'script[data-sdkn^="@vercel/analytics"]',
    );
    expect(analyticsScript).not.toBeNull();
    expect(analyticsScript?.getAttribute('src')).toBe('/_vercel/insights/script.js');
    expect(analyticsScript?.defer).toBe(true);
    expect(document.cookie).toBe('');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByText(/aceptar cookies|accept cookies|cookie consent|consentimiento/i)).not.toBeInTheDocument();
  });

  it('omits Vercel Web Analytics in development and preview modes', () => {
    const dev = renderPortfolio({ buildMode: 'development' });
    expect(document.head.querySelector('script[data-sdkn^="@vercel/analytics"]')).toBeNull();
    dev.unmount();

    renderPortfolio({ buildMode: 'preview' });
    expect(document.head.querySelector('script[data-sdkn^="@vercel/analytics"]')).toBeNull();
  });
});
