import { existsSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { Window } from 'happy-dom';
import { createServer, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { en } from './src/i18n/en';
import { es } from './src/i18n/es';
import { injectHtmlFragments } from './src/lib/htmlFragments';
import { applyAbsoluteSocialUrls, resolveSocialOrigin } from './src/lib/socialMeta';

const ROOT_DIR = dirname(fileURLToPath(import.meta.url));
const VIRTUAL_SSG_ID = 'virtual:portfolio-ssg-data';
const RESOLVED_VIRTUAL_SSG_ID = `\0${VIRTUAL_SSG_ID}`;
const VIRTUAL_PHONE_ID = 'virtual:portfolio-phone-panels';
const RESOLVED_VIRTUAL_PHONE_ID = `\0${VIRTUAL_PHONE_ID}`;
const CRITICAL_FONT_PREFIXES = ['cormorant-garamond-500-', 'dm-sans-400-'] as const;

type BuildMode = 'development' | 'preview' | 'production';

function resolveBuildMode(command: 'serve' | 'build'): BuildMode {
  if (command === 'serve') {
    return 'development';
  }
  if (process.env.VERCEL_ENV === 'preview') {
    return 'preview';
  }
  return 'production';
}

function htmlFragmentsPlugin(): Plugin {
  return {
    name: 'portfolio-html-fragments',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        return injectHtmlFragments(html, ctx.filename);
      },
    },
  };
}

function socialMetaUrlsPlugin(): Plugin {
  return {
    name: 'portfolio-social-meta-urls',
    transformIndexHtml(html, ctx) {
      const origin = resolveSocialOrigin(process.env);
      return applyAbsoluteSocialUrls(html, ctx.filename, origin);
    },
  };
}

interface SsgCache {
  renderedEs: string;
  renderedEn: string;
  virtualModuleSource: string;
  phonePanelsModuleSource: string;
}

function stripReactComments(html: string): string {
  return html.replace(/<!--\s*-->/g, '');
}

function computeI18nDiff(esHtml: string, enHtml: string) {
  const winEs = new Window();
  const winEn = new Window();
  winEs.document.body.innerHTML = `<div id="r">${esHtml}</div>`;
  winEn.document.body.innerHTML = `<div id="r">${enHtml}</div>`;

  const rootEs = winEs.document.getElementById('r')!;
  const rootEn = winEn.document.getElementById('r')!;

  const texts: [string, number, string, string][] = [];
  const attrs: [string, string, string | null, string | null][] = [];

  type DomElement = typeof rootEs;

  function walk(elEs: DomElement, elEn: DomElement, pathParts: number[]): void {
    const pathStr = pathParts.join('.');

    // Diff attributes
    const attrNames = new Set<string>();
    for (let i = 0; i < elEs.attributes.length; i += 1) {
      attrNames.add(elEs.attributes[i].name);
    }
    for (let i = 0; i < elEn.attributes.length; i += 1) {
      attrNames.add(elEn.attributes[i].name);
    }
    for (const name of attrNames) {
      const vEs = elEs.getAttribute(name);
      const vEn = elEn.getAttribute(name);
      if (vEs !== vEn) {
        attrs.push([pathStr, name, vEs, vEn]);
      }
    }

    // Diff direct text childNodes
    const nodesEs = elEs.childNodes;
    const nodesEn = elEn.childNodes;
    const maxNodes = Math.min(nodesEs.length, nodesEn.length);
    for (let i = 0; i < maxNodes; i += 1) {
      const nEs = nodesEs[i];
      const nEn = nodesEn[i];
      if (nEs.nodeType === 3 && nEn.nodeType === 3) {
        const tEs = nEs.nodeValue ?? '';
        const tEn = nEn.nodeValue ?? '';
        if (tEs !== tEn) {
          texts.push([pathStr, i, tEs, tEn]);
        }
      }
    }

    // Recurse into child elements
    const chEs = elEs.children;
    const chEn = elEn.children;
    const count = Math.min(chEs.length, chEn.length);
    for (let i = 0; i < count; i += 1) {
      walk(chEs[i], chEn[i], [...pathParts, i]);
    }
  }

  walk(rootEs, rootEn, []);
  void winEs.close();
  void winEn.close();

  return { texts, attrs };
}

function extractPhoneInner(html: string, selector: string): string {
  const win = new Window();
  win.document.body.innerHTML = stripReactComments(html);
  const el = win.document.querySelector(selector);
  const out = el ? el.innerHTML : '';
  void win.close();
  return out;
}

