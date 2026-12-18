---
name: verify-portfolio
description: "Drive and prove user-facing behavior of Matías Limina's bilingual Evernight portfolio web UI (React 19 + Vite 6 static site) in headless Edge/Chrome via CDP, capturing ARIA snapshots, screenshots, and side-effect checks. Reach for this skill before opening a PR or claiming any UI, i18n, Concealment, interactive Teléfono, contact/CV público, or ADR-0001/0002 behavior works."
---

# Verify Portfolio (`matias-limina-portfolio`)

This skill drives the real Portfolio web UI in an isolated headless Chromium (Edge/Chrome) instance connected over Chrome DevTools Protocol (CDP), against a locally launched Vite server bound to `127.0.0.1`. There is no backend, database, or authentication: all content is static TypeScript and client-side persistence lives in `localStorage` (`ml-lang`, `ml-revealed`).

Read [features/README.md](./features/README.md) before driving a feature, then follow the matching feature recipe.

## Surface & Isolation

- **Primary surface:** Web UI (`index.html` for Spanish, `en.html` for English static social tags, static assets under `public/` including `/Matias-Limina-CV.pdf`, `/og-es.png`, `/og-en.png`).
- **Build modes:**
  - `preview` (default): runs `npm run build` (`tsc -b && vitest run --project node src/__tests__/i18n.test.ts && vite build`) and serves `dist/` with `vite preview` (`__BUILD_MODE__ === 'production'`). Use this for production-parity verification, including ADR-0001 (absence of `Repetir revelación`) and compiled `dist/en.html`.
  - `dev`: serves Vite dev server (`__BUILD_MODE__ === 'development'`), which mounts the development-only `Repetir revelación` / `Replay reveal` button in the header.
- **Isolation:** Multiple runs can execute side by side without interfering. Each `launch` picks free ephemeral ports on `127.0.0.1` (unless `--port` / `--cdp-port` are passed), creates a unique run ID, uses a disposable `--user-data-dir` under `<os.tmpdir()>/verify-portfolio-runs/<runId>/profile`, and stores proof artifacts separately under `<os.tmpdir()>/verify-portfolio-evidence/<runId>/`. Never drive a server or browser not started by this verification run.

## Helper

All commands use the executable zero-dependency Node 24+ helper:

```text
node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs <subcommand> [options]
```

Pass `--run <id>` on every command when running multiple instances concurrently; if omitted, the helper targets the latest active run recorded in `<os.tmpdir()>/verify-portfolio-runs/latest.txt`. Set `VERIFY_BROWSER_PATH` if Edge/Chrome is installed outside standard Windows/macOS/Linux locations.

## Launch

Use `serve` as a background/daemon command (`IsDaemon: true` in Antigravity/T3 Code, `run_in_background: true` in Claude Code, or a second terminal tab). Running `serve` in the foreground of a background task keeps its process tree alive across separate shell calls even on Windows harnesses that attach a kill-on-exit Job Object to each command. (`launch` also exists for detached startup in plain interactive shells without Job-Object teardown.)

1. **Production-parity launch (default):** build `dist/` first, then start `serve --mode preview`:

```powershell
npm run build
node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs serve --run <runId> --mode preview
```

2. **Development launch (needed only to verify `Repetir revelación` / `Replay reveal`):**

```powershell
node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs serve --run <runId> --mode dev
```

Optional flags: `--build` (run `npm run build` inside `serve` before starting), `--port <n>`, `--cdp-port <n>`, `--lang es|en` (browser locale, default `es`), `--viewport 1440x900` (e.g. `390x844` for mobile), `--reduced-motion`, `--out <evidenceDir>`.

**Ready condition:** `serve` does not emit its ready line until HTTP `GET /` returns `200` containing `Matías Limina`, CDP `/json/version` responds, clipboard permissions are granted for the local origin, and `state.json` is written. Wait for the stdout line starting with `VERIFY_PORTFOLIO_READY {...}` (which prints `runId`, `url`, `supervisorPid`, `serverPid`, `browserPid`, `evidenceDir`, and `gitSha`).

## Doctor

Run this read-only check before your first drive and whenever anything looks off:

```powershell
node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs doctor --run <runId>
```

Doctor passes (`ok: true`, exit `0`) only when:
- Both `serverPid` and `browserPid` recorded for `<runId>` are alive.
- `GET <url>/` returns `200` with the Portfolio HTML.
- `HEAD <url>/Matias-Limina-CV.pdf` returns `200` with `application/pdf`.
- CDP `/json/version` responds and the controlled page is reachable.
- Current `git rev-parse --short HEAD` matches the `gitSha` captured at launch.

If doctor fails because code changed after launch, run `cleanup` and `launch` again.

## Drive

Always prefer accessible roles and names from Chromium's real accessibility tree over CSS selectors or coordinates.

