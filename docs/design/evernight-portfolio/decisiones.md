# R2-A · Santuario del Eclipse (Opus)

## Síntesis

- Conserva la base de la Ronda 1: monografía nocturna con rail lunar de 13 fases (índice, avance
  real del scroll y eje del velo), el dúo Cormorant Garamond + Plus Jakarta Sans, la jerarquía
  asimétrica de proyectos y el velo partido sobre un eje de 11 lunas.
- El nombre aparece una sola vez como protagonista (`<h1>`). Arriba del rail quedó un **sello lunar
  de Evernight** en plata bruñida con media luna carmesí, que lleva al inicio. En `<=959px` la barra
  superior muestra el nombre compacto junto a `ES/EN` y `Velar`.
- El cuadrante derecho del umbral lo ocupa un **astrolabio con creciente de plata bruñida** (anillo
  graduado, tímpano, red eclíptica, alidada y una luna carmesí sobre la red). Es un contrapeso
  tenue: queda detrás del texto y nunca en blanco crudo.
- App Calorías es ahora **una lámina de dos columnas**: narrativa, CTA a Vercel y capacidades a la
  izquierda; a la derecha, **el único teléfono de toda la página**, interactivo y fiel. La ficha
  técnica cierra la lámina a lo ancho.
- **Night Vanilla en tres planos de profundidad**, con nueve siluetas orgánicas de cuatro especies y
  un encuadre propio para `390px`, en el umbral del hero y en el de Contacto.
- **Alturas medidas (Chrome headless):** `4174px` a 1280 px (ES y EN) y `5919px` a 390 px en ES
  (`5748px` en EN). En la Ronda 1 eran `6393px` y `8440px`.

---

## Pasada 1 · Plan revisado

### Tema

Lo leen reclutadores y tech leads apurados. En el primer pantallazo tienen que ver quién es, qué
construye y un producto vivo para verificar. Evernight queda en la luz y la geometría lunar;
Night Vanilla, en la bruma de los umbrales. El copy es profesional y literal al brief.

### Color (6 base, nombres del dominio)

| Token | Hex | Rol |
|---|---|---|
| `--void-obsidian` | `#070a14` | Noche de fondo con tinte índigo |
| `--void-shield` | `#060913` | Gradiente protector detrás del texto del umbral y de Contacto |
| `--starlight-ivory` | `#eef2f9` | Texto principal (≈17:1) |
| `--silver-thread` | `#a9b4c8` | Texto secundario (≈9:1 sobre obsidiana); ya no hay texto en `--silver-dim` sobre superficies |
| `--eclipse-crimson` | `#c81e3a` | Solo gráfico: lunas, sello, estado, foco. Para texto se usa `--eclipse-ember #f4566f` (≈6,1:1) |
| `--night-vanilla-glow` | `#bae6fd` | Bioluminiscencia, siempre en capas ambientales |

Nuevos derivados: `--burnished-silver #cbd5e1` y `--burnished-shade #94a3b8` para el sello y el
astrolabio, y `--vanilla-mist #173b66` y `--vanilla-abyss #0c1930` para la bruma.

### Tipografía

Cormorant Garamond para display (nombre, H2, títulos de proyecto, capacidades, email) y Plus
Jakarta Sans para lectura y controles. Líneas de 58 a 64 caracteres. La monoespaciada queda solo
en `<code>` literal.

### Layout

**Concepto:** un santuario editorial con el eje lunar a la izquierda, un umbral de eclipse que deja
asomar el producto vivo y una lámina única de App Calorías con su teléfono interactivo al lado.