function extractPhoneOuter(html: string, selector: string): string {
  const win = new Window();
  win.document.body.innerHTML = stripReactComments(html);
  const el = win.document.querySelector(selector);
  const out = el ? el.outerHTML : '';
  void win.close();
  return out;
}

function ssgAndRuntimePlugin(buildMode: BuildMode): Plugin {
  let cache: SsgCache | null = null;

  async function ensureSsgCache(): Promise<SsgCache> {
    if (cache) return cache;

    const ssrServer = await createServer({
      root: ROOT_DIR,
      configFile: false,
      plugins: [react()],
      define: {
        __BUILD_MODE__: JSON.stringify(buildMode),
      },
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
      logLevel: 'error',
    });

    try {
      const mod = (await ssrServer.ssrLoadModule('/src/entry-ssg.tsx')) as {
        renderPortfolioHtml: (lang: 'es' | 'en', mode: BuildMode) => string;
        renderPhoneViewHtml: (
          tab: 'hoy' | 'agregar' | 'alimentos' | 'progreso',
          flow?: '' | 'voz' | 'codigo' | 'foto' | 'completar',
        ) => string;
      };

      const renderedEs = stripReactComments(mod.renderPortfolioHtml('es', buildMode));
      const renderedEn = stripReactComments(mod.renderPortfolioHtml('en', buildMode));

      const i18nPatch = computeI18nDiff(renderedEs, renderedEn);

      // Render all non-default Phone panels from real React components (zero manual duplication)
      const agregarMain = extractPhoneOuter(mod.renderPhoneViewHtml('agregar', ''), '.cal-view[data-view="main"]');
      const agregarVoz = extractPhoneOuter(mod.renderPhoneViewHtml('agregar', 'voz'), '.cal-view[data-view="voz"]');
      const agregarCodigo = extractPhoneOuter(mod.renderPhoneViewHtml('agregar', 'codigo'), '.cal-view[data-view="codigo"]');
      const agregarFoto = extractPhoneOuter(mod.renderPhoneViewHtml('agregar', 'foto'), '.cal-view[data-view="foto"]');
      const agregarCompletar = extractPhoneOuter(
        mod.renderPhoneViewHtml('agregar', 'completar'),
        '.cal-view[data-view="completar"]',
      );
      const phonePanels = {
        agregar: [
          agregarMain,
          agregarVoz.replace('data-view="voz">', 'data-view="voz" hidden="">'),
          agregarCodigo.replace('data-view="codigo">', 'data-view="codigo" hidden="">'),
          agregarFoto.replace('data-view="foto">', 'data-view="foto" hidden="">'),
          agregarCompletar.replace('data-view="completar">', 'data-view="completar" hidden="">'),
        ].join(''),
        alimentos: extractPhoneInner(mod.renderPhoneViewHtml('alimentos'), '#scr-alimentos'),
        progreso: extractPhoneInner(mod.renderPhoneViewHtml('progreso'), '#scr-progreso'),
      };

      const metaByLang = {
        es: {
          title: es['doc.title'],
          description: es['doc.description'],
          ogLocale: es['og.locale'],
          ogImageAlt: es['og.imageAlt'],
          ogImage: '/og-es.png',
        },
        en: {
          title: en['doc.title'],
          description: en['doc.description'],
          ogLocale: en['og.locale'],
          ogImageAlt: en['og.imageAlt'],
          ogImage: '/og-en.png',
        },
      };

      const runtimeCopy = {
        es: {
          copied: es['copy.ok'],
          copyFailed: es['copy.fail'],
          skip: es['c.skip'],
          gentle: es['c.gentle'],
        },
        en: {
          copied: en['copy.ok'],
          copyFailed: en['copy.fail'],
          skip: en['c.skip'],
          gentle: en['c.gentle'],
        },
      };

      const virtualModuleSource = [
        `export const i18nPatch = ${JSON.stringify(i18nPatch)};`,
        `export const metaByLang = ${JSON.stringify(metaByLang)};`,
        `export const runtimeCopy = ${JSON.stringify(runtimeCopy)};`,
      ].join('\n');

      const phonePanelsModuleSource = `export const phonePanels = ${JSON.stringify(phonePanels)};`;

      cache = { renderedEs, renderedEn, virtualModuleSource, phonePanelsModuleSource };
      return cache;
    } finally {
      await ssrServer.close();
    }
  }

  return {
    name: 'portfolio-ssg-runtime',
    apply: 'build',
    async buildStart() {
      await ensureSsgCache();
    },
    resolveId(id) {
      if (id === VIRTUAL_SSG_ID) return RESOLVED_VIRTUAL_SSG_ID;
      if (id === VIRTUAL_PHONE_ID) return RESOLVED_VIRTUAL_PHONE_ID;
      return null;
    },
    async load(id) {
      if (id === RESOLVED_VIRTUAL_SSG_ID) {
        const data = await ensureSsgCache();
        return data.virtualModuleSource;
      }
      if (id === RESOLVED_VIRTUAL_PHONE_ID) {
        const data = await ensureSsgCache();
        return data.phonePanelsModuleSource;
      }
      return null;
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(
          'src="/src/main.tsx"',
          'src="/src/client/portfolioRuntime.ts"',
        );
      },
    },
    async closeBundle() {
      const distDir = resolve(ROOT_DIR, 'dist');
      const assetsDir = resolve(distDir, 'assets');
      if (!existsSync(distDir)) return;

      const data = await ensureSsgCache();
      const assetFiles = existsSync(assetsDir) ? readdirSync(assetsDir) : [];

      const preloadFontLinks = CRITICAL_FONT_PREFIXES.flatMap((prefix) => {
        const match = assetFiles.find((f) => f.startsWith(prefix) && f.endsWith('.woff2'));
        return match
          ? [
              `    <link rel="preload" as="font" type="font/woff2" crossorigin fetchpriority="high" href="/assets/${match}" />`,
            ]
          : [];
      }).join('\n');

      const inlinedCssFiles = new Set<string>();
      const targets: readonly { file: string; lang: 'es' | 'en'; markup: string }[] = [
        { file: 'index.html', lang: 'es', markup: data.renderedEs },
        { file: 'en.html', lang: 'en', markup: data.renderedEn },
      ];

      for (const { file, lang, markup } of targets) {
        const htmlPath = resolve(distDir, file);
        if (!existsSync(htmlPath)) continue;
        let html = readFileSync(htmlPath, 'utf-8');

        // Inline minified stylesheet to eliminate render-blocking CSS RTT and second-pass relayout
        html = html.replace(
          /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/gi,
          (fullMatch, href: string) => {
            const cssPath = resolve(distDir, href.replace(/^\/+/, ''));
            if (!existsSync(cssPath)) return fullMatch;
            inlinedCssFiles.add(cssPath);
            const cssContent = readFileSync(cssPath, 'utf-8');
            return `<style>${cssContent}</style>`;
          },
        );

        // Deprioritize non-blocking client runtime so critical WOFF2 fonts win Slow 4G bandwidth
        html = html.replace(
          /<script\s+type="module"\s+crossorigin\s+src="(\/assets\/[^"]+\.js)"><\/script>/i,
          '<script type="module" crossorigin fetchpriority="low" src="$1"></script>',
        );

        if (preloadFontLinks) {
          html = html.replace('</head>', `${preloadFontLinks}\n  </head>`);
        }

        html = html.replace(
          '<div id="root"></div>',
          `<div id="root" data-ssr-lang="${lang}">${markup}</div>`,
        );

        writeFileSync(htmlPath, html, 'utf-8');
      }

      for (const cssPath of inlinedCssFiles) {
        if (existsSync(cssPath)) {
          unlinkSync(cssPath);
        }
      }
    },
  };
}

