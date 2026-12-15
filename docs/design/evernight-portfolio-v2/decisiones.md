# A3, Monografía del Eclipse (cierre y candidata a congelar)

Base: `round-2/opus/opcion.html` (A2, ganadora de Ronda 2). Ronda 3 es una
pasada quirúrgica: no cambia la dirección, el layout de 12 columnas, la
marginalia, el sello, el *Concealment*, la pradera ni las fases lunares de los
`<h2>`. Absorbe cuatro fortalezas de C2 (Neon) y B2 (OpenCode) y corrige cinco
defectos medidos sobre A2.

Se omite a propósito el riel lunar opcional de `>= 1440 px`: la columna de
marginalia ya es la espina de la página y un segundo indicador vertical
competiría con ella.

## Lo que entra y de dónde viene

| # | Cambio | Origen | Cómo quedó |
|---|---|---|---|
| 1 | Puntos de la curva de peso clicables | C2 | Cada `<circle class="pt">` vive en un `<g class="pt-g">` con un círculo transparente de 15 px de radio (`.hit`, `cursor: pointer`). El clic pasa por `pick(i)`, la misma función que los botones: curva, `#days` (`aria-pressed`), lectura y `aria-live` quedan sincronizados. El punto visible engorda en hover. |
| 2 | Flechas, Inicio y Fin en `#days` | B2 | `keydown` sobre el grupo: `ArrowLeft` / `ArrowRight` con vuelta, `Home`, `End`. Mueve foco y selección y anuncia el día. Los siete botones siguen en el orden de tabulación (sin *roving tabindex*) para no esconder días a quien no conoce las flechas. |
| 3 | «Ver repositorio» visible en los 4 proyectos | C2 | `.act-link` (subrayado fino de la casa) bajo la meta de `mstack`, Taller Mecánico, Turnos y Librería. El `<h3>` enlazado se queda. Cada enlace lleva `aria-describedby` hacia su `<h3>`, así cuatro «Ver repositorio» no suenan idénticos en un lector. |
| 4 | Libro de capas en Tab 3 | C2 | Bajo `#sky48`: «Qué capas cubre la verificación», 4 filas (*Dominio nutricional y catálogo*, *Captura multimodal (voz, escáner, BYO-chat)*, *Persistencia IndexedDB y restore parcial*, *Verificación E2E en Edge headless*). Cero cifras por capa. La fila E2E lleva el filete carmesí. |
| 5 | `inert` y trampa de foco durante el velo | B2 | `setInert(true)` sobre `.skiplink`, `header`, `main` y `footer` al empezar; `Tab` y `Shift+Tab` vuelven siempre a «Saltar». `finish()` libera el fondo **antes** de devolver el foco: al disparador del Replay, o a `#main` si el velo inicial tenía el foco. Cubre fin natural, Saltar, clic en el velo, `Escape`, `#revealed` y el temporizador de seguridad. |
| 6 | `scroll-margin-top: 76px` en `.chapter` | crítica R2 | Solo en `min-width: 820px`, donde la cabecera es sticky (65 px). |
| 7 | El cielo nunca cruza el texto del hero | crítica R2 | Ver «Decisiones no obvias». |
| 8 | «Completar el día» es un botón real + Tab 1 más compacta | crítica R2 | `<button type="button" aria-expanded aria-controls>` con chevron que gira. Abre una vista previa en línea: el prompt que arma la app (kcal y macros restantes + comidas frecuentes), el JSON que pega el usuario y qué hace la app con él, con nota «Ejemplo ilustrativo con datos de muestra». Tab 1 sube 36 px en la lámina (ver métricas). |
| 9 | `LOW` legible, órbita con nombre, colofón sobrio | crítica R2 | Barras `0.32 / 0.54 / 0.78 / 1.0`; `aria-label` en la órbita de cinco fases y en la escala de governance; colofón `Matías Nicolás Limina Núñez, Mendoza, Argentina (UTC−3)` en cursiva serif, «Repetir revelación» a la derecha. |

## Decisiones no obvias

- **Cielo confinado, no tapado.** Reforzar solo el degradado de `.hero::before`
  seguía dejando estrellas a media opacidad sobre «LinkedIn» y «Mendoza»
  (la medición de A2 da 13 cruces a 1280 y 11 a 390). En A3 el `#starfield`
  ocupa solo la zona del sello: franja derecha desde el 62 % con máscara que
  se enciende después del canal de lectura (`>= 1080`), y banda inferior
  alrededor del sello por debajo de la marginalia (`< 1080`, 360 px; `< 760`,
  280 px y opacidad 0.6). `preserveAspectRatio="xMaxYMid slice"` mantiene las
  dos constelaciones de la derecha dentro del recorte. El escudo de lectura
  también sube (0.96 / 0.90) como segunda capa. Detalle técnico: el SVG es un
  elemento reemplazado, así que necesita `width` y `height` explícitos; con
  `auto` tomaba 420 px de ancho a 390 y desbordaba.
- **E2E una sola vez en Tab 3.** Con la fila *Verificación E2E en Edge
  headless* en el libro de capas, la tarjeta «E2E en Edge headless» de abajo
  repetía la misma frase. Se quitó: la fila de cifras queda en 48 archivos,
  8 ADRs y `GLOSSARY.md` (rejilla 1 : 2).
- **Vista previa honesta.** El prompt y el JSON son de muestra y lo dicen. Las
  cuentas cierran con la lámina: quedan 460 kcal y 28 / 54 / 19 g (140−112,
  240−186, 70−51); la cena propuesta suma 440 kcal y el anillo llega a 2.080
  de 2.100. Las claves del JSON (`meal`, `items`…) son código y no se
  traducen; los valores sí.