- **Navigate:**
  ```powershell
  node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs open "/?revealed=1" --run <runId>
  ```
  Use `--clear-storage` to reset `localStorage` (`ml-lang`, `ml-revealed`) for a clean Primera visita, and `--reduced-motion` / `--no-reduced-motion` to toggle `prefers-reduced-motion`.
- **Click by ARIA role and accessible name:**
  ```powershell
  node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "EN" --run <runId>
  ```
  Use `--nth <0-based>` when two buttons share the same accessible name (for example `Copiar email`: `--nth 0` is Hero, `--nth 1` is Contact). Use `--contains` for partial name matching, or `--selector <css>` only for non-interactive SVG hit targets such as `.cal-hit[data-day="Miércoles"]`.
- **Keyboard interaction:**
  ```powershell
  node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs press --key Escape --run <runId>
  ```
  Supported keys: `Escape`, `Tab`, `Enter`, `Space`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`.
- **Wait for Concealment to finish naturally (no blind sleeps):**
  ```powershell
  node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs wait-concealment --run <runId>
  ```
- **Inspect DOM, storage, metadata, clipboard, and ADR-0002 invariants:**
  ```powershell
  node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>
  ```
- **Verify static assets and HTML entrypoints over HTTP:**
  ```powershell
  node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs check-asset /Matias-Limina-CV.pdf --run <runId>
  node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs check-asset /en.html --run <runId>
  ```

## Evidence

Capture proof at key transitions (action + resulting state, not only the final screen):

```powershell
node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name <feature-step> --run <runId>
```

Add `--full-page` when full-document visual proof is needed.

Each `snapshot` writes three files into `<evidenceDir>` (`<os.tmpdir()>/verify-portfolio-evidence/<runId>/` by default, outside the git working tree):
- `<label>.aria.txt` — rendered ARIA tree from CDP `Accessibility.getFullAXTree`
- `<label>.png` — real browser PNG screenshot
- `<label>.meta.json` — URL, build mode, `gitSha`, `<html lang>`, `localStorage`, and runtime diagnostics (`consoleErrors`, `pageExceptions`, `failedResponses`)

**Proof standards:**
- Exercise the real user path (real mouse click / key press / navigation), never internal React setters or manual `localStorage.setItem` shortcuts unless documenting a precondition.
- Verify side effects alongside visible UI: `localStorage` (`ml-lang`, `ml-revealed`), `<html lang>`, `<meta>` OG/Twitter tags, real clipboard contents via `inspect`, and HTTP `200` + `%PDF-` magic bytes via `check-asset`.
- In `preview` mode (`__BUILD_MODE__ === 'production'`), `@vercel/analytics` requests `/_vercel/insights/script.js` which returns `404` on local `vite preview` because Vercel's edge runtime is absent; `diagnostics.failedResponses` flags this as `expectedLocalVercelAnalytics: true`. Any other `>= 400` response, console error, or page exception fails the proof.
- No mocks are needed because the app has no backend; do not click out to external live URLs (`app-calorias-personal.vercel.app`, `github.com`, `linkedin.com`) to mutate or depend on external networks — verify their `href`, `target="_blank"`, and `rel="noopener noreferrer"` locally.

## Cleanup

Always tear down after both passing and failed runs:

```powershell
node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs cleanup --run <runId>
```

Cleanup:
- Signals `serve` via `stop.flag` and kills **only** the exact `browserPid`, `serverPid`, and `supervisorPid` recorded in `state.json` (never kills `msedge.exe`, `chrome.exe`, or `node.exe` by process name).
- Deletes `<os.tmpdir()>/verify-portfolio-runs/<runId>/` (disposable browser profile, logs, `state.json`).
- **Never deletes `<evidenceDir>`** and prints `evidencePreserved: true` plus the list of surviving artifact files. Confirm those files exist on disk after cleanup.

## Automated Smoke E2E (`npm run test:e2e`)

For a full one-shot smoke run covering the five critical Portfolio flows (Concealment + ADR-0001, ES/EN + `/en.html`, interactive Teléfono, email clipboard + `/Matias-Limina-CV.pdf`, and ADR-0002 + OG PNGs + zero runtime errors) with automatic `finally` teardown:

```powershell
npm run test:e2e
```

Optional flags and environment variables:
- `--skip-build`: reuse an already compiled `dist/` directory (fails clearly if `dist/index.html` or `dist/en.html` is missing).
- `--out <dir>` or `VERIFY_EVIDENCE_DIR`: override the evidence output directory (defaults to `<os.tmpdir()>/verify-portfolio-evidence/<runId>` outside the git working tree).
- `VERIFY_BROWSER_PATH`: explicit Edge/Chrome/Chromium executable override (otherwise auto-detected on Windows, macOS, and Linux).
