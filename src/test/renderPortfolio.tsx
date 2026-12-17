import { StrictMode } from 'react';
import { render, type RenderResult } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { App, type BuildMode } from '../App';

export interface ClipboardStub {
  readonly writeText?: (text: string) => Promise<void>;
  readonly execCommand?: (commandId: string) => boolean;
  readonly secureContext?: boolean;
}

export interface RenderPortfolioOptions {
  readonly url?: string;
  readonly storage?: Record<string, string>;
  readonly navigatorLanguage?: string;
  readonly reducedMotion?: boolean;
  readonly forcedColors?: boolean;
  readonly clipboard?: ClipboardStub;
  readonly buildMode?: BuildMode;
  readonly strictMode?: boolean;
}

export interface RenderPortfolioResult extends RenderResult {
  readonly user: UserEvent;
}

const originalMatchMedia = window.matchMedia;
const originalLanguageDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'language');
const originalLanguagesDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'languages');
const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'clipboard');
const originalSecureContextDescriptor = Object.getOwnPropertyDescriptor(window, 'isSecureContext');
const originalExecCommand = document.execCommand;

function createMatchMedia(reducedMotion: boolean, forcedColors: boolean): typeof window.matchMedia {
  return (query: string) => {
    let matches = false;
    if (query.includes('prefers-reduced-motion: reduce')) {
      matches = reducedMotion;
    } else if (query.includes('forced-colors: active')) {
      matches = forcedColors;
    }
    return {
      matches,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    };
  };
}

function ensureMetaDescription(): HTMLMetaElement {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = '';
  return meta;
}

export function resetPortfolioEnvironment(): void {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
  document.documentElement.className = 'js';
  document.documentElement.lang = 'es';
  document.title = '';
  ensureMetaDescription();

  for (const script of document.head.querySelectorAll('script[data-sdkn^="@vercel/analytics"]')) {
    script.remove();
  }
  const win = window as unknown as { va?: unknown; vaq?: unknown; vam?: unknown };
  delete win.va;
  delete win.vaq;
  delete win.vam;

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: originalMatchMedia ?? createMatchMedia(false, false),
  });

  if (originalLanguageDescriptor) {
    Object.defineProperty(window.navigator, 'language', originalLanguageDescriptor);
  } else {
    delete (window.navigator as { language?: string }).language;
  }

  if (originalLanguagesDescriptor) {
    Object.defineProperty(window.navigator, 'languages', originalLanguagesDescriptor);
  } else {
    delete (window.navigator as { languages?: readonly string[] }).languages;
  }

  if (originalClipboardDescriptor) {
    Object.defineProperty(window.navigator, 'clipboard', originalClipboardDescriptor);
  } else {
    delete (window.navigator as { clipboard?: Clipboard }).clipboard;
  }

  if (originalSecureContextDescriptor) {
    Object.defineProperty(window, 'isSecureContext', originalSecureContextDescriptor);
  } else {
    delete (window as { isSecureContext?: boolean }).isSecureContext;
  }

  document.execCommand = originalExecCommand;
}

export function renderPortfolio(options: RenderPortfolioOptions = {}): RenderPortfolioResult {
  const {
    url = '/',
    storage = {},
    navigatorLanguage = 'es-AR',
    reducedMotion = false,
    forcedColors = false,
    clipboard,
    buildMode = 'development',
    strictMode = false,
  } = options;

  resetPortfolioEnvironment();

  window.history.replaceState(null, '', url);
  for (const [key, value] of Object.entries(storage)) {
    window.localStorage.setItem(key, value);
  }

  Object.defineProperty(window.navigator, 'language', {
    configurable: true,
    value: navigatorLanguage,
  });
  Object.defineProperty(window.navigator, 'languages', {
    configurable: true,
    value: [navigatorLanguage],
  });

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: createMatchMedia(reducedMotion, forcedColors),
  });

  const user = userEvent.setup();

  if (clipboard) {
    Object.defineProperty(window, 'isSecureContext', {
      configurable: true,
      value: clipboard.secureContext ?? true,
    });
    Object.defineProperty(window.navigator, 'clipboard', {
      configurable: true,
      value: clipboard.writeText ? { writeText: clipboard.writeText } : undefined,
    });
    if (clipboard.execCommand) {
      document.execCommand = clipboard.execCommand;
    }
  }

  const ui = strictMode ? (
    <StrictMode>
      <App buildMode={buildMode} />
    </StrictMode>
  ) : (
    <App buildMode={buildMode} />
  );

  const result = render(ui);
  return {
    ...result,
    user,
  };
}
