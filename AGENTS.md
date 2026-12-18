# AGENTS.md

## Agent skills

### Issue tracker

Issues y specs viven en GitHub Issues de MatiasLimina/Portfolio (CLI `gh`). See `docs/agents/issue-tracker.md`.

### Triage labels

Los cinco roles canónicos con su nombre por defecto (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` y `docs/adr/` en la raíz. See `docs/agents/domain.md`.

## Cadencia de verificación y CI

El Portfolio final verifica cambios en tres velocidades (ver `docs/adr/0003-estrategia-testing-y-ci.md`). No se instalan hooks bloqueantes en `git commit`; la red de seguridad completa corre en GitHub Actions.

| Momento | Comando / herramienta | Qué verifica y cuándo usarlo |
|---|---|---|
| Edición / TDD | `npm run test:changed` (o `npm run test:watch`) y `npx vitest run --project node` | Loop rápido mientras editás: solo tests afectados en git, o lógica pura y contratos estáticos sin DOM (`node`). |
| Pre-PR local | `npm run check` | `npm run typecheck` + `npm test` (`node` y `happy-dom`) + `npm run build` (incluye paridad ES/EN de `i18n.test.ts` en `node`). Correr antes de abrir o actualizar un PR. |
| Verificación UI / runtime selectiva | `npm run test:e2e` y `.cursor/skills/verify-portfolio/SKILL.md` | Smoke E2E real sobre `dist/` en navegador headless vía CDP (o flujos puntuales con evidencia `.aria.txt`, `.png` y `.meta.json`). Correr cuando se toca UI, i18n, `Concealment`, `Teléfono`, contacto/`CV público` o invariantes de ADR 0001 y ADR 0002. |
| CI automático (GitHub Actions) | `.github/workflows/ci.yml` | Dos jobs en cada PR y `push` a `main` sin `paths-ignore` (`concurrency` cancela solo corridas viejas de PRs): `Verify (typecheck, test & build)` y `Smoke E2E (Chromium)` (reutiliza `dist/` y sube evidencia por 7 días solo si falla). |
