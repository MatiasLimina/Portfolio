import { describe, expect, it } from 'vitest';
import { PORTFOLIO_EMAIL, PORTFOLIO_MAILTO, URLS } from '../data/portfolio';
import { en } from '../i18n/en';
import { es } from '../i18n/es';

const FORBIDDEN_PATTERNS = ['→', '·', '—'] as const;

describe('i18n dictionaries and portfolio data', () => {
  it('has identical key sets between es and en', () => {
    expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
  });

  it('keeps non-empty copy across all keys and 7-day arrays', () => {
    expect(es['week.daysShort']).toHaveLength(7);
    expect(es['week.daysLong']).toHaveLength(7);
    expect(en['week.daysShort']).toHaveLength(7);
    expect(en['week.daysLong']).toHaveLength(7);

    expect(`${es['plate.tUiPre']}${es['plate.tUiNobr']}${es['plate.tUiSuf']}`.trim()).not.toBe('');
    expect(`${en['plate.tUiPre']}${en['plate.tUiNobr']}${en['plate.tUiSuf']}`.trim()).not.toBe('');

    const allowedBlank = new Set(['plate.tUiPre', 'plate.tUiSuf']);
    for (const [key, val] of Object.entries(es)) {
      if (allowedBlank.has(key)) continue;
      if (typeof val === 'string') {
        expect(val.trim(), `es.${key} must not be empty`).not.toBe('');
      }
    }
    for (const [key, val] of Object.entries(en)) {
      if (allowedBlank.has(key)) continue;
      if (typeof val === 'string') {
        expect(val.trim(), `en.${key} must not be empty`).not.toBe('');
      }
    }
  });

  it('contains zero oficio.md forbidden typographical clichés in UI copy', () => {
    const allStrings: string[] = [];
    for (const dict of [es, en]) {
      for (const val of Object.values(dict)) {
        if (typeof val === 'string') allStrings.push(val);
        else allStrings.push(...val);
      }
    }

    for (const text of allStrings) {
      for (const token of FORBIDDEN_PATTERNS) {
        expect(text, `Found forbidden "${token}" in "${text}"`).not.toContain(token);
      }
    }
  });

  it('preserves verified external URLs and contact address', () => {
    expect(PORTFOLIO_EMAIL).toBe('matiaslimina@gmail.com');
    expect(PORTFOLIO_MAILTO).toBe('mailto:matiaslimina@gmail.com');
    expect(URLS.appCaloriasLive).toBe('https://app-calorias-personal.vercel.app/');
    expect(URLS.appCaloriasRepo).toBe('https://github.com/MatiasLimina/AppCaloriasPersonal');
    expect(URLS.mstackRepo).toBe('https://github.com/MatiasLimina/mstack');
    expect(URLS.tallerRepo).toBe('https://github.com/MatiasLimina/TP-Taller-mecanico');
    expect(URLS.turnosRepo).toBe('https://github.com/MatiasLimina/TPI-SDD-y-activeStack');
    expect(URLS.libreriaRepo).toBe('https://github.com/MatiasLimina/Integrador_Prog3');
    expect(URLS.baseDatos2Repo).toBe('https://github.com/MatiasLimina/BaseDeDatos2');
    expect(URLS.prog2Repo).toBe('https://github.com/MatiasLimina/Integrador_Prog2');
  });
});