```
1280×800 (primer pantallazo)
┌──────────┬──────────────────────────────────────────────────────────┐
│ (sello)  │ Mendoza, Argentina. Disponible…               ╭─astrolabio─╮
│  ●       │ Matías Limina (serif 108)                     │ creciente  │
│  ● App   │ Desarrollador Full-Stack & AI-Native          ╰────────────╯
│  ◐       │ Propuesta de valor con UTN (60ch)                         │
│  ● Proy. │ [● Abrir App Calorías] (Copiar correo) GitHub LinkedIn    │
│  ◔       │  ✿ pradera baja ……… bruma ……… ✿ ✿ corolas altas ✿         │
│  ● Tray. │ ╭─────────── horizonte creciente ● ───────────╮           │
│  ● Cont. │ App Calorías            [Hoy][Agregar][Alimentos][Tend.7d] │
│ ES|EN    │ ● En producción          En Agregar: [Voz][Código][Foto]  │
│ Velar    ├─────────────────────── pliegue 800 ───────────────────────┤
│          │ resumen + CTA Vercel      ┌ teléfono único (sticky) ┐     │
│          │ Qué hace: 5 capacidades   │ Hoy / Agregar / …        │     │
│          │ (2 columnas, botones)     └──────────────────────────┘     │
│          │ Ficha técnica: Stack │ Respaldo de ingeniería (a lo ancho) │
│          │ Proyectos: mstack + constelación ▸ Sticker ▸ Taller|Turnos │
│          │ Trayectoria: Formación │ Experiencia │ Idiomas             │
│          │ Contacto + flores en el umbral                             │
└──────────┴──────────────────────────────────────────────────────────┘

390
┌──────────────────────────────┐
│ (sello) Matías Limina ES|EN Velar │ ← se va con el scroll
│ ● App ● Proy ○ Tray ○ Cont   │ ← barra sticky de 4 lunas
│ umbral apilado + astrolabio 132px arriba a la derecha │
│ CTA a lo ancho · correo · GitHub · LinkedIn │
│ encuadre propio: 4 flores enteras + bruma   │
│ App Calorías → pestañas (wrap) → teléfono → capacidades → ficha │
└──────────────────────────────┘
```

**Alineación:** todo a la izquierda, sobre el borde del cuerpo. Solo se centran los controles del
dispositivo, su pie de figura y el eje del velo.

### Principios

1. **Un elemento, varios trabajos.** El rail es índice, avance y velo. Las capacidades son texto y
   también botones que muestran su flujo en el teléfono.
2. **La escala dice la jerarquía:** nombre > App Calorías > mstack > archivo.
3. **Un solo producto, un solo teléfono.** El teléfono no se repite en ningún otro lugar.
4. **El carmesí es un punto, nunca una mancha.**
5. **Un único momento orquestado:** el velo. Las flores, el astrolabio y el teléfono no se mueven
   solos.

---

## Cambios concretos respecto a la Ronda 1

| Ronda 1 | Ronda 2 | Por qué |
|---|---|---|
| "Matías Limina" en el rail y en el H1 | Sello lunar bruñido arriba del rail; el nombre queda solo en el H1 (y compacto en la barra móvil) | Duplicación señalada por la crítica |
| Constelación tenue a la derecha del hero, con vacío visible | Astrolabio con creciente de plata bruñida, `opacity .86`, detrás del texto | Equilibrar el cuadrante derecho sin blanco crudo |
| Hero con `padding-bottom` de hasta 232px; App Calorías debajo del pliegue | Umbral de 633px: a 1280×800 se ven el H2 *App Calorías* (y=661), *En producción* (y=770) y las pestañas del teléfono | Primer pantallazo pedido en §2.3 |
| Tres pisos: cabecera, tríptico estático `aria-hidden` y 5 capacidades | Lámina de 2 columnas con un teléfono interactivo y sticky; la ficha técnica pasa a una banda a lo ancho de dos columnas | Compresión y un solo dispositivo |
| Fila "Datos" en la ficha técnica | Eliminada | Repetía el resumen palabra por palabra |
| Navegación inferior del teléfono con *Ajustes* | *Hoy, Agregar, Alimentos, Progreso*, como la captura de 390 | Fidelidad con la app en producción |
| Fila de chips "Frecuentes" en *Hoy* que repetía *Pan blanco* | *Hoy* muestra solo el registro (Desayuno: Pan blanco, Azúcar); *Frecuentes* vive en *Agregar* | Cero filas repetidas; en *Hoy* nada tapa una fila de comida |
| Total "643 kcal" junto a dos filas que no suman eso | "Guardar como combo" (texto real de la app) en lugar del total | Evitar una cifra que no cuadra con lo visible |
| Flores: una estrella de 5 pétalos clonada con `<use>` en una franja | Nueve siluetas de cuatro especies en tres planos, generadas con pétalos asimétricos (ver abajo) | §2.1 |
| `xMidYMax slice` en 390px | SVG dedicado `400×240` con `meet`, mostrado solo en `<=640px` | Encuadre propio, sin flores partidas |
| Dos regiones `aria-live` (hero y contacto) | Una sola `#live` (`role="status"`); el destello visual junto al botón es `aria-hidden` | §2.4 |
| `<small>Taller Mecánico</small>` sin traducir | `data-i18n="taller.sub"` → *Auto-Repair Workshop* | Paridad ES/EN |
| "Copiar email" | "Copiar correo" | Texto pedido en §2.3 |
| Trayectoria en 2 columnas | 3 columnas (Formación, Experiencia previa, Idiomas), con copy literal al brief | Compresión vertical |
| Meta descripción fija en ES | También se traduce, igual que `<title>` y `lang` | Paridad completa |

