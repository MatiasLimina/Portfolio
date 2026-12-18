# Concealment and Revelación

Concealment covers the page with the Evernight eclipse veil on Primera visita, unlocks the page via natural completion, `Skip` button, or `Escape`, persists `ml-revealed=1` so return visits skip it, respects `prefers-reduced-motion`, and omits `Repetir revelación` in production builds (ADR-0001).

## Sub-features

- `conceal-first-visit` shows the veil, marks `.page-inert-root` inert, focuses the Skip button, and traps `Tab` until Revelación finishes.
- `conceal-dismiss-escape` dismisses the veil immediately on `Escape`, writes `ml-revealed=1`, removes `inert`, and moves focus to `#main`.
- `conceal-dismiss-skip` dismisses the veil when clicking the Skip button (`Saltar Esc` / `Skip Esc`).
- `conceal-natural-finish` finishes automatically without user input and persists `ml-revealed=1`.
- `conceal-return-visit` skips the veil on subsequent visits while `ml-revealed=1` is stored, unless `?intro=1` is present; `?revealed=1` always skips the veil.
- `conceal-reduced-motion` runs as a gentle fade (`is-gentle`) and announces the reduced-motion notice in `#replay-note`.
- `conceal-replay-env-gate` omits `Repetir revelación` in production (`--mode preview`) and renders + replays it with focus restoration in development (`--mode dev`).

## How to get to it (user POV)

- Open `/` in a browser with no `ml-revealed` entry in `localStorage` (Primera visita).
- Dismiss with `Escape`, click the `Saltar` / `Skip` button, click the veil backdrop, or wait ~2.2s for Revelación to complete.
- Re-open `/` on a return visit (veil stays hidden), open `/?intro=1` to force the veil, or open `/?revealed=1` to bypass it.
- In development or Vercel preview builds only, click `Repetir revelación` (ES) / `Replay reveal` (EN) in the header.

## Driving it with control-portfolio

Preconditions:

- Production-parity run `<runId>` is healthy (`--mode preview`, `doctor` returned `ok: true`).
- For the `conceal-replay-env-gate` dev check, launch a separate `--mode dev` run `<devRunId>`.

- **Primera visita veil and inert lock.** Clear storage and open `/`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs open "/" --clear-storage --run <runId>`. The output reports `concealmentHidden: false`, `pageInert: true`, `hasReplayButton: false`, and `activeElement.id: "skip"`.
- **Proof of active veil.** Capture before dismissing. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name concealment-active --run <runId>`. The screenshot shows the Evernight veil and Skip button, and the ARIA snapshot includes the Skip button while the page content is inert.
- **Dismiss with Escape.** Press `Escape`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs press --key Escape --run <runId>`. `concealmentHidden` becomes `true`, `pageInert` becomes `false`, and `activeElement.id` is `"main"`.
- **Return visit skips veil.** Inspect storage and reload `/`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs open "/" --run <runId>`. `localStorage['ml-revealed']` is `"1"` and the reloaded page opens with `concealmentHidden: true` and `pageInert: false`.
- **Force Concealment and wait for natural finish.** Open `/?intro=1` and wait. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs open "/?intro=1" --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs wait-concealment --run <runId>`. `wait-concealment` returns `ok: true` with `concealmentHidden: true` and `mlRevealed: "1"`.
- **Reduced motion gentle fade.** Open `/?intro=1` with reduced motion emulated. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs open "/?intro=1" --reduced-motion --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. `htmlClasses` includes `"is-gentle"` (while active) and `concealment.replayNote` contains `"Movimiento reducido activo"` (wait-concealment finishes it cleanly). Reset media afterwards with `--no-reduced-motion`.
- **Dev-only Replay button (ADR-0001).** On a `--mode dev` run `<devRunId>`, open `/?revealed=1`, verify `hasReplayButton: true`, click `Repetir revelación` via `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Repetir revelación" --run <devRunId>`, then press `Escape` via `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs press --key Escape --run <devRunId>`. Focus returns to the `Repetir revelación` trigger button.
- **Proof after Revelación.** Capture the revealed page. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name concealment-revealed --run <runId>`. The screenshot and ARIA snapshot show `Matías Limina` and active navigation landmarks with zero `Repetir revelación` button in preview mode.

## Gotchas

- The veil finishes automatically via CSS animation end or a 2200ms safety timer. If `open "/"` takes slightly longer than 2s on a slow machine, the veil may finish before your next command; run `open "/?intro=1"` followed immediately by `press --key Escape` or `snapshot` to test dismissal deterministically.
- The Skip button's accessible name includes its `<kbd>` text (`"Saltar Esc"` in ES, `"Skip Esc"` in EN), not just `"Saltar"`.
- `vite preview` runs with `__BUILD_MODE__ = "production"`, so `Repetir revelación` MUST be absent there; finding it in `preview` mode is an ADR-0001 regression.
- Remember to pass `--no-reduced-motion` on the next `open` after testing `--reduced-motion`, because CDP media emulation persists on the tab until cleared.
