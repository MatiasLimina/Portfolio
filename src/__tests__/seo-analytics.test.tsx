import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { METRICS } from '../data/metrics';
import { PORTFOLIO_EMAIL, URLS } from '../data/urls';
import {
  injectHtmlFragments,
  PRE_PAINT_CONCEALMENT_SCRIPT,
  renderNoscriptHtml,
} from '../lib/htmlFragments';
import { applyAbsoluteSocialUrls, resolveSocialOrigin } from '../lib/socialMeta';
import { renderPortfolio, resetPortfolioEnvironment } from '../test/renderPortfolio';

const ROOT = process.cwd();
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const FORBIDDEN_REPO_FRAGMENTS = ['AppCaloriasPersonal', 'BaseDeDatos2', 'Integrador_Prog2'] as const;
const FORBIDDEN_TYPOGRAPHY = ['—', '·', '→'] as const;

function readPngDimensions(buffer: Buffer): { readonly width: number; readonly height: number } {
  expect(buffer.subarray(0, 8).equals(PNG_SIGNATURE)).toBe(true);
  expect(buffer.subarray(12, 16).toString('ascii')).toBe('IHDR');
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function parseHtmlFile(filename: string): { readonly raw: string; readonly doc: Document } {
  const filePath = resolve(ROOT, filename);
  expect(existsSync(filePath), `${filename} must exist`).toBe(true);
  const raw = readFileSync(filePath, 'utf-8');
  const doc = new DOMParser().parseFromString(raw, 'text/html');
  return { raw, doc };
}

function getMetaContent(doc: Document, selector: string): string | null {
  return doc.querySelector(selector)?.getAttribute('content') ?? null;
}

describe('Static Evernight OG preview images', () => {
  it('provides distinct valid 1200x630 PNG preview images for ES and EN', () => {
    const esPath = resolve(ROOT, 'public/og-es.png');
    const enPath = resolve(ROOT, 'public/og-en.png');

    expect(existsSync(esPath), 'public/og-es.png must exist').toBe(true);
    expect(existsSync(enPath), 'public/og-en.png must exist').toBe(true);

    const esBuffer = readFileSync(esPath);
    const enBuffer = readFileSync(enPath);

    expect(esBuffer.length).toBeGreaterThan(10_000);
    expect(enBuffer.length).toBeGreaterThan(10_000);
    expect(readPngDimensions(esBuffer)).toEqual({ width: 1200, height: 630 });
    expect(readPngDimensions(enBuffer)).toEqual({ width: 1200, height: 630 });
    expect(esBuffer.equals(enBuffer)).toBe(false);
  });
});

describe('Static Open Graph & Twitter metadata in ES and EN entrypoints', () => {
  it('includes complete ES Open Graph and Twitter tags in index.html without private repo leaks', () => {
    const { raw, doc } = parseHtmlFile('index.html');

    expect(doc.documentElement.getAttribute('lang')).toBe('es');
    expect(doc.title).toBe('Matías Limina, Junior AI Engineer');

    const desc = getMetaContent(doc, 'meta[name="description"]');
    expect(desc).toContain('App Calorías en producción');
    expect(desc).toContain('mstack');

    expect(getMetaContent(doc, 'meta[property="og:type"]')).toBe('website');
    expect(getMetaContent(doc, 'meta[property="og:locale"]')).toBe('es_AR');
    expect(getMetaContent(doc, 'meta[property="og:locale:alternate"]')).toBe('en_US');
    expect(getMetaContent(doc, 'meta[property="og:title"]')).toBe('Matías Limina, Junior AI Engineer');
    expect(getMetaContent(doc, 'meta[property="og:description"]')).toBe(desc);
    expect(getMetaContent(doc, 'meta[property="og:image"]')).toBe('/og-es.png');
    expect(getMetaContent(doc, 'meta[property="og:image:width"]')).toBe('1200');
    expect(getMetaContent(doc, 'meta[property="og:image:height"]')).toBe('630');
    expect(getMetaContent(doc, 'meta[property="og:image:alt"]')).toContain('Matías Limina');
    expect(getMetaContent(doc, 'meta[property="og:image:alt"]')).toContain('Junior AI Engineer');

    expect(getMetaContent(doc, 'meta[name="twitter:card"]')).toBe('summary_large_image');
    expect(getMetaContent(doc, 'meta[name="twitter:title"]')).toBe('Matías Limina, Junior AI Engineer');
    expect(getMetaContent(doc, 'meta[name="twitter:description"]')).toBe(desc);
    expect(getMetaContent(doc, 'meta[name="twitter:image"]')).toBe('/og-es.png');

    expect(doc.querySelector('script[type="module"][src="/src/main.tsx"]')).not.toBeNull();

    for (const fragment of FORBIDDEN_REPO_FRAGMENTS) {
      expect(raw).not.toContain(fragment);
    }
    for (const char of FORBIDDEN_TYPOGRAPHY) {
      expect(raw).not.toContain(char);
    }
  });

  it('includes complete EN Open Graph and Twitter tags in en.html pointing to /og-en.png', () => {
    const { raw, doc } = parseHtmlFile('en.html');

    expect(doc.documentElement.getAttribute('lang')).toBe('en');
    expect(doc.title).toBe('Matías Limina, Junior AI Engineer');

    const desc = getMetaContent(doc, 'meta[name="description"]');
    expect(desc).toContain('App Calorías in production');
    expect(desc).toContain('mstack');

    expect(getMetaContent(doc, 'meta[property="og:type"]')).toBe('website');
    expect(getMetaContent(doc, 'meta[property="og:locale"]')).toBe('en_US');
    expect(getMetaContent(doc, 'meta[property="og:locale:alternate"]')).toBe('es_AR');
    expect(getMetaContent(doc, 'meta[property="og:title"]')).toBe('Matías Limina, Junior AI Engineer');
    expect(getMetaContent(doc, 'meta[property="og:description"]')).toBe(desc);
    expect(getMetaContent(doc, 'meta[property="og:image"]')).toBe('/og-en.png');
    expect(getMetaContent(doc, 'meta[property="og:image:width"]')).toBe('1200');
    expect(getMetaContent(doc, 'meta[property="og:image:height"]')).toBe('630');
    expect(getMetaContent(doc, 'meta[property="og:image:alt"]')).toContain('Matías Limina');
    expect(getMetaContent(doc, 'meta[property="og:image:alt"]')).toContain('Junior AI Engineer');

    expect(getMetaContent(doc, 'meta[name="twitter:card"]')).toBe('summary_large_image');
    expect(getMetaContent(doc, 'meta[name="twitter:title"]')).toBe('Matías Limina, Junior AI Engineer');
    expect(getMetaContent(doc, 'meta[name="twitter:description"]')).toBe(desc);
    expect(getMetaContent(doc, 'meta[name="twitter:image"]')).toBe('/og-en.png');

    expect(doc.querySelector('script[type="module"][src="/src/main.tsx"]')).not.toBeNull();

    for (const fragment of FORBIDDEN_REPO_FRAGMENTS) {
      expect(raw).not.toContain(fragment);
    }
    for (const char of FORBIDDEN_TYPOGRAPHY) {
      expect(raw).not.toContain(char);
    }
  });

  it('resolves absolute HTTPS URLs for Vercel production and preview deployments', () => {
    expect(
      resolveSocialOrigin({
        VERCEL_ENV: 'production',
        VERCEL_PROJECT_PRODUCTION_URL: 'matiaslimina.vercel.app',
        VERCEL_URL: 'portfolio-abc123.vercel.app',
      }),
    ).toBe('https://matiaslimina.vercel.app');

    expect(
      resolveSocialOrigin({
        VERCEL_ENV: 'preview',
        VERCEL_PROJECT_PRODUCTION_URL: 'matiaslimina.vercel.app',
        VERCEL_URL: 'portfolio-git-og-preview.vercel.app',
      }),
    ).toBe('https://portfolio-git-og-preview.vercel.app');

    expect(resolveSocialOrigin({})).toBeNull();

    const { raw: esHtml } = parseHtmlFile('index.html');
    const { raw: enHtml } = parseHtmlFile('en.html');

    const prodEs = applyAbsoluteSocialUrls(esHtml, 'index.html', 'https://matiaslimina.vercel.app');
    const prodEsDoc = new DOMParser().parseFromString(prodEs, 'text/html');
    expect(getMetaContent(prodEsDoc, 'meta[property="og:url"]')).toBe('https://matiaslimina.vercel.app/');
    expect(getMetaContent(prodEsDoc, 'meta[property="og:image"]')).toBe(
      'https://matiaslimina.vercel.app/og-es.png',
    );
    expect(getMetaContent(prodEsDoc, 'meta[name="twitter:image"]')).toBe(
      'https://matiaslimina.vercel.app/og-es.png',
    );

    const previewEn = applyAbsoluteSocialUrls(enHtml, 'en.html', 'https://preview.vercel.app');
    const previewEnDoc = new DOMParser().parseFromString(previewEn, 'text/html');
    expect(getMetaContent(previewEnDoc, 'meta[property="og:url"]')).toBe(
      'https://preview.vercel.app/?lang=en',
    );
    expect(getMetaContent(previewEnDoc, 'meta[property="og:image"]')).toBe(
      'https://preview.vercel.app/og-en.png',
    );
    expect(getMetaContent(previewEnDoc, 'meta[name="twitter:image"]')).toBe(
      'https://preview.vercel.app/og-en.png',
    );
  });

  it('injects single-source pre-paint script and dynamic <noscript> metrics/URLs into both ES and EN HTML entrypoints', () => {
    const { raw: rawEs } = parseHtmlFile('index.html');
    const { raw: rawEn } = parseHtmlFile('en.html');

    const transformedEs = injectHtmlFragments(rawEs, 'index.html');
    const transformedEn = injectHtmlFragments(rawEn, 'en.html');

    expect(transformedEs).toContain(PRE_PAINT_CONCEALMENT_SCRIPT);
    expect(transformedEn).toContain(PRE_PAINT_CONCEALMENT_SCRIPT);
    expect(transformedEs).toContain(renderNoscriptHtml('es'));
    expect(transformedEn).toContain(renderNoscriptHtml('en'));

    expect(transformedEs).toContain(
      `(${METRICS.mstack.mergedPrs} PRs mergeados de ${METRICS.mstack.closedIssues} issues, ${METRICS.mstack.skills} skills)`,
    );
    expect(transformedEn).toContain(
      `(${METRICS.mstack.mergedPrs} merged PRs across ${METRICS.mstack.closedIssues} closed issues, ${METRICS.mstack.skills} skills)`,
    );
    expect(transformedEn).toContain('Mechanic Workshop');
    expect(transformedEn).not.toContain('Auto Repair Shop');

    for (const html of [transformedEs, transformedEn]) {
      expect(html).toContain(URLS.appCaloriasLive);
      expect(html).toContain(URLS.mstackRepo);
      expect(html).toContain(URLS.tallerRepo);
      expect(html).toContain(PORTFOLIO_EMAIL);
      expect(html).not.toContain('CONCEALMENT_PRE_PAINT');
      expect(html).not.toContain('NOSCRIPT_FALLBACK');
      expect(html).not.toContain('#revealed');
      for (const fragment of FORBIDDEN_REPO_FRAGMENTS) {
        expect(html).not.toContain(fragment);
      }
      for (const char of FORBIDDEN_TYPOGRAPHY) {
        expect(html).not.toContain(char);
      }
    }
  });
});

describe('Vercel routing and security headers', () => {
  it('routes /?lang=en to /en.html strictly before the filesystem handler while preserving all security headers', () => {
    const raw = readFileSync(resolve(ROOT, 'vercel.json'), 'utf-8');
    const config = JSON.parse(raw) as {
      rewrites?: unknown;
      headers?: unknown;
      routes?: Array<{
        src?: string;
        has?: Array<{ type: string; key: string; value: string }>;
        dest?: string;
        headers?: Record<string, string>;
        continue?: boolean;
        handle?: string;
      }>;
    };

    // Vercel does not allow mixing `routes` with `rewrites` or `headers`, and `rewrites` runs after filesystem.
    expect(config.rewrites).toBeUndefined();
    expect(config.headers).toBeUndefined();
    const routes = config.routes ?? [];

    const headersIdx = routes.findIndex(
      (entry) =>
        entry.src === '/(.*)' &&
        entry.continue === true &&
        entry.headers?.['X-Content-Type-Options'] === 'nosniff' &&
        entry.headers?.['Referrer-Policy'] === 'strict-origin-when-cross-origin' &&
        entry.headers?.['X-Frame-Options'] === 'DENY',
    );
    const enRouteIdx = routes.findIndex(
      (entry) =>
        entry.src === '^/$' &&
        entry.dest === '/en.html' &&
        entry.has?.some((h) => h.type === 'query' && h.key === 'lang' && h.value === 'en'),
    );
    const filesystemIdx = routes.findIndex((entry) => entry.handle === 'filesystem');

    expect(headersIdx).toBeGreaterThanOrEqual(0);
    expect(enRouteIdx).toBeGreaterThanOrEqual(0);
    expect(filesystemIdx).toBeGreaterThanOrEqual(0);
    expect(headersIdx).toBeLessThan(enRouteIdx);
    expect(enRouteIdx).toBeLessThan(filesystemIdx);
  });
});

function mountSocialMetaTags(imageBase = ''): () => void {
  const tags: Array<{ attr: 'property' | 'name'; key: string; content: string }> = [
    { attr: 'property', key: 'og:locale', content: 'es_AR' },
    { attr: 'property', key: 'og:title', content: 'Matías Limina, Junior AI Engineer' },
    { attr: 'property', key: 'og:description', content: '' },
    { attr: 'property', key: 'og:image', content: `${imageBase}/og-es.png` },
    { attr: 'property', key: 'og:image:alt', content: '' },
    { attr: 'name', key: 'twitter:title', content: 'Matías Limina, Junior AI Engineer' },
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
      'Matías Limina, Junior AI Engineer',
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
      'Matías Limina, Junior AI Engineer',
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
