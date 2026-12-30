import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { METRICS, METRICS_DATE } from '../data/metrics';
import { PORTFOLIO_EMAIL, URLS } from '../data/urls';
import {
  injectHtmlFragments,
  PRE_PAINT_CONCEALMENT_SCRIPT,
  renderNoscriptHtml,
} from '../lib/htmlFragments';
import { applyAbsoluteSocialUrls, resolveSocialOrigin } from '../lib/socialMeta';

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

function readRepoFile(relativePath: string): string {
  const filePath = resolve(ROOT, relativePath);
  expect(existsSync(filePath), `${relativePath} must exist`).toBe(true);
  return readFileSync(filePath, 'utf-8');
}

function parseAttributes(tagContent: string): Map<string, string> {
  const attrs = new Map<string, string>();
  for (const match of tagContent.matchAll(/([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    attrs.set(match[1].toLowerCase(), match[2] ?? match[3] ?? '');
  }
  return attrs;
}

function getHtmlLang(html: string): string | null {
  const match = html.match(/<html\b([^>]*)>/i);
  if (!match) return null;
  return parseAttributes(match[1]).get('lang') ?? null;
}

function getTitleText(html: string): string | null {
  const match = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : null;
}

function getMetaContent(html: string, attr: 'name' | 'property', key: string): string | null {
  for (const match of html.matchAll(/<meta\b([^>]*)>/gi)) {
    const attrs = parseAttributes(match[1]);
    if (attrs.get(attr) === key) {
      return attrs.get('content') ?? null;
    }
  }
  return null;
}

function hasModuleScript(html: string, src: string): boolean {
  for (const match of html.matchAll(/<script\b([^>]*)>/gi)) {
    const attrs = parseAttributes(match[1]);
    if (attrs.get('type') === 'module' && attrs.get('src') === src) {
      return true;
    }
  }
  return false;
}

function runPrePaintScript(env: {
  search?: string;
  hash?: string;
  storedRevealed?: string | null;
  storageThrows?: boolean;
  forcedColors?: boolean;
  reducedMotion?: boolean;
}): string[] {
  const script = PRE_PAINT_CONCEALMENT_SCRIPT;
  expect(script.trim()).not.toBe('');

  const classes = new Set<string>();
  const fakeDoc = {
    documentElement: {
      classList: {
        add: (...names: string[]) => names.forEach((n) => classes.add(n)),
      },
    },
  };
  const fakeMatchMedia = (query: string) => ({
    matches:
      (query.includes('forced-colors: active') && Boolean(env.forcedColors)) ||
      (query.includes('prefers-reduced-motion: reduce') && Boolean(env.reducedMotion)),
  });
  const fakeStorage = {
    getItem: (key: string) => {
      if (env.storageThrows) {
        throw new Error('SecurityError');
      }
      return key === 'ml-revealed' ? (env.storedRevealed ?? null) : null;
    },
  };
  const fakeLocation = {
    search: env.search ?? '',
    hash: env.hash ?? '',
  };
  const fakeWindow = { matchMedia: fakeMatchMedia };

  const fn = new Function(
    'document',
    'window',
    'matchMedia',
    'location',
    'localStorage',
    script,
  );
  fn(fakeDoc, fakeWindow, fakeMatchMedia, fakeLocation, fakeStorage);
  return [...classes];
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
    const raw = readRepoFile('index.html');

    expect(getHtmlLang(raw)).toBe('es');
    expect(getTitleText(raw)).toBe('Matías Limina, Full-Stack Developer');

    const desc = getMetaContent(raw, 'name', 'description');
    expect(desc).toContain('App Calorías en producción');
    expect(desc).toContain('mstack');

    expect(getMetaContent(raw, 'property', 'og:type')).toBe('website');
    expect(getMetaContent(raw, 'property', 'og:locale')).toBe('es_AR');
    expect(getMetaContent(raw, 'property', 'og:locale:alternate')).toBe('en_US');
    expect(getMetaContent(raw, 'property', 'og:title')).toBe('Matías Limina, Full-Stack Developer');
    expect(getMetaContent(raw, 'property', 'og:description')).toBe(desc);
    expect(getMetaContent(raw, 'property', 'og:image')).toBe('/og-es.png');
    expect(getMetaContent(raw, 'property', 'og:image:width')).toBe('1200');
    expect(getMetaContent(raw, 'property', 'og:image:height')).toBe('630');
    expect(getMetaContent(raw, 'property', 'og:image:alt')).toContain('Matías Limina');
    expect(getMetaContent(raw, 'property', 'og:image:alt')).toContain('Full-Stack Developer');

    expect(getMetaContent(raw, 'name', 'twitter:card')).toBe('summary_large_image');
    expect(getMetaContent(raw, 'name', 'twitter:title')).toBe('Matías Limina, Full-Stack Developer');
    expect(getMetaContent(raw, 'name', 'twitter:description')).toBe(desc);
    expect(getMetaContent(raw, 'name', 'twitter:image')).toBe('/og-es.png');

    expect(hasModuleScript(raw, '/src/main.tsx')).toBe(true);

    for (const fragment of FORBIDDEN_REPO_FRAGMENTS) {
      expect(raw).not.toContain(fragment);
    }
    for (const char of FORBIDDEN_TYPOGRAPHY) {
      expect(raw).not.toContain(char);
    }
  });

  it('includes complete EN Open Graph and Twitter tags in en.html pointing to /og-en.png', () => {
    const raw = readRepoFile('en.html');

    expect(getHtmlLang(raw)).toBe('en');
    expect(getTitleText(raw)).toBe('Matías Limina, Full-Stack Developer');

    const desc = getMetaContent(raw, 'name', 'description');
    expect(desc).toContain('App Calorías in production');
    expect(desc).toContain('mstack');

    expect(getMetaContent(raw, 'property', 'og:type')).toBe('website');
    expect(getMetaContent(raw, 'property', 'og:locale')).toBe('en_US');
    expect(getMetaContent(raw, 'property', 'og:locale:alternate')).toBe('es_AR');
    expect(getMetaContent(raw, 'property', 'og:title')).toBe('Matías Limina, Full-Stack Developer');
    expect(getMetaContent(raw, 'property', 'og:description')).toBe(desc);
    expect(getMetaContent(raw, 'property', 'og:image')).toBe('/og-en.png');
    expect(getMetaContent(raw, 'property', 'og:image:width')).toBe('1200');
    expect(getMetaContent(raw, 'property', 'og:image:height')).toBe('630');
    expect(getMetaContent(raw, 'property', 'og:image:alt')).toContain('Matías Limina');
    expect(getMetaContent(raw, 'property', 'og:image:alt')).toContain('Full-Stack Developer');

    expect(getMetaContent(raw, 'name', 'twitter:card')).toBe('summary_large_image');
    expect(getMetaContent(raw, 'name', 'twitter:title')).toBe('Matías Limina, Full-Stack Developer');
    expect(getMetaContent(raw, 'name', 'twitter:description')).toBe(desc);
    expect(getMetaContent(raw, 'name', 'twitter:image')).toBe('/og-en.png');

    expect(hasModuleScript(raw, '/src/main.tsx')).toBe(true);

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

    expect(
      resolveSocialOrigin({
        VERCEL_ENV: 'preview',
        VERCEL_PROJECT_PRODUCTION_URL: ' https://matiaslimina.vercel.app/// ',
      }),
    ).toBe('https://matiaslimina.vercel.app');

    expect(resolveSocialOrigin({})).toBeNull();
    expect(resolveSocialOrigin({ VERCEL_URL: '   ' })).toBeNull();

    const esHtml = readRepoFile('index.html');
    const enHtml = readRepoFile('en.html');

    const prodEs = applyAbsoluteSocialUrls(esHtml, 'index.html', 'https://matiaslimina.vercel.app');
    expect(getMetaContent(prodEs, 'property', 'og:url')).toBe('https://matiaslimina.vercel.app/');
    expect(getMetaContent(prodEs, 'property', 'og:image')).toBe(
      'https://matiaslimina.vercel.app/og-es.png',
    );
    expect(getMetaContent(prodEs, 'name', 'twitter:image')).toBe(
      'https://matiaslimina.vercel.app/og-es.png',
    );

    const previewEn = applyAbsoluteSocialUrls(enHtml, 'C:\\repo\\en.html', 'https://preview.vercel.app/');
    expect(getMetaContent(previewEn, 'property', 'og:url')).toBe(
      'https://preview.vercel.app/?lang=en',
    );
    expect(getMetaContent(previewEn, 'property', 'og:image')).toBe(
      'https://preview.vercel.app/og-en.png',
    );
    expect(getMetaContent(previewEn, 'name', 'twitter:image')).toBe(
      'https://preview.vercel.app/og-en.png',
    );

    expect(applyAbsoluteSocialUrls(esHtml, 'index.html', null)).toBe(esHtml);

    const replacedExisting = applyAbsoluteSocialUrls(
      '<head><meta property="og:url" content="https://old.example/" /></head>',
      'index.html',
      'new.example',
    );
    expect(getMetaContent(replacedExisting, 'property', 'og:url')).toBe('https://new.example/');
    expect(replacedExisting.match(/property="og:url"/g)).toHaveLength(1);

    const fallbackHead = applyAbsoluteSocialUrls(
      '<head><title>Test</title></head>',
      'en.html',
      'fallback.example',
    );
    expect(getMetaContent(fallbackHead, 'property', 'og:url')).toBe(
      'https://fallback.example/?lang=en',
    );
  });

  it('injects single-source pre-paint script and dynamic <noscript> metrics/URLs into both ES and EN HTML entrypoints', () => {
    const rawEs = readRepoFile('index.html');
    const rawEn = readRepoFile('en.html');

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

  it('decides Concealment before first paint via PRE_PAINT_CONCEALMENT_SCRIPT using the exact priority order and requires .js.is-concealing in CSS', () => {
    // 1. forced-colors beats everything (even ?intro=1)
    expect(runPrePaintScript({ search: '?intro=1', forcedColors: true })).toEqual(['js']);

    // 2. ?revealed=1 skips always (even with ?intro=1); #revealed hash does NOT skip
    expect(runPrePaintScript({ search: '?intro=1&revealed=1' })).toEqual(['js']);
    expect(runPrePaintScript({ hash: '#revealed' })).toEqual(['js', 'is-concealing', 'is-first']);

    // 3. ?intro=1 forces even after prior visit, adding is-gentle under reduced motion
    expect(runPrePaintScript({ search: '?intro=1', storedRevealed: '1' })).toEqual([
      'js',
      'is-concealing',
      'is-first',
    ]);
    expect(
      runPrePaintScript({ search: '?intro=1', storedRevealed: '1', reducedMotion: true }),
    ).toEqual(['js', 'is-concealing', 'is-first', 'is-gentle']);

    // 4. Primera visita plays; repeat visit skips; restricted localStorage falls back to Primera visita
    expect(runPrePaintScript({})).toEqual(['js', 'is-concealing', 'is-first']);
    expect(runPrePaintScript({ reducedMotion: true })).toEqual([
      'js',
      'is-concealing',
      'is-first',
      'is-gentle',
    ]);
    expect(runPrePaintScript({ storedRevealed: '1' })).toEqual(['js']);
    expect(runPrePaintScript({ storageThrows: true })).toEqual(['js', 'is-concealing', 'is-first']);

    // Without JS: concealment CSS requires .js.is-concealing so content stays visible
    const concealmentCss = readRepoFile('src/styles/concealment.css');
    expect(concealmentCss).toContain('.js.is-concealing .concealment');
  });
});

describe('Vercel routing and security headers', () => {
  it('routes /?lang=en to /en.html strictly before the filesystem handler while preserving all security headers', () => {
    const raw = readRepoFile('vercel.json');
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

describe('Night Vanilla static stylesheet contract', () => {
  it('styles Night Vanilla via src/styles/night-vanilla.css derived from tokens.css with dual framing at <=640px and zero animation', () => {
    const mainTsx = readRepoFile('src/main.tsx');
    expect(mainTsx).toContain('./styles/night-vanilla.css');

    const css = readRepoFile('src/styles/night-vanilla.css');
    // Zero CSS animations, keyframes, or transitions
    expect(css).not.toMatch(/@keyframes/i);
    expect(css).not.toMatch(/\banimation\b\s*:/i);
    expect(css).not.toMatch(/\banimation-[a-z-]+\s*:/i);
    expect(css).not.toMatch(/\btransition\b\s*:/i);

    // Every --nv-* custom property derives from Evernight tokens.css variables (zero raw hex colors)
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    const nvTokenRefs = [
      '--nv-fog-base',
      '--nv-fog-deep',
      '--nv-glow',
      '--nv-stem',
      '--nv-petal-mid',
      '--nv-petal-light',
      '--nv-vein',
      '--nv-core',
    ];
    for (const token of nvTokenRefs) {
      expect(css).toContain(`${token}:`);
    }
    expect(css).toContain('var(--vanilla)');
    expect(css).toContain('var(--vanilla-pale)');
    expect(css).toContain('var(--slate-deep)');

    // Dual framing switches at max-width: 640px and ignores pointer events
    expect(css).toMatch(/@media\s*\(max-width:\s*640px\)/);
    expect(css).toContain('.nv-threshold-wide');
    expect(css).toContain('.nv-threshold-narrow');
    expect(css).not.toContain('.flora');
    expect(css).toContain('pointer-events: none');
  });
});

describe('Public URL catalog and metrics metadata (ADR-0002)', () => {
  it('never exposes forbidden private or archive repository URLs in URLS catalog and keeps ISO METRICS_DATE', () => {
    const catalogUrls = Object.values(URLS);
    expect(catalogUrls.length).toBeGreaterThan(0);

    for (const fragment of FORBIDDEN_REPO_FRAGMENTS) {
      for (const href of catalogUrls) {
        expect(href).not.toContain(fragment);
      }
    }

    expect(METRICS_DATE).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