- **Compactación de Tab 1.** Bajan `.screen` (padding 20→14 arriba), gap de
  filas de `.ui` (22→14), comidas, `.complete`, lectura, `.ui-intake` y
  `.method`. Los títulos de los tres modos de captura suben de 1348 a
  1312 px (−36, contra los 16–20 pedidos) porque varios ajustes chicos se
  suman; la lámina sigue respirando y el pliegue no cambia (`midY` 565).
- **Colores forzados.** En `forced-colors: active` el velo no se pinta, así
  que `begin()` termina en el acto y nunca deja el fondo inerte sin que se vea
  nada.
- **Sin JS** no hay velo ni `inert`: la clase `is-concealing` y los atributos
  solo los pone el script.

## Verificación (Chrome headless por CDP, `verify.mjs`)

| Medida | A2 (R2) | A3 1280 × 800 | A3 390 × 844 |
|---|---|---|---|
| Alto total | 3983 px | 4001 px | 7035 px |
| `#calorias-title` midY | 565 px | 565 px | 1052 px |
| Barra de pestañas (top) | 768 px | 768 px | 1293 px |
| Títulos de captura (top) | 1348 px | 1312 px | 2266 px |
| `scrollWidth` / overflow | 1280 / ninguno | 1280 / ninguno | 390 / ninguno |
| Estrellas visibles sobre texto del hero | 13 (1280), 11 (390) | 0 | 0 (también 0 a 900) |

23 de 23 comprobaciones en verde:

- Errores JS: 0 (excepciones, `console.error`, log).
- Velo al cargar: `header`, `main`, `footer` y el enlace de salto con `inert`;
  `Tab` y `Shift+Tab` quedan en `#skip`; al terminar, `inert` se libera, el
  velo queda `hidden` y el foco va a `#main`.
- Replay: foco en «Saltar», `Tab` atrapado, `Escape` devuelve el foco al
  botón que lo disparó; «Saltar» también.
- `?revealed=1` y `#revealed` arrancan revelados.
- `prefers-reduced-motion`: sin velo al cargar; el Replay se reproduce como
  fundido, avisa en `aria-live`, mantiene `inert` mientras dura y lo libera.
- Clic real con el mouse a 9 px del centro del tercer punto: `#days[2]`
  pulsado, punto `on`, `aria-live` «Miércoles: 78,5 kg».
- Teclado en `#days`: ←, ←, Inicio, ←, Fin, → da exactamente
  Sáb, Vie, Lun, Dom (vuelta), Dom, Lun; en EN, → desde jueves anuncia
  «Friday: 77.9 kg» y el delta pasa a «−0.9 kg this week».
- Anclas `#calorias`, `#obras`, `#capacidades`, `#contacto`: el `<h2>` queda
  siempre por debajo de la cabecera sticky.
- «Completar el día»: `BUTTON` `type=button`, `aria-expanded` alterna, la
  vista previa aparece y se traduce en caliente.
- `LOW` 0.32, órbita con `aria-label`, colofón sin `—` ni `·`.
- 4 enlaces «Ver repositorio» visibles y subrayados; Tab 3 con 48 estrellas y
  4 capas sin cifras.
- Fugas ES/EN: 0 en texto, `aria-label`, `title`, `<title>`/`<desc>`/`<text>`
  de SVG, `<title>` del documento, `meta description` y `aria-live` dinámico,
  con todos los paneles y la vista previa abiertos. Toda clave `data-i18n`
  tiene entrada EN.
- Sin overflow a 390 y 900 con Tab 3 y la vista previa abiertas.
- Oficio: 0 `→`, 0 `·`, 0 `—`, 0 imágenes externas o base64; monoespaciada
  solo en `<code>`.

## Las cuatro pruebas

- **Swap**: sin Cormorant en cursiva para la marginalia, el colofón y el
  libro de capas, sin `mstack` a 92 px y sin el sello que aterriza, queda una
  landing de plantilla. Lo nuevo de R3 usa el mismo vocabulario (filete
  carmesí para la fila E2E, subrayado fino de la casa para los repos), no
  componentes prestados.
- **Squint**: el cielo ahora solo vive del lado del sello, así que el bloque
  de texto del hero se lee como una mancha limpia y el único brillo es el
  sello carmesí. Las secciones se siguen dividiendo por escala tipográfica y
  el cambio de plano de App Calorías.
- **Signature**: (1) el sello de corona tejida que viaja del velo al
  frontispicio y se posa sobre su propio cielo; (2) la marginalia en cursiva,
  que ahora también firma el colofón; (3) la lámina con marcas de registro, la
  frontera «tu dispositivo» y la curva que se elige tocando los puntos; (4) las
  fases lunares de los `<h2>` repetidas en la órbita de `mstack`; (5) la
  pradera Night Vanilla que se hunde en bruma.
- **Token**: `--veil`, `--slate-deep`, `--starink`, `--silver`, `--hush`,
  `--eclipse`, `--eclipse-glow`, `--vanilla`, `--vanilla-pale`, `--thorn`,
  `--folio`, `--plate-radius`, `--seal-size`, `--reveal`. R3 no agrega tokens:
  todo lo nuevo se pinta con los existentes.

## Para pasar a React 19 + TypeScript

- `pick(i)` es la única entrada de selección de la curva: en React, un
  `useState` del día y tres consumidores (puntos, botones, región `aria-live`).
- `setInert` + trampa de foco → un hook `useConcealment` que devuelve el foco
  en la limpieza del efecto.
- `Meadow` ya separa `resize`, `sync` y `draw`: `ResizeObserver`,
  `IntersectionObserver` y `requestAnimationFrame` se desmontan en el
  `return` del `useEffect`.
