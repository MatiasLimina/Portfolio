# Section navigation and ADR-0002 invariants

The page exposes keyboard-accessible skiplink and header navigation across all five chapters (`App Calorías`, `mstack`, `Proyectos`, `Capacidades`, `Contacto`), renders the "Cómo está hecha" architecture and test evidence without hidden tabs, and enforces ADR-0002 (no private App Calorías repo link and no phone number anywhere on the page).

## Sub-features

- `nav-skiplink` provides a `Saltar al contenido` / `Skip to content` anchor targeting `#main`.
- `nav-header-anchors` links in exact order to `#calorias`, `#mstack`, `#proyectos`, `#capacidades`, and `#contacto`.
- `content-how-its-made` renders the "Cómo está hecha" band (local-first SVG architecture diagram, ADRs 0001/0002/0004/0007, 49-star TestSky, and 4 verification layers) immediately without toggling tabs.
- `content-mstack-and-projects` renders `mstack` (with 5-phase orbit, 4-tier governance scale, and public repo link), `Proyectos` (StickerCreator, Dental Appointment System, Full-Stack Web Bookstore, and brief Taller Mecánico line), and `Capacidades` + `Formación`.
- `content-adr-0002` guarantees zero links to any private App Calorías GitHub repo and zero phone numbers rendered on the page.

## How to get to it (user POV)

- Press `Tab` after opening the page to reveal `Saltar al contenido` / `Skip to content`.
- Click any link in the header `Secciones` / `Sections` navigation bar (`App Calorías`, `mstack`, `Proyectos`, `Capacidades`, `Contacto`).
- Click `Construida con mstack` / `Built with mstack` at the bottom of the App Calorías section to jump to `#mstack`.
- Scroll through all chapters and verify rendered sections and links.

## Driving it with control-portfolio

Preconditions:

- Run `<runId>` is healthy (`doctor` returned `ok: true`) and opened on `/?revealed=1` in Spanish (`ES`).

- **Header navigation jump to mstack.** Click `mstack` in the header navigation. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role link --name "mstack" --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. `href` ends with `#mstack`.
- **Header navigation jump to Proyectos and Capacidades.** Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role link --name "Proyectos" --run <runId>` then `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role link --name "Capacidades" --run <runId>`. Each click updates the hash to `#proyectos` and `#capacidades`.
- **Cross-section link from App Calorías to mstack.** Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs click --role link --name "Construida con mstack" --run <runId>` and `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>`. `href` ends with `#mstack`.
- **Verify ADR-0002 invariants and OG images.** Check `adr0002Check` from `inspect` and verify static social assets:
  1. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs inspect --run <runId>` — `adr0002Check.linksToPrivateAppCaloriasRepo` is `[]` and `adr0002Check.hasPhoneNumberPattern` is `false`.
  2. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs check-asset /og-es.png --run <runId>` — `status: 200`, `isPng: true`.
  3. `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs check-asset /og-en.png --run <runId>` — `status: 200`, `isPng: true`.
- **Full-page visual and ARIA proof.** Capture the full document. Run `node .cursor/skills/verify-portfolio/scripts/control-portfolio.mjs snapshot --name full-page-es --full-page --run <runId>`. The ARIA snapshot includes all five chapter headings (`App Calorías`, `mstack`, `Proyectos`, `Capacidades`, `Contacto`), `"Cómo está hecha"`, `"Diagrama de arquitectura local-first de App Calorías"`, and zero private App Calorías repo links.

## Gotchas

- Secondary project repo links include screen-reader-only suffixes (e.g., `"Ver repositorio StickerCreator (abre en una pestaña nueva)"` in ES) so every repo link has a distinct accessible name.
- `Night Vanilla` thresholds (`<NightVanillaThreshold />`) and the Hero starfield are strictly decorative (`aria-hidden="true"`); verify them visually in screenshots rather than expecting them in the ARIA snapshot.
- In narrow mobile viewports (`--viewport 390x844`), the `Replay` button label in dev mode is visually hidden via CSS (`hideLabelOnMobile`), though its accessible name remains intact.
