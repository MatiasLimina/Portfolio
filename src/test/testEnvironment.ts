import type { RenderResult } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';

export interface ClipboardStub {
  readonly writeText?: (text: string) => Promise<void>;
  readonly execCommand?: (commandId: string) => boolean;
  readonly secureContext?: boolean;
}

export interface BrowserEnvironmentOptions {
  readonly url?: string;
  readonly storage?: Record<string, string>;
  readonly navigatorLanguage?: string;
  readonly reducedMotion?: boolean;
  readonly forcedColors?: boolean;
  readonly clipboard?: ClipboardStub;
}

const originalMatchMedia = window.matchMedia;
const originalLanguageDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'language');
const originalLanguagesDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'languages');
const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, 'clipboard');
const originalSecureContextDescriptor = Object.getOwnPropertyDescriptor(window, 'isSecureContext');
const originalExecCommand = document.execCommand;

export function createMatchMedia(reducedMotion: boolean, forcedColors: boolean): typeof window.matchMedia {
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

export function applyClipboardStub(clipboard: ClipboardStub): void {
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

export function resetTestEnvironment(): void {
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

export function applyBrowserEnvironment(options: BrowserEnvironmentOptions): void {
  const {
    url = '/',
    storage = {},
    navigatorLanguage = 'es-AR',
    reducedMotion = false,
    forcedColors = false,
    clipboard,
  } = options;

  resetTestEnvironment();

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

  if (clipboard) {
    applyClipboardStub(clipboard);
  }
}

export function attachLazyUser<T extends RenderResult>(
  result: T,
  clipboard?: ClipboardStub,
): T & { readonly user: UserEvent } {
  let cachedUser: UserEvent | null = null;
  Object.defineProperty(result, 'user', {
    enumerable: true,
    configurable: true,
    get(): UserEvent {
      if (cachedUser === null) {
        cachedUser = userEvent.setup();
        if (clipboard) {
          applyClipboardStub(clipboard);
        }
      }
      return cachedUser;
    },
  });
  return result as T & { readonly user: UserEvent };
}
