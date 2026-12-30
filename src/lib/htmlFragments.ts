import { METRICS } from '../data/metrics';
import { PORTFOLIO_EMAIL, PORTFOLIO_MAILTO, URLS } from '../data/urls';

export const REVEALED_STORAGE_KEY = 'ml-revealed';
export const REVEALED_STORAGE_VALUE = '1';

export const CONCEALMENT_PRE_PAINT_PLACEHOLDER = '<!-- CONCEALMENT_PRE_PAINT -->';
export const NOSCRIPT_FALLBACK_PLACEHOLDER = '<!-- NOSCRIPT_FALLBACK -->';

export const PRE_PAINT_CONCEALMENT_SCRIPT = `(function () {
  var d = document.documentElement;
  d.classList.add('js');
  var forced = window.matchMedia && matchMedia('(forced-colors: active)').matches;
  if (forced) return;
  var revealed = /[?&]revealed=1(?:&|$)/.test(location.search);
  if (revealed) return;
  var intro = /[?&]intro=1(?:&|$)/.test(location.search);
  var seen = false;
  try {
    seen = localStorage.getItem('${REVEALED_STORAGE_KEY}') === '${REVEALED_STORAGE_VALUE}';
  } catch (e) {}
  if (!intro && seen) return;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.classList.add('is-concealing', 'is-first');
  if (reduced) d.classList.add('is-gentle');
})();`;

export function renderNoscriptHtml(lang: 'es' | 'en'): string {
  const { mergedPrs, closedIssues, skills } = METRICS.mstack;

  if (lang === 'en') {
    return `<noscript>
      <main style="max-width:720px;margin:48px auto;padding:0 24px;color:#ECECF4;font-family:system-ui,sans-serif;line-height:1.6;">
        <h1 style="margin:0 0 8px;font-size:2.2rem;">Matías Limina</h1>
        <p style="margin:0 0 8px;font-weight:600;">Full-Stack Developer</p>
        <p style="margin:0 0 16px;color:#9AA3BC;">Python/FastAPI, PostgreSQL, TypeScript/React and multi-agent workflows. Mendoza, Argentina (UTC−3), remote. Native Spanish, English B2.</p>
        <p style="margin:0 0 16px;">
          <a href="${URLS.appCaloriasLive}" style="color:#CCF2FF;">App Calorías, live</a> |
          <a href="${URLS.github}" style="color:#ECECF4;">GitHub</a> |
          <a href="${URLS.linkedIn}" style="color:#ECECF4;">LinkedIn</a> |
          <a href="${PORTFOLIO_MAILTO}" style="color:#ECECF4;">${PORTFOLIO_EMAIL}</a>
        </p>
        <h2 style="margin:24px 0 8px;font-size:1.25rem;">Projects</h2>
        <ul>
          <li><a href="${URLS.mstackRepo}" style="color:#ECECF4;">mstack</a> (${mergedPrs} merged PRs across ${closedIssues} closed issues, ${skills} skills)</li>
          <li><a href="${URLS.stickerCreatorRepo}" style="color:#ECECF4;">StickerCreator</a> (native Android app with Expo, React Native and Kotlin)</li>
          <li><a href="${URLS.turnosRepo}" style="color:#ECECF4;">Dental Appointment System</a> (FastAPI + React/TS + TDD)</li>
          <li><a href="${URLS.libreriaRepo}" style="color:#ECECF4;">Full-Stack Web Bookstore</a> (FastAPI, PostgreSQL, Nginx, Docker)</li>
          <li><a href="${URLS.tallerRepo}" style="color:#ECECF4;">Mechanic Workshop, async REST API</a> (UTN, Tech Lead)</li>
        </ul>
      </main>
    </noscript>`;
  }

  return `<noscript>
      <main style="max-width:720px;margin:48px auto;padding:0 24px;color:#ECECF4;font-family:system-ui,sans-serif;line-height:1.6;">
        <h1 style="margin:0 0 8px;font-size:2.2rem;">Matías Limina</h1>
        <p style="margin:0 0 8px;font-weight:600;">Full-Stack Developer</p>
        <p style="margin:0 0 16px;color:#9AA3BC;">Python/FastAPI, PostgreSQL, TypeScript/React y workflows multi-agente. Mendoza, Argentina (UTC−3), remoto. Español nativo, inglés B2.</p>
        <p style="margin:0 0 16px;">
          <a href="${URLS.appCaloriasLive}" style="color:#CCF2FF;">App Calorías en vivo</a> |
          <a href="${URLS.github}" style="color:#ECECF4;">GitHub</a> |
          <a href="${URLS.linkedIn}" style="color:#ECECF4;">LinkedIn</a> |
          <a href="${PORTFOLIO_MAILTO}" style="color:#ECECF4;">${PORTFOLIO_EMAIL}</a>
        </p>
        <h2 style="margin:24px 0 8px;font-size:1.25rem;">Proyectos</h2>
        <ul>
          <li><a href="${URLS.mstackRepo}" style="color:#ECECF4;">mstack</a> (${mergedPrs} PRs mergeados de ${closedIssues} issues, ${skills} skills)</li>
          <li><a href="${URLS.stickerCreatorRepo}" style="color:#ECECF4;">StickerCreator</a> (app nativa Android con Expo, React Native y Kotlin)</li>
          <li><a href="${URLS.turnosRepo}" style="color:#ECECF4;">Sistema de Turnos Odontológicos</a> (FastAPI + React/TS + TDD)</li>
          <li><a href="${URLS.libreriaRepo}" style="color:#ECECF4;">Librería Web Full-Stack</a> (FastAPI, PostgreSQL, Nginx, Docker)</li>
          <li><a href="${URLS.tallerRepo}" style="color:#ECECF4;">Taller Mecánico, API REST asíncrona</a> (UTN, Tech Lead)</li>
        </ul>
      </main>
    </noscript>`;
}

export function injectHtmlFragments(html: string, filename: string): string {
  const lang: 'es' | 'en' = /(?:^|[/\\])en\.html$/i.test(filename) ? 'en' : 'es';
  const scriptTag = `<script>\n${PRE_PAINT_CONCEALMENT_SCRIPT}\n    </script>`;
  return html
    .replace(CONCEALMENT_PRE_PAINT_PLACEHOLDER, scriptTag)
    .replace(NOSCRIPT_FALLBACK_PLACEHOLDER, renderNoscriptHtml(lang));
}
