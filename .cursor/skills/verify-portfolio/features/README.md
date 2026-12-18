# Portfolio verification map

This directory is the maintained source for verifying the user-facing behavior of Matías Limina's bilingual Evernight portfolio (`matias-limina-portfolio`). Read this index before driving the app, then follow the matching feature file as the recipe.

## Baseline preconditions

- Build (`npm run build`) and start an isolated daemon instance with `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs serve --run <runId> --mode preview` (or `--mode dev` when verifying the development-only `Repetir revelación` control), waiting for `VERIFY_PORTFOLIO_READY`.
- Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs doctor --run <runId>` and confirm `ok: true`, matching `gitSha`, `httpRootOk: true`, `cvPdfOk: true`, and `cdpOk: true`.
- Start from `/?revealed=1` unless the feature specifically tests `Primera visita` or `Concealment`.
- Never drive an instance that was not started by this verification run.

## Driving conventions

- Prefer ARIA roles and accessible names via `control-portfolio.mjs click --role <role> --name <name>`. Use `--selector` only for non-interactive SVG hit circles (such as `.cal-hit[data-day="..."]`).
- Treat every command as literal; keep quoted accessible names and flags unchanged.
- Do not bypass user flows with internal React setters or manual `localStorage.setItem` unless resetting state via `open --clear-storage` as an explicit precondition.
- Run `control-portfolio.mjs cleanup --run <runId>` after every run (including failed runs). Cleanup removes the server, browser, and disposable profile, and preserves proof artifacts in `<evidenceDir>`.

## Proof and skip reporting

- Capture both the user action and the resulting state (`snapshot --name <step>` + `inspect` / `check-asset` output), not only the final screen.
- UI proof includes `.aria.txt`, `.png`, and `.meta.json` with `Matías Limina` and the target feature visible.
- Side-effect proof verifies `localStorage` (`ml-lang`, `ml-revealed`), `<html lang>`, `<meta>` OG/Twitter tags, real clipboard contents, or HTTP `200` + binary magic bytes (`%PDF-`, `PNG`) as appropriate.
- In `preview` mode, ignore only `/_vercel/insights/` 404s marked `expectedLocalVercelAnalytics: true`; any other HTTP `>= 400`, console error, or page exception fails the run.
- Report an unreachable path with the attempted command and unmet precondition. Do not claim a skipped entry point was verified through another path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing user-visible behavior, followed by exactly four H2 sections in this order:

1. `Sub-features` — short IDs with one line per behavior.
2. `How to get to it (user POV)` — every user entry point.
3. `Driving it with control-portfolio` — `Preconditions:` followed by labeled bullets pairing each action with an exact command and observable result.
4. `Gotchas` — traps that can waste or invalidate a verification run.

## Features

- [Concealment and Revelación](./concealment.md) covers Primera visita, Skip button and `Escape`, natural Revelación persistence (`ml-revealed=1`), `?intro=1` / `?revealed=1` overrides, reduced motion, and ADR-0001 production vs dev behavior for `Repetir revelación`.
- [Bilingual switcher and metadata](./language-switcher.md) covers `ES`/`EN` toggling, `ml-lang` persistence across reloads, `?lang=en` query precedence, live OG/Twitter meta sync, static `/en.html`, and keeping the interactive Teléfono UI in Spanish.
- [Interactive App Calorías Teléfono](./app-calorias-phone.md) covers the 4 tabs with keyboard roving, the 4 Agregar sub-flows from both external pills and in-phone controls, capability button synchronization, and the interactive 7-day weight trend.
- [Contact, clipboard, and CV público](./contact-and-cv.md) covers copying `matiaslimina@gmail.com` from Hero and Contact with live announcements, downloading valid `/Matias-Limina-CV.pdf`, and verifying outbound links.
- [Section navigation and ADR-0002 invariants](./navigation-and-content.md) covers skiplink and header section anchors, the visible "Cómo está hecha" band, mstack/Projects/Capabilities landmarks, and ADR-0002 guardrails (no private App Calorías repo link, no phone number).
