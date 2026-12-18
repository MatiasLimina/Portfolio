# Estrategia de testing en tres velocidades y CI con smoke E2E propio

La suite inicial de Vitest tardaba ~46 s en local por combinar `jsdom` global (`pool: 'forks'`), 70 montajes completos de `<App />` con ~88.000 nodos SVG y pruebas de lógica/archivos sin DOM corriendo dentro de `jsdom`. Separamos la verificación en tres velocidades: pruebas puras en entorno `node` y pruebas de sección aisladas en `happy-dom` (reservando el montaje completo de `<App />` con `ml-revealed=1` por defecto para integración real de página completa y un único chequeo autoritativo de ADR-0002), verificación E2E selectiva con `verify-portfolio` (Node 24 + CDP directo sobre Edge/Chrome headless, sin Playwright), y CI en GitHub Actions con dos jobs (`typecheck + test + build` y smoke E2E sobre `dist/` subiendo evidencia solo ante fallo). El workflow de CI corre en todos los PRs y pushes a `main` sin `paths-ignore` para no trabar checks requeridos por branch protection en cambios de documentación, con `concurrency` cancelando corridas viejas solo en PRs; no se instalan hooks pre-commit bloqueantes y `npm run build` conserva `i18n.test.ts` en entorno `node` (< 0,5 s) para blindar también los deploys de Vercel.

## Considered Options

- **Mantener `jsdom` global y 70 montajes completos de `<App />`:** simple, pero penaliza cada iteración en local y hace caro sumar cobertura nueva.
- **Instalar Playwright para E2E en CI:** añade descarga de binarios y mantenimiento paralelo cuando el repo ya cuenta con `.cursor/skills/verify-portfolio/scripts/control-portfolio.mjs` sobre Chromium/Edge del sistema.
- **Usar `paths-ignore` en GitHub Actions para docs:** rompe PRs de solo documentación cuando `main` exige los status checks del CI en branch protection.
- **Hooks `pre-commit` corriendo la suite completa:** frena commits chicos sin aportar más que `vitest run --changed` + CI obligatorio en PR.
