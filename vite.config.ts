import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { injectHtmlFragments } from './src/lib/htmlFragments';
import { applyAbsoluteSocialUrls, resolveSocialOrigin } from './src/lib/socialMeta';

const ROOT_DIR = dirname(fileURLToPath(import.meta.url));

function resolveBuildMode(command: 'serve' | 'build'): 'development' | 'preview' | 'production' {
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

export default defineConfig(({ command }) => ({
  plugins: [react(), htmlFragmentsPlugin(), socialMetaUrlsPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(ROOT_DIR, 'index.html'),
        en: resolve(ROOT_DIR, 'en.html'),
      },
    },
  },
  define: {
    __BUILD_MODE__: JSON.stringify(resolveBuildMode(command)),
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
}));
