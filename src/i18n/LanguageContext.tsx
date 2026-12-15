import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from './en';
import { es } from './es';
import type { Lang, Messages } from './types';

const STORAGE_KEY = 'ml-lang';

function resolveInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  const match = /[?&]lang=(es|en)(?:&|$)/.exec(window.location.search);
  if (match && (match[1] === 'es' || match[1] === 'en')) {
    return match[1];
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch {
    // localStorage may be blocked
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
