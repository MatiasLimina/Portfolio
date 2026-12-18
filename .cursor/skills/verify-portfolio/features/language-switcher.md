# Bilingual switcher and metadata

The portfolio supports full Spanish (default) and English translations via the header `ES` / `EN` controls and `?lang=en` / `/en.html`, persisting manual choice in `localStorage` (`ml-lang`), updating `<html lang>` and Open Graph/Twitter metadata live, and keeping the interactive Teléfono UI in Spanish.

## Sub-features

- `lang-toggle-en` switches all page copy, navigation, headings, `<html lang>`, and OG/Twitter metadata from Spanish to English.
- `lang-persist-reload` saves `ml-lang` in `localStorage` so a reload preserves the chosen language and overrides `?lang=` query parameters.
- `lang-query-default` opens in English on a fresh visit (`localStorage` empty) when `?lang=en` is present.
- `lang-static-en-html` serves `/en.html` with static English `<html lang="en">`, `og:locale="en_US"`, `og:image="/og-en.png"`, and English `<noscript>` fallback.
- `lang-phone-stays-es` keeps the internal App Calorías Teléfono UI in Spanish (`lang="es"`) while translating its external controls and caption to English.

## How to get to it (user POV)

- Click `EN` or `ES` in the header language toggle group (`Idioma` / `Language`).
- Visit `/?lang=en` or `/en.html` in a fresh browser session.
- Reload the page after toggling the language to confirm persistence.

## Driving it with control-portfolio

Preconditions:

- Run `<runId>` is healthy (`--mode preview`, `doctor` returned `ok: true`, launched with default `--lang es`).

- **Baseline Spanish state.** Open `/?revealed=1` with clean storage. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs open "/?revealed=1" --clear-storage --run <runId>` and `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. `htmlLang` is `"es"`, `meta.ogLocale` is `"es_AR"`, `meta.ogImage` ends with `"/og-es.png"`, and `localStorage['ml-lang']` is `null`.
- **Switch to English.** Click `EN`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "EN" --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. Button `EN` reports `ariaPressed: "true"`, `htmlLang` is `"en"`, `localStorage['ml-lang']` is `"en"`, `meta.ogLocale` is `"en_US"`, `meta.ogImage` ends with `"/og-en.png"`, `phone.activeTabLabel` is `"Today"`, and `phone.phoneLangAttr` remains `"es"`.
- **Proof in English.** Capture the translated state. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name lang-en --run <runId>`. The ARIA snapshot shows English headings (`Projects`, `Capabilities`, `Contact`) and English phone tabs (`Today`, `Add`, `Foods`, `7-day trend`).
- **Persistence beats query param.** Navigate to `/?lang=es&revealed=1` without clearing storage. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs open "/?lang=es&revealed=1" --run <runId>`. `htmlLang` remains `"en"` because stored manual choice `ml-lang="en"` takes precedence over `?lang=es`.
- **Query param on clean visit.** Clear storage and open `/?lang=en&revealed=1`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs open "/?lang=en&revealed=1" --clear-storage --run <runId>`. `htmlLang` resolves to `"en"` even with `localStorage['ml-lang']` equal to `null`.
- **Static English HTML entrypoint.** Check `/en.html` directly over HTTP. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs check-asset /en.html --run <runId>`. `status` is `200`, `html.lang` is `"en"`, `html.ogLocale` is `"en_US"`, `html.ogImage` is `"/og-en.png"`, and `html.hasNoscriptFallback` is `true`.
- **Switch back to Spanish.** Click `ES`. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "ES" --run <runId>` and `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name lang-es-restored --run <runId>`. `htmlLang` returns to `"es"` and `localStorage['ml-lang']` is `"es"`.

## Gotchas

- `vite preview` does not run Vercel's `vercel.json` rewrite from `/?lang=en` to `/en.html`. Locally, `/?lang=en` is handled client-side by `LanguageContext`, while static crawler HTML must be verified directly at `/en.html` with `check-asset /en.html`.
- If the browser was launched with `--lang en`, `navigator.language` defaults a clean `/` visit to English. Launch with default `--lang es` when verifying Spanish default resolution.
- Switching language clears any active email copy feedback and `#trend-readout` / `#replay-note` announcements by design.