Se mantienen sin cambios: el prepaint de `?intro=1` (primer `<script>` del `<head>`, antes de los
estilos), el `inert` sobre `.monograph` y el skip link, el foco inicial en *Revelar*, la trampa de
Tab, el cierre con clic o `Escape`, el rótulo *Velar ↔ Revelar* / *Conceal ↔ Reveal* y el fundido
de opacidad bajo `prefers-reduced-motion`.

---

## Night Vanilla en tres planos

La botánica se genera **una sola vez** con un script de Node: el HTML final trae el SVG estático,
sin dependencias en tiempo de ejecución. Cada pétalo es una curva Bézier con ancho, curvatura y
desvío de punta propios (semilla fija), así que no hay dos iguales.

**Cuatro especies (nueve variantes):**
- **A, estrella tendida** (3 variantes): 5 o 6 pétalos irregulares, inclinados en 3/4 con una matriz
  de `skew` y achatamiento, más estambres finos con anteras.
- **B, lirio de perfil** (2): tubo, dos pétalos traseros translúcidos, tres delanteros recurvados y
  filamentos largos.
- **C, campanilla colgante** (2): campana con labio de cinco lóbulos que mira hacia abajo, brillo en
  la boca y pistilo colgante.
- **D, copa abierta** (2): seis pétalos anchos, los traseros cortos y los delanteros largos, con
  corona de estambres.

**Planos:**
1. **Lejano, la bruma.** Elipses `#0c1930`, `#173b66` y núcleos `#38bdf8` al 8–20 %, con
   `feGaussianBlur stdDeviation="32"`, subiendo desde la base del umbral.
2. **Medio, la pradera bokeh.** Diez flores chicas con `stdDeviation="5"` y 45–55 % de opacidad,
   más orbes con gradiente radial `#f0f9ff → #bae6fd → 0`.
3. **Cercano, las corolas.** Siete flores nítidas. Cada una lleva un halo `#38bdf8` desenfocado
   (`stdDeviation="6"`), pétalos con gradiente radial que sale de la base (`#f8fdff → #e0f2fe →
   #bae6fd → #7dd3fc` casi transparente), nervaduras al 45–50 % y centro blanco lunar. El grupo
   usa `mix-blend-mode: screen`, con hojas lanceoladas, tallos arqueados y polen estático.

**Composición:** en desktop, la pradera queda baja a la izquierda, bajo los CTA, y las corolas altas
se juntan a la derecha, bajo el astrolabio. En Contacto el reparto se repite del lado del correo.
En 390px un SVG propio pone cuatro flores **enteras** en los bordes: una baja a la izquierda y tres
a la derecha, sin cortes. Los pies de las flores quedan detrás del horizonte creciente, así que
parecen salir de la niebla.

**Contraste:** el texto del umbral y el de Contacto descansan sobre un `radial-gradient` de
`--void-shield` (`#060913`). El texto más claro que toca la zona floral es `--silver-thread` sobre
obsidiana (≈9:1); el cuerpo está en `--starlight-ivory` (≈17:1). Las flores nunca suben por detrás
de una línea de texto.

Sin movimiento autónomo: ni las flores ni el polen se animan.

---

## App Calorías: un dispositivo, cuatro pantallas y tres subflujos

- **Pestañas WAI-ARIA** (`role="tablist"`): *Hoy*, *Agregar*, *Alimentos* y *Tendencia 7d*, con
  tabindex itinerante, flechas, Home y End, y `flex-wrap`. En 390px entran en una fila sin cortar
  ninguna palabra.
