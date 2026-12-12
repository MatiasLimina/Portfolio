import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang, PortfolioContent } from '../data/content';

function fallbackLegacyCopy(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = typeof document.execCommand === 'function' && document.execCommand('copy');
    textarea.remove();
    return Boolean(copied);
  } catch {
    return false;
  }
}

export function useEmailCopy(email: string, ui: PortfolioContent['ui'], lang: Lang) {
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [flashState, setFlashState] = useState<{ target: string; message: string } | null>(null);
  const liveClearTimerRef = useRef<number | undefined>(undefined);
  const liveDelayTimerRef = useRef<number | undefined>(undefined);
  const flashTimerRef = useRef<number | undefined>(undefined);

  const clearTimers = useCallback(() => {
    window.clearTimeout(liveClearTimerRef.current);
    window.clearTimeout(liveDelayTimerRef.current);
    window.clearTimeout(flashTimerRef.current);
  }, []);

  useEffect(() => {
    setLiveAnnouncement('');
    setFlashState(null);
    window.clearTimeout(liveClearTimerRef.current);
    window.clearTimeout(liveDelayTimerRef.current);
  }, [lang]);

  useEffect(() => clearTimers, [clearTimers]);

  const copyEmail = useCallback(
    async (target: string) => {
      let ok = false;
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText && window.isSecureContext) {
        let timeoutId: number | undefined;
        try {
          await Promise.race([
            navigator.clipboard.writeText(email),
            new Promise<never>((_, reject) => {
              timeoutId = window.setTimeout(() => reject(new Error('Clipboard timeout')), 1500);
            }),
          ]);
          ok = true;
        } catch {
          ok = false;
        } finally {
          window.clearTimeout(timeoutId);
        }
      }

      if (!ok) {
        ok = fallbackLegacyCopy(email);
      }

      const fullMsg = ok ? ui.copied : ui.copyFail;
      const shortMsg = ok ? ui.copiedShort : ui.copyFailShort;

      window.clearTimeout(liveClearTimerRef.current);
      window.clearTimeout(liveDelayTimerRef.current);
      setLiveAnnouncement('');
      liveDelayTimerRef.current = window.setTimeout(() => {
        setLiveAnnouncement(fullMsg);
      }, 40);
      liveClearTimerRef.current = window.setTimeout(() => {
        setLiveAnnouncement('');
      }, 4200);

      window.clearTimeout(flashTimerRef.current);
      setFlashState({ target, message: shortMsg });
      flashTimerRef.current = window.setTimeout(() => {
        setFlashState(null);
      }, 2600);
    },
    [email, ui],
  );

  return {
    copyEmail,
    liveAnnouncement,
    flashState,
  };
}
