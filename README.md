# Matías Limina — Portfolio (`draft_v2`)

Portfolio profesional orientado a recruiters de **Matías Nicolás Limina Núñez**, desarrollador **Full-Stack & AI-Native Junior** (Mendoza, Argentina · remoto · español nativo / inglés B2).

Construido a partir de la especificación visual congelada en [`docs/design/evernight-portfolio-v2/`](./docs/design/evernight-portfolio-v2/README.md) (*Monografía del Eclipse*, aprobada tras 3 rondas de Design Studio y sign-off formal).

## Características principales

- **Revelación *Concealment***: apertura radial sincronizada (`1.6 s`) con sello original del Eclipse Carmesí, atajo visible **Saltar / Skip (`Esc`)**, control de **Repetir revelación**, captura de foco + `inert` sobre el contenido subyacente, bypassing directo vía `?revealed=1` o `#revealed` y soporte de `prefers-reduced-motion` y `forced-colors`.
- **Pradera *Night Vanilla* original (HTML5 Canvas)**: flores nocturnas bioluminiscentes con sprites pre-renderizados y esporas que pausan automáticamente fuera del viewport (`IntersectionObserver`), con la pestaña oculta (`visibilitychange`) o con movimiento reducido.
- **Lámina interactiva de *App Calorías*** ([app en vivo](https://app-calorias-personal.vercel.app/)): consola de 3 pestañas ARIA (*Interfaz local-first*, *Arquitectura y 8 ADRs*, *48 tests y E2E*), vista previa desplegable del puente BYO-chat (`Completar el día`), curva SVG de peso de 7 días con puntos clicables y teclado (`ArrowLeft` / `ArrowRight` / `Home` / `End`), y diagrama local-first.
- **Jerarquía de proyectos en 3 niveles**: `mstack` (órbita lunar de 5 fases + escala de riesgo `LOW` a `CRITICAL`), `Taller Mecánico` (3 invariantes de base de datos), proyectos menores (`Sistema de Turnos Odontológicos`, `Librería Web Full-Stack`) y registro de archivo (`BaseDeDatos2`, `Integrador_Prog2`).
- **Idioma dual en vivo (`ES / EN`)**: diccionario tipado en TypeScript con traducción sincronizada de textos, atributos ARIA, títulos/descripciones SVG y metadatos del documento.

## Stack

- **React 19** + **TypeScript** (`strict: true`)
- **Vite 6** + tipografías auto-hospedadas (`@fontsource/cormorant-garamond`, `@fontsource/dm-sans`)
- **Vitest** + **Testing Library** + **jsdom**
- CSS modular sin frameworks externos (incluye `@property --hole` y grilla editorial de 12 columnas)

## Comandos locales (PowerShell)

```powershell
npm install
npm run dev
```

Verificación y build de producción:

```powershell
npm run typecheck
npm test
npm run build
npm run preview
```

Para abrir la página saltando la revelación inicial: `?revealed=1` o `#revealed`. Para iniciarla en inglés: `?lang=en`.
