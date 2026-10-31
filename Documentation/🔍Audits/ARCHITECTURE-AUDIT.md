# 🔍 Architecture audit — STATIONARY.Grid (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
Printable A4 stationery: one sheet with a grid, isometric or lined pattern, plus draggable rows of blank seven-segment digits, printed to paper or PDF. One static page, [`index.html`](../../index.html), its pattern module [`pattern.js`](../../pattern.js) and a launcher manifest [`display.json`](../../display.json). There is no build, no dependencies and no network traffic. I read the whole repository (13 tracked files).

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| WEB.OsApi project-app walker | reads [`display.json`](../../display.json) (`read_app_manifest`/`place_app`) | Conformist (declared manifest) |
| WEB.Frontend-Assets image | the whole `Softapps/` tree is copied to `/srv/www/Softapps` and served at `/APK:Softapps/STATIONARY/STATIONARY.Grid/index.html` | Customer–Supplier (static file) |
| Storage-Portal :8080 | proxies `/APK:Softapps/` to web-static | none of its own |
| MQTT bus, other repos | none: no topic, no fetch, no import | — |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | Fully self-contained: no relative paths out of the repo, no shared state, no bus. |
| Boundary Integrity | 3 | No third-party libraries or external APIs. The only "vendor" surface is the browser's `window.print()`. |
| Duplication Control | 2 | No duplicated business rule. The control-bar styling and colour handling (`hexToRgba`) are written from scratch instead of using the shared Frontend-Assets theme tokens, so the page looks unlike the rest of the OS. |
| Testing & Contracts | 3 | `node --test` covers every pattern, the full and split apply step and the manifest (the split-layout bug is fixed and pinned). |
| Change management | 2 | `display.json` declares the tile; no version or CHANGELOG beyond git, which is the house norm for a static softapp. |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good: nothing to break.** Markup, style and DOM script are in `index.html`; the pure pattern functions are in `pattern.js` beside it. The page makes no request and stores nothing (the only network-looking string is the SVG XML namespace inside a data URI in `pattern.js`). It meets the coupling and boundary standard by having no dependencies at all.
2. **Good: the sheet is in millimetres.** `@page { size: A4; margin: 0 }`, every pattern pitch and line width in `getPatternCSS` ([`pattern.js`](../../pattern.js)), the digits and the drag snap are in `mm`, as the house rule for drawings requires.
3. **Own UI styling.** The control bar's colours, radii and fonts are literals (`index.html:20-70`), not the shared Frontend-Assets/OS theme. This is a small duplication of the house look, not of any business rule.
