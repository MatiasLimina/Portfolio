import { describe, expect, it } from 'vitest';
import { en } from '../i18n/en';
import { es } from '../i18n/es';

const FORBIDDEN_PATTERNS = ['→', '·', '—'] as const;

describe('i18n dictionaries', () => {
  it('has identical key sets between es and en', () => {
    expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
  });

  it('keeps non-empty copy across all keys and 7-day arrays in both languages', () => {
    const allowedBlankByLocale: Record<'es' | 'en', Set<string>> = {
      es: new Set(['plate.tUiSuf']),
      en: new Set(['plate.tUiPre']),
    };

    for (const [locale, dict] of [
      ['es', es],
      ['en', en],
    ] as const) {
      expect(dict['week.daysShort']).toHaveLength(7);
      expect(dict['week.daysLong']).toHaveLength(7);
      expect(`${dict['plate.tUiPre']}${dict['plate.tUiNobr']}${dict['plate.tUiSuf']}`.trim()).not.toBe('');

      for (const [key, val] of Object.entries(dict)) {
        if (allowedBlankByLocale[locale].has(key)) continue;
        if (typeof val === 'string') {
          expect(val.trim(), `${locale}.${key} must not be empty`).not.toBe('');
        }
      }
    }
  });

  it('contains zero oficio.md forbidden typographical clichés in UI copy', () => {
    for (const dict of [es, en]) {
      for (const val of Object.values(dict)) {
        const items = typeof val === 'string' ? [val] : val;
        for (const text of items) {
          for (const token of FORBIDDEN_PATTERNS) {
            expect(text, `Found forbidden "${token}" in "${text}"`).not.toContain(token);
          }
        }
      }
    }
  });
});
