# Contact, clipboard, and CV público

Recruiters can copy `matiaslimina@gmail.com` to the clipboard from either the Hero or the Contact section with visual and screen-reader feedback, download the valid public CV PDF (`/Matias-Limina-CV.pdf`), or follow verified external links to App Calorías, GitHub, and LinkedIn.

## Sub-features

- `contact-copy-hero` copies `matiaslimina@gmail.com` from the Hero button, displays `.copy-note` in Hero, and announces `"Email copiado al portapapeles"` (ES) / `"Email copied to the clipboard"` (EN) in `#copy-status`.
- `contact-copy-section` copies `matiaslimina@gmail.com` from the Contact section button with scoped `.copy-note` feedback.
- `contact-cv-download` links to `/Matias-Limina-CV.pdf` with `download="Matias-Limina-CV.pdf"` and serves a valid non-empty PDF (`%PDF-`).
- `contact-outbound-links` exposes `mailto:matiaslimina@gmail.com`, App Calorías live, GitHub, and LinkedIn with `target="_blank"` and `rel="noopener noreferrer"`.

## How to get to it (user POV)

- In the Hero section (`#top`), click `Copiar email` / `Copy email`, `Descargar CV (inglés)` / `Download CV`, `matiaslimina@gmail.com`, or the primary links.
- Scroll to `#contacto` (or click `Contacto` / `Contact` in the header) and use the Contact section's `Copiar email`, `Descargar CV (inglés)`, email link, or external links.

## Driving it with control-portfolio

Preconditions:

- Run `<runId>` is healthy (`doctor` returned `ok: true`) and opened on `/?revealed=1` in Spanish (`ES`).
- Clipboard permissions were granted on `launch` for the local origin.

- **Copy email from Hero.** Click the first `Copiar email` button (`--nth 0`) and immediately inspect. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Copiar email" --nth 0 --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. `contact.clipboard` equals `"matiaslimina@gmail.com"`, `contact.copyStatusLive` equals `"Email copiado al portapapeles"`, and `contact.visibleCopyNotes` contains `"Email copiado al portapapeles"`.
- **Proof of Hero copy feedback.** Capture immediately (within 3.2s of click) or re-click before snapshotting. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Copiar email" --nth 0 --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name contact-copy-hero --run <runId>`. Both `.aria.txt` and `.png` show `"Email copiado al portapapeles"`.
- **Copy email from Contact section.** Click the second `Copiar email` button (`--nth 1`) and inspect. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role button --name "Copiar email" --nth 1 --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. `contact.clipboard` equals `"matiaslimina@gmail.com"` and `contact.visibleCopyNotes` has one entry (`"Email copiado al portapapeles"`).
- **Verify public CV PDF asset.** Check the served binary directly. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs check-asset /Matias-Limina-CV.pdf --run <runId>`. `status` is `200`, `contentType` includes `"application/pdf"`, `isPdf` is `true`, and `bytes > 0`.
- **Proof of Contact section.** Snapshot `#contacto` after clicking the Contact copy button. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name contact-section --run <runId>`. The screenshot shows `Contacto`, `matiaslimina@gmail.com`, `Copiar email`, `Descargar CV (inglés)`, and the `Night Vanilla` threshold above the section.

## Gotchas

- Copy confirmation auto-clears after `3200ms` (success) or `6000ms` (failure). Run `inspect` or `snapshot` immediately after clicking `Copiar email`, or click again right before capturing proof.
- There are two buttons named `"Copiar email"` (`"Copy email"` in EN) on the page: `--nth 0` is in Hero and `--nth 1` is in Contact. Always pass `--nth` so the proof explicitly targets the intended entry point.
- Do not click out to external live URLs (`app-calorias-personal.vercel.app`, `github.com`, `linkedin.com`) during automated verification; verify their links in the ARIA snapshot and DOM attributes instead.