export default defineConfig(({ command }) => {
  const buildMode = resolveBuildMode(command);
  return {
    plugins: [
      react(),
      htmlFragmentsPlugin(),
      socialMetaUrlsPlugin(),
      ssgAndRuntimePlugin(buildMode),
    ],
    build: {
      target: 'es2022',
      modulePreload: { polyfill: false },
      rollupOptions: {
        input: {
          main: resolve(ROOT_DIR, 'index.html'),
          en: resolve(ROOT_DIR, 'en.html'),
        },
      },
    },
    define: {
      __BUILD_MODE__: JSON.stringify(buildMode),
    },
    test: {
      globals: false,
      projects: [
        {
          test: {
            name: 'node',
            environment: 'node',
            pool: 'threads',
            include: ['src/__tests__/**/*.node.test.ts', 'src/__tests__/i18n.test.ts'],
          },
        },
        {
          extends: true,
          test: {
            name: 'happy-dom',
            environment: 'happy-dom',
            pool: 'threads',
            setupFiles: ['./src/test/setup.ts'],
            include: ['src/__tests__/**/*.test.{ts,tsx}'],
            exclude: ['src/__tests__/**/*.node.test.ts', 'src/__tests__/i18n.test.ts'],
          },
        },
      ],
    },
  };
});
