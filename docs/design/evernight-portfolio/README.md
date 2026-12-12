# Design Studio — Portfolio Evernight (*Santuario del Eclipse*)

Documentación de referencia visual e iteración de diseño para el portfolio de Matías Limina, ejecutada en dos rondas multi-modelo antes de implementar la aplicación de producción.

## Proceso de convergencia

1. **Ronda 1 — Exploración divergente (3 direcciones paralelas):**
   - **Opción A (Claude Opus — *Monografía Nocturna / Santuario Editorial*):** rail izquierdo con columna de 13 fases lunares ligada al scroll, velo partido en dos hojas sobre eje de 11 lunas, tipografía `Cormorant Garamond` + `Plus Jakarta Sans` y jerarquía asimétrica de proyectos. Seleccionada como base ganadora de Ronda 1, con deuda de compresión vertical (`6393px` / `8440px`) y lámina estática de App Calorías.
   - **Opción B (DeepSeek V4.1 — *Observatorio Astral*):** destacó por los 5 flujos interactivos del dispositivo y ritmo compacto en desktop (`4294px`), pero presentó duplicación del teléfono y colisiones visuales internas en móviles.
   - **Opción C (Gemini Neon — *Umbral del Eclipse / Atelier Velado*):** destacó por mostrar el umbral con App Calorías asomando arriba del pliegue en `1280×800`, el índice abierto de repositorios y el fallback vertical de la constelación `mstack` en pantallas muy angostas.
   - **Deuda común en Ronda 1:** las flores *Night Vanilla* eran geométricas en las tres propuestas.

2. **Ronda 2 — Síntesis comparativa (R2-A Opus vs. R2-B Neon):**
   - **R2-A (*Santuario del Eclipse*):** incorporó botánica orgánica *Night Vanilla* en **3 planos de profundidad** (9 siluetas en 4 especies con curvas Bézier asimétricas y encuadre dedicado a `390px`), sello lunar bruñido arriba del rail, astrolabio contenido en el hero, único teléfono sticky interactivo con fidelidad exacta a producción (`captura-1320.png` / `captura-390.png`) y compresión a `<= 4300px` desktop.
   - **Ganadora bloqueada:** **R2-A**, más **6 micro-pulidos finales** aplicados sobre esta versión de referencia:
     1. Máscara vertical suave en `.flora` y margen superior en `viewBox` (`0 -60` / `0 -56`) para fundir la bruma azul sin línea recta superior y limpiar esporas altas junto a `LinkedIn`.
     2. Eliminación de celda huérfana en *Qué hace* (`.cap-list li:last-child:nth-child(odd) { grid-column: 1 / -1 }`) y ajuste vertical en `390px` (`5811px`, debajo de `5900px`).
     3. Controles del dispositivo en 2 filas limpias en `1280px` (`360px` de columna y prefijo de grupo en `aria-label`).
     4. Astrolabio móvil reforzado (`opacity: 0.80`) y escudo `--void-shield` ampliado detrás de Contacto.
     5. Fallback vertical de la constelación `mstack` bajo `<= 360px`.
     6. Traducción exacta de `Integrador_Prog3` al inglés como *Full-Stack Web Bookstore*.

## Archivos en esta carpeta

- [`opcion.html`](./opcion.html): prototipo HTML/CSS/SVG autocontenido bloqueado (carga revelado por defecto; activar velo con `?intro=1` o el botón *Velar*).
- [`decisiones.md`](./decisiones.md): síntesis arquitectónica, pruebas de oficio (*Swap, Squint, Signature, Token*), registro de cambios R1 → R2 y micro-pulidos bloqueados.
- [`captura-1280.png`](./captura-1280.png): captura verificada de la versión bloqueada a `1280px` (`4229px` de altura, 0 errores).
- [`captura-390.png`](./captura-390.png): captura verificada de la versión bloqueada a `390px` (`5811px` de altura, 0 errores).
