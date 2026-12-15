import { useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO_EMAIL } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { copyText } from '../lib/clipboard';

export function useCopyEmail() {
  const { messages, langVersion } = useLanguage();
  const [status, setStatus] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setStatus('');
  }, [langVersion]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(async () => {
    const ok = await copyText(PORTFOLIO_EMAIL);
    setStatus(messages[ok ? 'copy.ok' : 'copy.fail']);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('');
    }, 3200);
  }, [messages]);

  return { status, copy };
}
