# Portfolio — Matías Limina

Portfolio personal orientado a reclutadores y tech leads, construido sobre una dirección visual inspirada en **Evernight** (*Lord of the Mysteries*), el velo de **Concealment** al ingreso y una atmósfera nocturna orgánica de flores **Night Vanilla**.

## Proyecto destacado

- **App Calorías (en producción):** [app-calorias-personal.vercel.app](https://app-calorias-personal.vercel.app/) — PWA personal offline-first de seguimiento calórico y macronutrientes (código fuente en repositorio privado; recreación interactiva en la landing con los datos reales de producción).

## Arquitectura de diseño y stack

- **Design Studio bloqueado:** [`docs/design/evernight-portfolio/README.md`](./docs/design/evernight-portfolio/README.md) (convergencia de dos rondas multi-modelo hacia *Santuario del Eclipse*).
- **Frontend:** React 19, TypeScript (modo estricto), Vite 6 y fuentes autoalojadas (`@fontsource/cormorant-garamond` y `@fontsource/plus-jakarta-sans`).
- **Tests:** Vitest + React Testing Library (`jsdom`).

## Comandos (PowerShell)

```powershell
npm install
npm run dev
npm test
npm run typecheck
npm run build
```

## Parámetros útiles de vista

- `?revealed=1` — abre la página sin animación inicial de velo.
- `?intro=hold` — mantiene el velo de Concealment cerrado hasta que el usuario haga clic o presione `Esc`.
- `?lang=en` — inicia directamente en inglés.
