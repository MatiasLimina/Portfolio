import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from './en';
import { es } from './es';
import type { Lang, Messages } from './types';

const STORAGE_KEY = 'ml-lang';

function resolveInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';

  // 1. Saved manual choice always wins
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') {
      return stored;
    }
  } catch {
    // localStorage may be blocked
  }

  // 2. Query param ?lang=es|en
  const queryLang = new URLSearchParams(window.location.search).get('lang');
  if (queryLang === 'es' || queryLang === 'en') {
    return queryLang;
  }

  // 3. Browser language: English if starts with "en", otherwise Spanish
  const browserLang = window.navigator.language || window.navigator.languages?.[0] || '';
  if (browserLang.toLowerCase().startsWith('en')) {
    return 'en';
  }

  return 'es';
}

interface LanguageContextValue {
  readonly lang: Lang;
  readonly messages: Messages;
  readonly langVersion: number;
  readonly setLang: (next: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { readonly children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(resolveInitialLang);
  const [langVersion, setLangVersion] = useState(0);

  const messages: Messages = lang === 'en' ? en : es;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = messages['doc.title'];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', messages['doc.description']);
    }
  }, [lang, messages]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    setLangVersion((v) => v + 1);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage failure
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, messages, langVersion, setLang }),
    [lang, messages, langVersion, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
