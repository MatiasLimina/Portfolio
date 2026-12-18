# Interactive App Calorías Teléfono

The Lámina de App Calorías embeds an interactive Teléfono with 4 screens (`Hoy`, `Agregar`, `Alimentos`, `Tendencia 7d`), 4 `Agregar` sub-flows reachable from external pills, capability buttons, or inside the Teléfono, and an interactive 7-day weight trend chart.

## Sub-features

- `phone-tabs-and-keyboard` switches between the 4 screens via clicks and wraps selection/focus across tabs with `ArrowRight`, `ArrowLeft`, `Home`, and `End`.
- `phone-flow-pills` toggles `Voz ES`, `Código de barras`, `Foto del plato`, and `Completar el día` on/off inside `Agregar`.
- `phone-in-app-subflows` opens `Foto del plato`, `Más` dropdown (`Dictar por voz`, `Escanear código de barras`, `Escape` dismiss), and `Completar el día` from inside the Teléfono, and returns via `Volver a Agregar` with focus restored.
- `phone-capability-sync` activates the corresponding Teléfono view when clicking any capability button (`cap-btn`) and toggles back to `Hoy` when clicked again.
- `phone-trend-7d` updates the weight readout, selected SVG point, and `#trend-readout` polite live region when selecting a day button, clicking an SVG hit target, or using arrow keys.

## How to get to it (user POV)

- Scroll to the `App Calorías` section (`#calorias`) or click `App Calorías` in the header navigation.
- Click the tablist buttons (`Hoy`, `Agregar`, `Alimentos`, `Tendencia 7d`) or arrow-navigate while a tab has focus.
- Click the external flow pills (`Voz ES`, `Código de barras`, `Foto del plato`, `Completar el día`).
- Click inside the Teléfono on the `Agregar` screen (`Foto del plato`, `Más ⌄`, `Completar el día`, `Volver a Agregar`) or bottom bar.
- Click any item in the `Qué hace` / `What it does` capability list.
- On `Tendencia 7d`, click any day pill (`Mié`–`Mar`) or SVG point, or use `ArrowLeft` / `ArrowRight` / `Home` / `End`.

## Driving it with control-portfolio

Preconditions:

- Run `<runId>` is healthy (`doctor` returned `ok: true`) and opened on `/?revealed=1` in Spanish (`ES`).

- **Initial Hoy state.** Inspect the phone defaults. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. `phone.activeTabId` is `"tab-hoy"` and `phone.pressedFlows` is `[]`.
- **Switch tabs by keyboard.** Click `Hoy` tab to focus it, then press `ArrowRight`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role tab --name "Hoy" --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs press --key ArrowRight --run <runId>`. Focus and `ariaSelected: "true"` move to `tab-agregar`.
- **In-phone Más menu and Voz sub-flow.** Open `Más`, verify menu opens, dismiss with `Escape`, reopen and choose `Dictar por voz`. Run:
  1. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Más" --run <runId>` (`ariaExpanded: "true"`).
  2. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs press --key Escape --run <runId>` (menu closes and focus returns to `Más`).
  3. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Más" --run <runId>`
  4. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Dictar por voz" --run <runId>`
  5. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>` — `phone.visibleAgregarView` is `"voz"` and `phone.pressedFlows` is `["Voz ES"]`.
- **Proof of Voz sub-flow.** Capture the active sub-flow. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name phone-voz --run <runId>`. The screenshot and ARIA snapshot show `"Agregar por voz"` and `"dos huevos con pan, sin manteca"`.
- **Back button restores focus.** Click `Volver a Agregar`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Volver a Agregar" --run <runId>`. `phone.visibleAgregarView` returns to `"main"` and focus returns to `Más`.
- **External flow pill for Completar el día.** Click `Completar el día`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Completar el día" --run <runId>` and `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. `phone.visibleAgregarView` is `"completar"` and `phone.pressedFlows` is `["Completar el día"]`.
- **Capability sync and toggle-off.** Click `"Escáner de códigos de barras"` once, then again. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Escáner de códigos de barras" --run <runId>` (opens `agregar` + `codigo`, `ariaPressed: "true"`), then run the same click command again (`activeTabId` returns to `"tab-hoy"`, `ariaPressed: "false"`).
- **Interactive 7-day weight trend.** Click `Tendencia 7d` tab, then select `Miércoles, 78,6 kg`, then press `End`. Run:
  1. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role tab --name "Tendencia 7d" --run <runId>`
  2. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Miércoles, 78,6 kg" --run <runId>`
  3. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>` — `phone.trendReadout` is `{ day: "Miércoles", value: "78,6 kg" }` and `phone.trendLiveRegion` is `"Miércoles: 78,6 kg"`.
  4. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs press --key End --run <runId>` — selection and focus jump to `"Martes, 77,7 kg"`.
- **Proof of Tendencia 7d.** Capture the chart and readout. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name phone-trend-7d --run <runId>`. Both `.aria.txt` and `.png` show the 7-day curve, `"Curva ilustrativa"`, and `"Martes"` / `"77,7 kg"`.

## Gotchas

- Inside the Teléfono, the `Foto del plato` button's accessible name is `"Foto del plato Estimar macros con tu foto"` (because it wraps both `<b>` and `<small>`), whereas the external flow pill's accessible name is `"Foto del plato"`. Similarly, the in-phone `Completar el día` button is `"Completar el día Armar prompt con lo que te queda (564 kcal)"`.
- The Teléfono's bottom navigation bar (`.cal-nav`) has `aria-hidden="true"` by design (accessible navigation goes through the `role="tablist"` tabs above the phone).
- Clicking an SVG trend circle directly requires `--selector '.cal-hit[data-day="Miércoles"]'` because `<circle class="cal-hit">` is not an interactive ARIA role; keyboard/screen-reader users use the `Elegí un día de la tendencia` button group.
- When the page language is `EN`, the external tab/pill/capability names change to English (`Today`, `Add`, `Foods`, `7-day trend`, `Spanish voice`, etc.), while the inside of `.cal-phone` stays in Spanish (`lang="es"`).
