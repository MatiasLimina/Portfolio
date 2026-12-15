# Sign-off Final — Design Studio Ronda 3 (`draft_v2`)

**Rol**: Design Critic & Lead (Gemini 4 Neon)  
**Candidata auditada**: **A3 — Opus (*Monografía del Eclipse*)**  
**Artefactos inspeccionados**:
- Checklist origen R2: [round-2/critique.md](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-2/critique.md)
- Implementación A3: [round-3/opus/opcion.html](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/opus/opcion.html) y [round-3/opus/decisiones.md](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/opus/decisiones.md)
- Métricas reales CDP: [round-3/captures/audit.json](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/captures/audit.json) + verificación Edge CDP de anclas sticky, botón `Completar el día` y clics SVG en `.pt-g .hit`
- Las **7 capturas PNG 1x reales**:
  - [opus-1280-concealment.png](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/captures/opus-1280-concealment.png)
  - [opus-1280-hero.png](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/captures/opus-1280-hero.png)
  - [opus-1280-mid.png](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/captures/opus-1280-mid.png)
  - [opus-1280-projects.png](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/captures/opus-1280-projects.png)
  - [opus-1280-footer.png](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/captures/opus-1280-footer.png)
  - [opus-390-hero.png](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/captures/opus-390-hero.png)
  - [opus-390-mid.png](file:///C:/Users/matia/AppData/Local/Temp/design-studio-v2/round-3/captures/opus-390-mid.png)

---

## Veredicto de cierre: **LOCKED**

**A3 (*Monografía del Eclipse*) queda aprobada y congelada** para archivarse en `docs/design/evernight-portfolio-v2/` y pasar a implementación en **React 19 + TypeScript**.  
Cumple **9 de 9** puntos del plan quirúrgico R3 sin regresiones visuales, funcionales, de accesibilidad ni de i18n. La omisión deliberada del riel lunar opcional de `>= 1440 px` (para no competir con la columna de marginalia en cursiva) es una decisión curatorial coherente y alineada con la opción explícita de `round-2/critique.md`.

---

## 1. Auditoría punto por punto del plan quirúrgico R3 (9/9)

| # | Ítem del plan quirúrgico R3 | Estado | Evidencia en código, CDP y capturas PNG |
|---|---|---|---|
| **1** | **Puntos SVG clicables en curva 7d** | **PASS** | `opcion.html:2308–2311` envuelve cada punto en `<g class="pt-g">` con `<circle class="hit" r="15">` (`cursor: pointer`, diámetro táctil de 30 px) y hover que engorda `.pt` (`stroke-width: 3`). Todo pasa por `pick(i, false)`. Confirmado en Edge CDP: `7` círculos `.pt-g .hit` y clic en índice `2` actualiza `#days[2]` a `aria-pressed="true"`. |
| **2** | **Navegación por teclado en `#days`** | **PASS** | `opcion.html:2323–2334` maneja `ArrowRight`, `ArrowLeft` (con wrap circular), `Home` y `End` llamando a `pick(j, true)`, sincronizando curva SVG, `aria-pressed`, lectura visible (`#readout-day`, `#readout-val`), región `#readout-live` (`aria-live="polite"`) y foco. |
| **3** | **«Ver repositorio» visible con `aria-describedby` en los 4 proyectos** | **PASS** | En `mstack` (`#w-mstack`), `Taller Mecánico` (`#w-taller`), `Sistema de Turnos Odontológicos` (`#w-turnos`) y `Librería Web Full-Stack` (`#w-libreria`) (`opcion.html:1500,1534,1550,1561`) aparece `<a class="act-link" ... aria-describedby="...">Ver repositorio</a>` (`View repository` en EN), conservando los `<h3>` enlazados y los URLs verificados (incluyendo `BaseDeDatos2` e `Integrador_Prog2` en el registro de archivo). En `opus-1280-projects.png` se lee de inmediato sin hover y sin ruido visual. |
| **4** | **Ledger verificable por capas en Tab 3 (`48 tests y E2E`)** | **PASS** | `opcion.html:1458–1475` mantiene la constelación de 48 estrellas (`#sky48`) y suma `<section class="layers">` con las 4 capas reales (*Dominio nutricional y catálogo*, *Captura multimodal*, *Persistencia IndexedDB y restore parcial*, y *Verificación E2E en Edge headless* con filete carmesí `.e2e`), **sin inventar cifras por capa** y deduplicando la tarjeta E2E inferior. 100 % traducido al inglés (`layers.title`, `layers.l1T..l4`). |
| **5** | **`inert` y trampa de foco en *Concealment*** | **PASS** | `opcion.html:1972–2033` aplica `inert` (atributo + propiedad) a `.skiplink`, `header`, `main` y `footer` durante `.is-concealing`, atrapa `Tab`/`Shift+Tab` en `#skip`, cierra con `Escape`/clic/`#revealed`/timeout de seguridad y libera `setInert(false)` **antes** de devolver foco a `returnFocus` o `#main`. Incluye protección `forced-colors: active` (`forcedMQ.matches`) para no dejar nunca inerte un fondo sin velo. `audit.json`: `veilHidden: true`, `h1ContainsHit: true`. `opus-1280-concealment.png` centrado y nítido. |
| **6** | **`scroll-margin-top: 76px` en `.chapter`** | **PASS** | `opcion.html:361–363` declara `@media (min-width: 820px) { .chapter { scroll-margin-top: 76px; } }` para la cabecera sticky de `65 px`. Confirmado en Edge CDP para las 4 anclas: `#calorias` top `92`, `#obras` top `218`, `#capacidades` top `1330`, `#contacto` top `438` (`notClipped: true` en las 4). *(Nota visual: `opus-1280-mid.png` recorta el `<h2>` únicamente porque el script de captura hace `window.scrollTo` a `midY` para encuadrar la lámina, no por navegación de ancla).* |
| **7** | **Cero estrellas sobre el texto del hero (`1280` y `390`)** | **PASS** | `opcion.html:210–227, 812–821, 845–854` confina `#starfield` a la franja derecha del sello en escritorio (`left: 62%; width: 38%` con máscara progresiva y `preserveAspectRatio="xMaxYMid slice"`) y a una banda inferior detrás del sello bajo `1080 px` (`280 px`, `opacity: 0.6` bajo `760 px`), reforzando además el escudo `.hero::before`. Verificado visualmente en `opus-1280-hero.png` (fondo obsidiana puro detrás de `LinkedIn`, `GitHub`, email y marginalia) y `opus-390-hero.png` (cero cruces sobre `"TypeScript/React y workflows multi-agente."` y `"Mendoza"`). |
| **8** | **Botón real `Completar el día` + compactación de Tab 1** | **PASS** | `opcion.html:1285–1296, 2361–2369` reemplaza el `<b>` estático por `<button class="complete-btn" type="button" aria-expanded="false" aria-controls="complete-preview">` con chevron giratorio y vista previa inline del flujo BYO-chat (prompt con resto exacto `460 kcal`, `28/54/19 g`, JSON de muestra de `440 kcal` que cierra en `2.080/2.100 kcal` y nota explícita *Ejemplo ilustrativo con datos de muestra*). Confirmado en Edge CDP (`aria-expanded` `"false"` → `"true"`, `previewVisible: true`). En `opus-1280-mid.png` y `opus-390-mid.png`, la compactación de Tab 1 (−36 px en títulos de captura) mantiene aire impecable sin comprimir macros ni comidas. |
| **9** | **Legibilidad `LOW`, `aria-label` en órbita/escala y colofón sobrio** | **PASS** | `opcion.html:1510–1524` eleva la progresión de `.gov-scale` a `0.32 / 0.54 / 0.78 / 1.0` (en `opus-1280-projects.png`, la barra `LOW` es claramente legible) y añade `aria-label` traducibles (`flow.aria`, `flow.govAria`) a la órbita de 5 fases y la escala de governance. `opcion.html:1649–1664` y `opus-1280-footer.png` muestran el colofón sobrio en cursiva serif (`Matías Nicolás Limina Núñez, Mendoza, Argentina (UTC−3)`) frente a `Repetir revelación`, sobre la pradera Night Vanilla fundida en bruma sin corte horizontal. |

---

## 2. Métricas finales, accesibilidad, i18n y cumplimiento del brief / `oficio.md`

### Métricas reales (`round-3/captures/audit.json` + CDP)
- **Pliegue `1280×800`**: `midY1280: 497 px` (muy por debajo del tope `≤ 560 px`; en `opus-1280-hero.png` entran hero completo, horizonte Night Vanilla, titular `App Calorías`, status, lead, ambos CTAs y arranque de las 3 pestañas).
- **Altura total `1280`**: `scrollHeight1280: 4030 px` (dentro del rango objetivo `3900–4050 px`).
- **Overflow horizontal**: `false` en `1280` y `false` en `390` (`scrollWidth: 390 / innerWidth: 390`, `midY390: 1008 px`).
- **Estabilidad runtime**: `consoleErrors: []`, `pageErrors: []`.
- **Interactividad y velo**: `veilHidden: true`, `h1ContainsHit: true`, `tabCount: 3`, `tabSwitchWorked: true`, 4 anclas `notClipped: true`, botón `Completar el día` funcional, 7 puntos SVG clicables sincronizados con `#days`.

### i18n ES/EN completo
- `langDefault: "es"`, cambio a EN verificado (`enSwitchWorked: true`, `langAfter: "en"`, `titleAfter: "Matías Limina, Junior AI-Native & Full-Stack Software Developer"`, `svgSpanishLeftovers: []`).
- Todas las claves nuevas de R3 (`works.repo`, `flow.aria`, `flow.govAria`, `cp.*`, `layers.*`) están cubiertas en el diccionario `EN` (`opcion.html:1820–1837`). La frase de ejemplo de voz (`«dos cucharadas de dulce de leche»`) lleva `lang="es"` explícito porque demuestra captura de voz en español, con su resultado traducido debajo.

### Brief Evernight / Night Vanilla / App Calorías y `oficio.md`
- **Identidad Evernight**: sello del Eclipse Carmesí con corona orgánica de espinas plata-lavanda + disco obsidiana + creciente carmesí + 4+8 estrellas, fases lunares progresivas en los 4 `<h2>` y en la órbita de `mstack`, *Concealment* radial sincronizado con aterrizaje geométrico del sello.
- **Pradera Night Vanilla**: Canvas con sprites nervados de 5/6 pétalos, perspectiva, pausa real (`IntersectionObserver` + `visibilitychange` + `prefers-reduced-motion`), cero sangrado sobre texto en las 7 capturas y bruma de suelo (`o.ground`) sin corte contra el colofón.
- **Clichés `oficio.md`**: **0 % clichés** (sin `→`, sin `01/02/03`, sin eyebrows en mayúsculas con tracking, sin `A · B · C`, sin `—` decorativos, sin barras de skills, sin tarjetas SaaS repetidas, sin colofón autorreferencial; monoespaciada restringida a `<code>`).

---

## 3. Recomendaciones no bloqueantes para el port a React 19 + TypeScript

No impiden congelar A3, pero conviene aplicarlas directamente durante la implementación en React:

1. **Región `aria-live` de Replay fuera de `inert`**: en `opcion.html`, `#replay-note` vive dentro de `<footer>`, que recibe `inert` durante `begin(true)`. Bajo `prefers-reduced-motion: reduce`, algunos lectores de pantalla pueden omitir un `aria-live` ubicado dentro de un subárbol `inert`. En React, montá el anunciador `aria-live="polite"` de *Concealment* en un nodo hermano (fuera de los landmarks marcados como `inert`).
2. **Limpieza estricta de `Meadow` para React 19 StrictMode**: exponer un método `destroy()` que haga `cancelAnimationFrame`, `resizeObserver.disconnect()`, `intersectionObserver.disconnect()` y remueva listeners (`visibilitychange`, `matchMedia`) en el `return` de `useEffect`, evitando duplicar loops en doble montaje de desarrollo. Memoizar los `SPRITES` (`makeSprite(5/6, 96)`) a nivel de módulo.
3. **Script pre-hidratación en `index.html`**: conservar el script inline síncrono en `<head>` que añade `is-concealing` antes del primer pintado (chequeando `?revealed=1`, `#revealed`, `prefers-reduced-motion: reduce` y también `forced-colors: active`) para evitar cualquier *flash* del hero antes de montar React y garantizar experiencia completa sin JS.
4. **SVG `<defs>` compartidos sin IDs duplicados**: montar las definiciones compartidas del sello (`#g-disc`, `#g-crescent`, `#g-thorn`, `#g-halo`, `#f-glow`, `#m-crescent`, `#m-ph1..3`, `#star4`) una sola vez en un `<EvernightDefs />` raíz, y evitar colisiones de IDs cuando `EclipseSeal` se renderiza en simultáneo en el velo y el frontispicio.
5. **CSS `@property --hole` y `lining-nums` en Tailwind v4**: definir `@property --hole` en la hoja global CSS (sin hashing de módulos) y reemplazar el selector universal `* { font-variant-numeric: lining-nums !important; }` por herencia limpia en `body`/utilidades serif + `tabular-nums` en contadores numéricos, kcal y pesos.
6. **Fuente única de verdad de estado**: centralizar `selectedDay` (`useState<number>(6)`) para la curva 7d (SVG `.pt-g`, botones `#days` con flechas/Home/End y lectura `aria-live`), y extraer los diccionarios ES/EN a módulos tipados con validación de paridad de claves en tests de Vitest.
