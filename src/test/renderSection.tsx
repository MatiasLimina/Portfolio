import { StrictMode, type ReactElement, type ReactNode } from 'react';
import { render, type RenderOptions, type RenderResult } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import { LanguageProvider } from '../i18n/LanguageContext';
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
}

export function resetSectionEnvironment(): void {
  resetTestEnvironment();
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

  function Wrapper({ children }: { readonly children: ReactNode }) {
    const content = <LanguageProvider>{children}</LanguageProvider>;
    return strictMode ? <StrictMode>{content}</StrictMode> : content;
  }

  const renderOptions: Omit<RenderOptions, 'queries'> = { wrapper: Wrapper };
  return attachLazyUser(render(ui, renderOptions), clipboard);
}
