import { StrictMode } from 'react';
import { render, type RenderResult } from '@testing-library/react';
import type { UserEvent } from '@testing-library/user-event';
import { App, type BuildMode } from '../App';
import { REVEALED_STORAGE_KEY, REVEALED_STORAGE_VALUE } from '../lib/concealmentPolicy';
import {
  applyBrowserEnvironment,
  attachLazyUser,
  resetTestEnvironment,
  type ClipboardStub,
} from './testEnvironment';

export type { ClipboardStub };

export interface RenderPortfolioOptions {
  readonly url?: string;
  readonly storage?: Record<string, string>;
  readonly firstVisit?: boolean;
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

export function resetPortfolioEnvironment(): void {
  resetTestEnvironment();
}

export function renderPortfolio(options: RenderPortfolioOptions = {}): RenderPortfolioResult {
  const {
    url = '/',
    storage = {},
    firstVisit = false,
    navigatorLanguage = 'es-AR',
    reducedMotion = false,
    forcedColors = false,
    clipboard,
    buildMode = 'development',
    strictMode = false,
  } = options;

  const effectiveStorage: Record<string, string> = firstVisit
    ? { ...storage }
    : { [REVEALED_STORAGE_KEY]: REVEALED_STORAGE_VALUE, ...storage };

  applyBrowserEnvironment({
    url,
    storage: effectiveStorage,
    navigatorLanguage,
    reducedMotion,
    forcedColors,
    clipboard,
  });

  const ui = strictMode ? (
    <StrictMode>
      <App buildMode={buildMode} />
    </StrictMode>
  ) : (
    <App buildMode={buildMode} />
  );

  return attachLazyUser(render(ui), clipboard);
}
