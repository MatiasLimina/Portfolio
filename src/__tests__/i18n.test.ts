import { describe, expect, it } from 'vitest';
import { en } from '../i18n/en';
import { es } from '../i18n/es';

const FORBIDDEN_CHARS = ['—', '·', '→'] as const;

function extractTexts(value: unknown): readonly string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.map(String);
  return [];
}

describe('i18n dictionaries (Seam 2)', () => {
  it('has identical key sets between es and en', () => {
    expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
  });

  it('keeps non-empty values for every key in both languages', () => {
    for (const [locale, dict] of [
      ['es', es],
      ['en', en],
    ] as const) {
      const entries = Object.entries(dict) as [string, unknown][];
      expect(entries.length).toBeGreaterThan(0);

      for (const [key, value] of entries) {
        const texts = extractTexts(value);
        expect(texts.length, `${locale}.${key} must not be empty`).toBeGreaterThan(0);
        for (const text of texts) {
          expect(text.trim(), `${locale}.${key} must not be blank`).not.toBe('');
        }
      }
    }
  });

  it('contains no forbidden typographical characters (—, ·, →)', () => {
    for (const [locale, dict] of [
      ['es', es],
      ['en', en],
    ] as const) {
      for (const [key, value] of Object.entries(dict) as [string, unknown][]) {
        for (const text of extractTexts(value)) {
          for (const forbidden of FORBIDDEN_CHARS) {
            expect(text, `${locale}.${key} must not contain "${forbidden}"`).not.toContain(forbidden);
          }
        }
      }
    }
  });
});