- **Subflujos de Agregar:** se abren desde tres lugares que llevan al mismo estado: la fila
  *En Agregar: Voz ES · Código de barras · Foto del plato* (botones `aria-pressed`), el botón
  *Foto del plato* y el menú *Más* dentro del teléfono, o los títulos de *Qué hace*.
  - *Voz:* «dos huevos con pan, sin manteca» → Huevo, 2 unidades (incluido) · Pan blanco, 1 porción
    (con) · Manteca, no se agrega (sin).
  - *Código de barras:* visor con guías, *Chocolinas Original, Bagley, 453 kcal* con P/G/C cada 100 g
    (los mismos valores de *Alimentos*), fuente Open Food Facts.
  - *Foto del plato:* foto lista, pedido para el chat de IA del usuario, respuesta pegada (alimentos
    de la captura real de 390) y *Formato verificado: 3 alimentos*.
- **Tendencia 7d (pantalla *Progreso*):** curva de pesajes con promedio móvil de 7 días, *Peso de
  hoy · Anotar*, y respaldo con *Exportar JSON* e *Importar JSON*. El pie de figura aclara que la
  curva es ilustrativa: no inventé cifras de peso.
- **Datos verificados:** `564 kcal` (`1.636 / 2.200`), tira `S D L M M J V` con solo el miércoles
  `2.288` en rojo (el martes `1.790` va en lavanda), Proteínas 72 %, Grasas 89 %, Carbos 70 %, y
  Combos y Alimentos tal como en la captura de 1320.
- **Sin colisiones:** la navegación del teléfono va en el flujo, debajo de las pantallas, no flota
  encima de ellas. Cada pantalla se desvanece arriba de la barra.
- **Idioma:** el teléfono lleva `lang="es"` y no tiene claves de i18n. En EN cambian los controles
  externos y el pie suma *Live app UI in Spanish.*
- **Privacidad:** el único enlace de App Calorías es `https://app-calorias-personal.vercel.app/`,
  con la nota "El código es privado; la app se puede verificar en producción." Nunca se enlaza el
  repositorio.

---

## Revisión contra clichés

| Tentación | Decisión |
|---|---|
| Etiqueta "Spotlight" sobre App Calorías | Sin etiqueta: el estado *En producción* con luna carmesí ya lo dice |
| Las 3 cifras de ingeniería como KPIs | Una oración en la ficha técnica |
| Rótulos en mayúsculas sobre los controles del teléfono | "En Agregar:" en minúscula y tamaño de lectura |
| `→` en las capacidades clicables | Subrayado fino celeste que pasa a carmesí cuando está activo |
| Animar flores y esporas | Estáticas: el único momento orquestado es el velo |
| Emblema Sagrado completo (8 estrellas y vórtice) en el hero | Astrolabio con creciente: es la firma de la dirección B, así que diverjo |
| `A · B · C` en metadatos | Prosa con comas. Los `·` solo aparecen dentro del teléfono, porque replican la UI real |

---

## Las cuatro pruebas

**Swap.** Si cambio Cormorant por Inter y el rail por una navbar, se pierden el índice lunar, el
avance por fases y el eje del velo, y la escala nombre > App > mstack > archivo se aplana. Si saco
el astrolabio y las flores, queda una landing oscura genérica. **Pasa.**

**Squint.** Se leen cinco masas: el nombre grande arriba a la izquierda, el disco plateado arriba a
la derecha (tenue), la banda azul del horizonte con un punto carmesí, el teléfono luminoso a la
derecha de la lámina y, después, bandas de texto. Nada salta: el astrolabio está al 86 % con
gradiente metálico y las flores, en la mitad baja. **Pasa.**

**Signature.** Siete lugares concretos:
1. El rail de 13 lunas que crecen con el scroll y marcan la sección actual.
2. El sello lunar bruñido con media luna carmesí arriba del rail.
3. El astrolabio con creciente de plata bruñida y luna carmesí sobre la red eclíptica.
4. El horizonte creciente con luna en el ápice, del que salen las flores de tres planos.
5. El velo partido en dos hojas sobre un eje de 11 lunas que se llenan antes de abrirse.
6. La constelación del ciclo de mstack, rematada en luna carmesí.
7. Las capacidades que son también controles del único teléfono.
**Pasa.**

