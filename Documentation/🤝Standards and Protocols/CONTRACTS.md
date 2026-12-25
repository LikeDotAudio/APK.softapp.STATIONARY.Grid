# Contracts: STATIONARY.Grid

## Launcher manifest (`display.json`)

`id` `Stationary_Grid`, `name` `Grid Paper`, `icon`, `group` `Utilities`, `subGroup` `Stationery`, `kind` `web`, `class` `artifact`, `app` `APK:Softapps/STATIONARY/STATIONARY.Grid/index.html`, `description`, `autostart` `false`. Read by WEB.OsApi (`PODS/POD.THIN/WEB.OsApi/SRC/osapi/apps.py:83`, `:118`). No `topic`.

## Softapp SDK `describe()` (`index.html:444`)

| Kind | Entries |
|---|---|
| inputs | Sheet settings from the controls bar |
| outputs | Printed sheet / PDF through the browser print dialog |
| controls | Layout; Top and Bottom Style; Thickness and Opacity; Color; + Add Segment Row; Segment row drag and resize; Print / PDF |
| problems | `unsupported_browser`, `script_error` (codes from `contracts/problems/problems.json`) |

The SDK draws the `?` help button (F1) from this.

## Module `pattern.js` (`window.*` in the page, CommonJS under Node)

| Export | Contract | Line |
|---|---|---|
| `hexToRgba(hex, opacityPercent)` | `#rgb` or `#rrggbb` to `rgba()` | 15 |
| `getPatternCSS(type, colorRgba, thicknessMm)` | `{bg, size, pos}` for `grid1mm`, `grid10mm`, `isometric`, `checkered`, `handwriting`; `none` for other names | 29 |
| `applyPattern(pane, style)` | sets image, size and position; returns the pane | 68 |
| `SNAP_MM` = 5, `PX_PER_MM` = 96/25.4, `snapMm(px)` | screen pixels to the 5 mm snap | 77-82 |

## Page and print contract (`index.html`)

- `@page { size: A4; margin: 0 }`, sheet 210 × 297 mm with a 10 mm padding (`:9`).
- Print hides `.controls`, the SDK's help and problem cards and the row handles.
- A digit block is 5 × 10 mm with a 5 mm gap; a new row holds six and starts at 10 mm, 10 mm.
- A horizontal drag of more than 30 px adds or removes one digit; at least one stays.

## Shared files

- `/FrontEnd/shared/apk-palette.css` (screen chrome only, with literal fallbacks).
- `vendor/apk-contracts/apk-contracts.global.js`, `vendor/apk-softapp/apk-softapp.js`: generated copies; edit the source in the monorepo, not here.

## Commands

`node --test` (Node 18+): 16 cases — colour conversion, every pattern, the snap, the split apply step on a fake DOM, manifest and palette wiring.

## Units and standards

ISO 216 A4; millimetres throughout; CSS pixel = 1/96 inch.

## Page elements and styling contract

| Name | Use | Kept by |
|---|---|---|
| `#layoutMode` (`full`, `split`), `#patternTop`, `#patternBottom` (`checkered`, `grid10mm`, `grid1mm`, `isometric`, `handwriting`) | layout and pattern | `index.html:240-265` |
| `#lineThickness` 0.05-0.5 step 0.05, default 0.15; `#lineOpacity` 10-100 step 5, default 40; `#lineColor`, default `#888888` | line settings | `index.html:270-280` |
| `#thicknessVal`, `#opacityVal`, `#bottomPatternGroup`, `#paperPage` | read and written by `updateStationary()` | `index.html:294-305` |
| CSS property `--seg-color` | colour of one digit block, set when the block is made | `index.html:194-200`, `:344` |
| Global functions `updateStationary`, `addSegmentRow` | called from the `on...` attributes; `test/pattern.test.js` calls `updateStationary` | `index.html:294`, `:357` |

Segment rows stay on the sheet when the layout or a pattern changes (`index.html:307`, `:338`). A new colour changes the lines at once; digit rows already placed keep their colour. Nothing is stored: a reload clears the sheet.

## Audit coverage

Line-by-line audit, 2026-12-24.

Files read: `index.html`, `pattern.js`, `test/pattern.test.js`, `display.json`, `README.md`.

First-party files not read: none. The `vendor/` copies (generated or third-party code): `vendor/apk-contracts/`, `vendor/apk-softapp/` were not read, so the SDK behaviour named above is not audited here. Other `Documentation/` pages are not part of this audit.
