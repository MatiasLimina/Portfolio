import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from './en';
import { es } from './es';
import type { Lang, Messages } from './types';

const STORAGE_KEY = 'ml-lang';

export function resolveInitialLang(initialLang?: Lang): Lang {
  if (typeof window === 'undefined') return initialLang ?? 'es';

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

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

function setSocialImageContent(selector: string, imagePath: string): void {
  const el = document.querySelector(selector);
  if (!el) return;
  const existing = el.getAttribute('content') ?? '';
  if (/^https?:\/\//i.test(existing)) {
    try {
      el.setAttribute('content', new URL(imagePath, existing).toString());
      return;
    } catch {
      // fall through to relative path
    }
  }
  el.setAttribute('content', imagePath);
}

export function LanguageProvider({
  children,
  initialLang,
}: {
  readonly children: ReactNode;
  readonly initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(() => resolveInitialLang(initialLang));
  const [langVersion, setLangVersion] = useState(0);

  const messages: Messages = lang === 'en' ? en : es;

  useEffect(() => {
    const ogImagePath = lang === 'en' ? '/og-en.png' : '/og-es.png';
    document.documentElement.lang = lang;
    document.title = messages['doc.title'];
    setMetaContent('meta[name="description"]', messages['doc.description']);
    setMetaContent('meta[property="og:locale"]', messages['og.locale']);
    setMetaContent('meta[property="og:title"]', messages['doc.title']);
    setMetaContent('meta[property="og:description"]', messages['doc.description']);
    setMetaContent('meta[property="og:image:alt"]', messages['og.imageAlt']);
    setSocialImageContent('meta[property="og:image"]', ogImagePath);
    setMetaContent('meta[name="twitter:title"]', messages['doc.title']);
    setMetaContent('meta[name="twitter:description"]', messages['doc.description']);
    setSocialImageContent('meta[name="twitter:image"]', ogImagePath);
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
