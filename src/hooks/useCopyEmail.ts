import { useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO_EMAIL } from '../data/urls';
import { useLanguage } from '../i18n/LanguageContext';
import { copyText } from '../lib/clipboard';

export type CopySource = 'hero' | 'contact';

export interface CopyEmailResult {
  readonly announcement: string;
  readonly feedbackSource: CopySource | null;
  readonly feedbackMessage: string;
  readonly copy: (source: CopySource) => Promise<void>;
}

const SUCCESS_TIMEOUT_MS = 3200;
const FAILURE_TIMEOUT_MS = 6000;

export function useCopyEmail(): CopyEmailResult {
  const { messages, langVersion } = useLanguage();
  const [announcement, setAnnouncement] = useState('');
  const [feedback, setFeedback] = useState<{ readonly source: CopySource; readonly message: string } | null>(null);
  const timerRef = useRef<number | null>(null);
  const requestIdRef = useRef(0);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    requestIdRef.current += 1;
    clearTimer();
    setAnnouncement('');
    setFeedback(null);
  }, [langVersion, clearTimer]);

  useEffect(() => clearTimer, [clearTimer]);

  const copy = useCallback(
    async (source: CopySource) => {
      const requestId = ++requestIdRef.current;
      clearTimer();
      setAnnouncement('');

      const ok = await copyText(PORTFOLIO_EMAIL);
      if (requestIdRef.current !== requestId) {
        return;
      }

      const nextMessage = messages[ok ? 'copy.ok' : 'copy.fail'];
      setAnnouncement(nextMessage);
      setFeedback({ source, message: nextMessage });

      timerRef.current = window.setTimeout(() => {
        setAnnouncement('');
        setFeedback(null);
        timerRef.current = null;
      }, ok ? SUCCESS_TIMEOUT_MS : FAILURE_TIMEOUT_MS);
    },
    [messages, clearTimer],
  );

  return {
    announcement,
    feedbackSource: feedback?.source ?? null,
    feedbackMessage: feedback?.message ?? '',
    copy,
  };
}