**Token.** En voz alta: `--void-obsidian`, `--void-shield`, `--veil-indigo`, `--veil-silk`,
`--starlight-ivory`, `--silver-thread`, `--hairline-silver`, `--burnished-silver`,
`--burnished-shade`, `--eclipse-crimson`, `--eclipse-ember`, `--halo-crimson`,
`--night-vanilla-glow`, `--night-vanilla-core`, `--night-vanilla-deep`, `--vanilla-mist`,
`--vanilla-abyss`, `--font-folio`, `--rail-width`. Los de la recreación usan el vocabulario de la
app: `--cal-protein`, `--cal-fat`, `--cal-carbs`, `--cal-over`, `--cal-lavender`. Ningún
`--primary`. **Pasa.**

---

## Verificación hecha (Chrome headless 158, CDP)

- **0 errores y 0 advertencias de consola** a 1280 y a 390, en ES y EN.
- **Sin desborde horizontal:** `scrollWidth === clientWidth` a 390 y a 1280, y ningún elemento de
  contenido pasa el borde.
- **Cero `vh`/`dvh`/`svh`/`lvh`** en el archivo (`grep` sin coincidencias). Lo que antes dependía
  del viewport ahora usa `position:fixed; inset:0`, `%` y `clamp()` con `px`/`vw`.
- **Alturas:** 1280 = `4174px` (ES/EN), 390 = `5919px` (ES) y `5748px` (EN).
- **Pliegue 1280×800:** nombre, rol, propuesta completa con UTN, los 4 accesos (*Abrir App
  Calorías*, *Copiar correo*, *GitHub*, *LinkedIn*), astrolabio, flores, horizonte, H2 *App
  Calorías*, *En producción* y las pestañas del teléfono.
- **Velo:** con `?intro=1` (y `&lang=en`) la página nace velada desde el primer frame, con *Reveal* y
  la ayuda traducida. El ciclo *Velar* → `inert` activo, foco en `veil-reveal`, rótulo *Revelar* →
  `Escape` → `inert` quitado, foco de vuelta al toggle, rótulo *Velar*.
- **ES→EN:** `lang="en"`, *Auto-Repair Workshop*, pestaña *7-day trend*, teléfono `lang="es"` y
  toggle *Conceal*.
- **Pestañas:** la flecha derecha mueve el foco a *Agregar* y muestra su panel. Se recorrieron los
  7 estados (Hoy, Agregar con menú *Más*, Voz, Código, Foto, Alimentos, Progreso) y en ninguno hay
  superposiciones.
- **Copia de correo:** sin portapapeles (headless sobre `file://`), el fallback anuncia una sola vez
  en `#live` "Couldn't copy. The email is matiaslimina@gmail.com."
- `D:\AProyectos\Portfolio` no se tocó (`git status` limpio).

---

## Micro-pulidos finales aplicados al cerrar la Ronda 2 (versión bloqueada)

1. **Desvanecido superior sin costura en `.flora`:** máscara vertical CSS suave (`transparent 0%` → `#000 30%`) y margen superior en los `viewBox` (`0 -48 ...`) para evitar el recorte recto de `feGaussianBlur stdDeviation="32"` en `1280px` y `390px`, reubicando las esporas altas del SVG móvil lejos de `LinkedIn`.
2. **Grilla de capacidades cerrada y altura móvil `< 5900px`:** el 5.º ítem (*Seguimiento real*) ocupa `grid-column: 1 / -1` sin celda huérfana en desktop y se compactaron ritmos verticales bajo `640px`.
3. **Controles del dispositivo en 2 filas exactas (`1280px`):** columna del dispositivo ensanchada de `344px` a `360px` (`312px` en `<= 1180px`) y prefijo visible `En Agregar:` movido a `aria-label` del grupo.
4. **Astrolabio móvil y contraste de Contacto:** opacidad móvil del astrolabio subida a `.80` y escudo `--void-shield` reforzado detrás del correo y el colofón.
5. **Fallback vertical de la constelación `mstack` en `<= 360px`:** conserva los 5 nodos en línea horizontal en `>= 390px` y adopta la columna vertical con hilo plateado izquierdo solo bajo `360px`.
6. **Paridad EN exacta para `Integrador_Prog3`:** traducido como *Full-Stack Web Bookstore*.
