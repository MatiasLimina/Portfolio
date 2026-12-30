import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { METRICS } from '../data/metrics';

function decodeUtf16Hex(hex: string): string {
  let result = '';
  for (let i = 0; i < hex.length; i += 4) {
    result += String.fromCharCode(parseInt(hex.slice(i, i + 4), 16));
  }
  return result;
}

describe('Public CV PDF audit (ADR-0002)', () => {
  it('serves a valid public CV PDF with public profile details and zero phone numbers (ADR-0002)', () => {
    const cvPath = resolve(process.cwd(), 'public', 'Matias-Limina-CV.pdf');
    expect(existsSync(cvPath)).toBe(true);

    const rawBytes = readFileSync(cvPath);
    const pdfText = rawBytes.toString('latin1');

    expect(pdfText.startsWith('%PDF-')).toBe(true);
    expect(pdfText.trimEnd().endsWith('%%EOF')).toBe(true);

    // Inflate FlateDecode streams and decode Type0 ToUnicode CMaps (plus plain Tj fallback)
    const objs = new Map<number, { body: string; dec: string }>();
    for (const m of pdfText.matchAll(/(\d+)\s+0\s+obj\b([\s\S]*?)endobj/g)) {
      const id = Number(m[1]);
      const body = m[2];
      let dec = '';
      const streamRel = m[0].indexOf('stream');
      if (streamRel !== -1 && m.index !== undefined) {
        let start = m.index + streamRel + 6;
        if (rawBytes[start] === 0x0d && rawBytes[start + 1] === 0x0a) start += 2;
        else if (rawBytes[start] === 0x0a) start += 1;
        const end = rawBytes.indexOf('endstream', start);
        if (end !== -1) {
          try {
            dec = inflateSync(rawBytes.subarray(start, end)).toString('latin1');
          } catch {
            dec = rawBytes.subarray(start, end).toString('latin1');
          }
        }
      }
      objs.set(id, { body, dec });
    }

    const fontMaps = new Map<string, Map<string, string>>();
    for (const [, o] of objs) {
      for (const fm of o.body.matchAll(/\/(F\d+)\s+(\d+)\s+0\s+R/g)) {
        const fObj = objs.get(Number(fm[2]));
        const tu = fObj?.body.match(/\/ToUnicode\s+(\d+)\s+0\s+R/);
        if (!tu) continue;
        const cmap = objs.get(Number(tu[1]))?.dec ?? '';
        const map = new Map<string, string>();
        for (const section of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
          for (const c of section[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) {
            map.set(c[1].toUpperCase(), decodeUtf16Hex(c[2]));
          }
        }
        for (const section of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
          for (const r of section[1].matchAll(
            /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g,
          )) {
            const lo = parseInt(r[1], 16);
            const hi = parseInt(r[2], 16);
            let dst = parseInt(r[3], 16);
            for (let code = lo; code <= hi; code += 1, dst += 1) {
              map.set(
                code.toString(16).toUpperCase().padStart(r[1].length, '0'),
                String.fromCharCode(dst),
              );
            }
          }
        }
        fontMaps.set(fm[1], map);
      }
    }

    let contentText = '';
    for (const [, o] of objs) {
      if (!o.dec.includes('BT') || !o.dec.includes('TJ')) continue;
      let curFont = '';
      for (const tok of o.dec.matchAll(/\/(F\d+)\s+[\d.]+\s+Tf|\[([^\]]*)\]\s*TJ/g)) {
        if (tok[1]) {
          curFont = tok[1];
          continue;
        }
        const map = fontMaps.get(curFont);
        if (!map) continue;
        for (const part of tok[2].matchAll(/<([0-9A-Fa-f]+)>|(-?\d+)/g)) {
          if (part[2] && Number(part[2]) < -120) {
            contentText += ' ';
          } else if (part[1]) {
            for (let i = 0; i < part[1].length; i += 4) {
              contentText += map.get(part[1].slice(i, i + 4).toUpperCase()) ?? '';
            }
          }
        }
        contentText += '\n';
      }
    }
    if (!contentText.trim()) {
      contentText = Array.from(pdfText.matchAll(/\(((?:\\.|[^\\()])*)\)\s*Tj/g), (m) =>
        m[1].replace(/\\\(/g, '(').replace(/\\\)/g, ')').replace(/\\\\/g, '\\'),
      ).join('\n');
    }

    const normalizedText = contentText.replace(/\s+/g, ' ');
    expect(normalizedText).toContain('Matias Limina');
    expect(normalizedText).toContain('Full-Stack Developer');
    expect(normalizedText).toContain('matiaslimina@gmail.com');
    expect(normalizedText).toContain('Mendoza, Argentina');
    expect(normalizedText).toContain('mstack');
    expect(normalizedText).toContain('Personal Calorie Tracker PWA');
    expect(normalizedText).toContain('Open to freelance projects');
    // The CV and the site must quote the same App Calorías figures
    expect(normalizedText).toContain(
      `${METRICS.appCalorias.adrs} ADRs, ${METRICS.appCalorias.testFiles} test files`,
    );
    expect(normalizedText).toContain('UTN');
    expect(normalizedText).toContain('The Odin Project');

    const uris = Array.from(pdfText.matchAll(/\/URI\s*\(([^)]+)\)/g), (m) => m[1]);
    expect(uris).toContain('mailto:matiaslimina@gmail.com');
    expect(uris).toContain('https://github.com/MatiasLimina');
    expect(uris.some((u) => u.includes('linkedin.com/in/matias-nicolas-limina'))).toBe(true);

    // ADR-0002: zero phone numbers, zero tel: links, and zero private repo references
    const textWithoutLinkedInId = normalizedText.replace(/363699216/g, '');
    expect(textWithoutLinkedInId).not.toMatch(/\+54/);
    expect(textWithoutLinkedInId).not.toMatch(/\b0?261\b/);
    expect(textWithoutLinkedInId).not.toMatch(/\d{8,}/);
    expect(textWithoutLinkedInId).not.toMatch(
      /(?:\+?\d{1,3}[\s.-])?(?:\(?\d{2,4}\)?[\s.-]){2,}\d{3,4}/,
    );
    expect(uris.some((u) => /^tel:/i.test(u))).toBe(false);
    expect(pdfText).not.toContain('AppCaloriasPersonal');
    expect(normalizedText).not.toContain('AppCaloriasPersonal');
  });
});
