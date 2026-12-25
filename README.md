# STATIONARY.Grid

Printable A4 stationery for `APK.audio`. One page in the browser draws a checkered, 10 mm grid,
1 mm grid, isometric or handwriting-lined sheet, whole or split in two halves, with adjustable
line colour, thickness and opacity, and optional draggable rows of blank seven-segment digits.
Everything on the sheet is in millimetres. Open `index.html` and press "Print / PDF". The
launcher files it from `display.json` as Utilities → Stationery → *Grid Paper*.

- `index.html` — the page; `pattern.js` — the patterns and the mm snap, pure functions.
- Test: `node --test` in this folder (Node 18+, no dependencies) — every pattern, the split
  layout's apply step and the manifest.

- [Principles](Documentation/🏛Philosophy/PRINCIPLES.md) — what it keeps, and where it falls short of what it claims.
- [Architecture](Documentation/🧩Manual and Artifacts/ARCHITECTURE.md) — how it is launched, its parts, and its data flow.
- [Delivery](Documentation/🌍Publishing/DELIVERY.md) — which image carries it and where it lands.

Remote: https://github.com/LikeDotAudio/APK.softapp.STATIONARY.Grid

- [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) — operate the page (Simplified Technical English), with screenshot.
- [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) — every interface the code keeps.
- [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) — the voice of the code.
- [Ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md) — design directions.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 3/3 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
