# Evernight Portfolio v2 — Design Studio Lock (`A3: Monografía del Eclipse`)

Diseño congelado en la rama `draft_v2` tras **3 rondas paralelas de Design Studio** con evaluación visual real por CDP (`1280×800` y `390×844` a `1x DPI`) y sign-off final de **Gemini 4 Neon** (`signoff.md`: **LOCKED**, 9/9 PASS).

## 1. Convergencia de 3 rondas

1. **Ronda 1 (Divergencia)**:
   - **Opción A (Claude Opus 5.5 — *Nocturnal Atelier / Monografía Editorial*)**: lideró en acabado editorial, cero defectos visuales, pradera Night Vanilla pausable en Canvas y aterrizaje geométrico del sello. Debilidad: App Calorías arrancaba bajo el primer pliegue (`midY: 821`).
   - **Opción B (OpenCode Muse Ember — *Lunar Observatory*)**: propuso el riel vertical lunar, pero falló en móvil, i18n SVG y recorte del showcase.
   - **Opción C (Gemini 4 Neon — *Crimson Eclipse / Concealment Theatre*)**: lideró en inmediatez recruiter (`midY: 551`), corona orgánica del Sello Evernight, diagrama local-first y densidad de pruebas en App Calorías, con sangrado floral a `1280 px` y bugs de flex-wrap móvil.
2. **Ronda 2 (Síntesis)**:
   - Tres propuestas actualizadas (**A2 Opus**, **B2 DeepSeek V4.1**, **C2 Neon**). **A2** ganó de forma unánime al bajar `midY` a `497 px` (App Calorías y pestañas visibles en `1280×800`), tejer una corona de 3 tallos + espinas en el sello y resolver por completo `390 px`.
3. **Ronda 3 (Pulido quirúrgico sobre A2 -> A3)**:
   - Absorbió de **C2**: puntos clicables (`r=15`) en la curva SVG de 7 días, enlaces visibles `Ver repositorio` (`aria-describedby`) en los 4 proyectos, y ledger verificable por capas en Tab 3 (sin cifras inventadas por capa).
   - Absorbió de **B2**: atributo `inert` + trampa de foco `Tab`/`Shift+Tab` en *Concealment* y navegación con `ArrowLeft`/`ArrowRight`/`Home`/`End` en `#days`.
   - Corrigió `scroll-margin-top: 76px` (`>= 820 px`), confinamiento de `#starfield` fuera del canal de texto, botón interactivo `Completar el día` con prompt/JSON ilustrativo, contraste de `LOW` en `mstack` y colofón sobrio.

## 2. Sistema visual y tokens

- **Paleta**:
  - `--veil: #07080F` (fondo obsidiana nocturna)
  - `--slate: #0E1220` / `--slate-deep: #0A0D18` (superficies de dossier y lámina)
  - `--starink: #ECECF4` / `--silver: #9AA3BC` / `--hush: #8A93AC` (tintas jerárquicas)
  - `--eclipse: #C9223B` / `--eclipse-glow: #F05A6E` (acento carmesí del Eclipse)
  - `--vanilla: #7AD8F7` / `--vanilla-pale: #CCF2FF` (flores nocturnas *Night Vanilla* e indicadores de dato vivo)
  - `--thorn: #CEC9E4` (filigrana plata-lavanda de la corona del sello)
- **Tipografía**:
  - Display / editorial / marginalia / colofón: **`Cormorant Garamond`** (`500`, `600`, `500 italic`)
  - UI / cuerpo / controles: **`DM Sans`** (`400`, `500`, `600`)
  - Código / SQL / JSON de muestra únicamente: monospace del sistema (`--code`)
- **Grilla y ritmo**: folio máximo `1200 px`, grilla de `12` columnas (`gap: 24px`) en escritorio con columna de marginalia en columnas `1–2`; transición a `1` columna fluida bajo `760 px` y cabecera no-sticky bajo `820 px`.

## 3. Comportamientos firma y salvaguardas

- ***Concealment* (`1.6s`)**: script síncrono pre-hidratación en `<head>` evalúa `?revealed=1`, `#revealed`, `prefers-reduced-motion: reduce` y `forced-colors: active`. El velo radial abre desde el centro mientras la corona del Eclipse viaja hacia `#seal` en el frontispicio. Incluye botón **Saltar (`Esc`)**, **Repetir revelación**, `inert` en el documento subyacente, trampa de foco y restauración de foco tras liberar `inert`.
- **Pradera *Night Vanilla* (HTML5 Canvas)**: sprites nervados de 5 y 6 pétalos con perspectiva, bruma cerúlea y esporas en dos bandas (`#horizon` tras el hero y `#meadow` con bruma inferior antes del colofón). Se pausa automáticamente vía `IntersectionObserver`, `visibilitychange` y `prefers-reduced-motion`.
- **Lámina interactiva de *App Calorías***: 3 pestañas ARIA (`Interfaz local-first`, `Arquitectura y 8 ADRs`, `48 tests y E2E`), botón desplegable `Completar el día` (prompt + JSON + validación), curva SVG de 7 días con puntos clicables sincronizados con `#days`, y cambio de idioma completo `ES / EN`.
- **Jerarquía de obras en 3 niveles**: protagonista `mstack` (`92 px`, órbita lunar de 5 fases + escala `LOW`→`CRITICAL`), proyecto con invariantes de DB (`Taller Mecánico`), proyectos menores (`Turnos Odontológicos`, `Librería Web`) y archivo (`BaseDeDatos2`, `Integrador_Prog2`).

## 4. Mapeo hacia React 19 + TypeScript

| Pieza en `opcion.html` | Módulo objetivo en `src/` |
|---|---|
| `<head>` pre-hidratación + Concealment | `index.html` + `src/hooks/useConcealment.ts` + `src/components/ConcealmentVeil.tsx` |
| `<defs>` globales + flechas SVG | `src/components/EvernightDefs.tsx` |
| Frontispicio y cielo con semilla | `src/components/EclipseSeal.tsx`, `src/components/StarfieldSvg.tsx`, `src/lib/rng.ts` |
| Pradera Canvas pausable + `destroy()` | `src/lib/meadow.ts` + `src/components/NightVanillaCanvas.tsx` |
| Consola de App Calorías (3 pestañas) | `src/components/AppCaloriasSection.tsx`, `WeightTrendChart.tsx`, `ArchitectureDiagram.tsx`, `TestSky48.tsx` |
| Obras, Capacidades, Contacto y Pie | `src/components/ProjectsSection.tsx`, `CapabilitiesSection.tsx`, `ContactSection.tsx`, `Footer.tsx` |
| Diccionarios tipados ES/EN | `src/i18n/{types.ts,es.ts,en.ts,LanguageContext.tsx}` |

## 5. Artefactos archivados en esta carpeta

- [opcion.html](./opcion.html) — prototipo HTML/CSS/JS autocontenido A3
- [decisiones.md](./decisiones.md) — notas de diseño, decisiones no obvias y pruebas
- [signoff.md](./signoff.md) — auditoría final 9/9 PASS (**LOCKED**) por Gemini 4 Neon
- Capturas `1x DPI`: [captura-1280.png](./captura-1280.png), [captura-1280-concealment.png](./captura-1280-concealment.png), [captura-1280-mid.png](./captura-1280-mid.png), [captura-1280-projects.png](./captura-1280-projects.png), [captura-1280-footer.png](./captura-1280-footer.png), [captura-390.png](./captura-390.png), [captura-390-mid.png](./captura-390-mid.png)
