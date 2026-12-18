import { StrictMode, type ReactElement, type ReactNode } from 'react';
import { act, render, type RenderOptions, type RenderResult } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import { LanguageProvider, useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/types';
import {
  applyBrowserEnvironment,
  attachLazyUser,
  resetTestEnvironment,
  type ClipboardStub,
} from './testEnvironment';

export type { ClipboardStub };

export interface RenderSectionOptions {
  readonly lang?: Lang;
  readonly url?: string;
  readonly storage?: Record<string, string>;
  readonly reducedMotion?: boolean;
  readonly forcedColors?: boolean;
  readonly clipboard?: ClipboardStub;
  readonly strictMode?: boolean;
}

export interface RenderSectionResult extends RenderResult {
  readonly user: UserEvent;
  readonly setLang: (next: Lang) => void;
}

export function resetSectionEnvironment(): void {
  resetTestEnvironment();
}

function LanguageBridge({
  onBind,
  children,
}: {
  readonly onBind: (setLang: (next: Lang) => void) => void;
  readonly children: ReactNode;
}) {
  const { setLang } = useLanguage();
  onBind(setLang);
  return <>{children}</>;
}

export function renderSection(
  ui: ReactElement,
  options: RenderSectionOptions = {},
): RenderSectionResult {
  const {
    lang = 'es',
    url = '/',
    storage = {},
    reducedMotion = false,
    forcedColors = false,
    clipboard,
    strictMode = false,
  } = options;

  applyBrowserEnvironment({
    url,
    storage,
    navigatorLanguage: lang === 'en' ? 'en-US' : 'es-AR',
    reducedMotion,
    forcedColors,
    clipboard,
  });

  let boundSetLang: ((next: Lang) => void) | null = null;
  const handleBind = (nextSetLang: (next: Lang) => void) => {
    boundSetLang = nextSetLang;
  };

  function Wrapper({ children }: { readonly children: ReactNode }) {
    const content = (
      <LanguageProvider>
        <LanguageBridge onBind={handleBind}>{children}</LanguageBridge>
      </LanguageProvider>
    );
    return strictMode ? <StrictMode>{content}</StrictMode> : content;
  }

  const renderOptions: Omit<RenderOptions, 'queries'> = { wrapper: Wrapper };
  const result = attachLazyUser(render(ui, renderOptions), clipboard);

  return Object.assign(result, {
    setLang(next: Lang): void {
      if (!boundSetLang) {
        throw new Error('LanguageProvider is not mounted');
      }
      act(() => {
        boundSetLang?.(next);
      });
    },
  });
}
