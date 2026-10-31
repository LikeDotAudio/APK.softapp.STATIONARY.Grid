# STATIONARY.Grid architecture

## Using it

The folder's `display.json` declares the tile: id `Stationary_Grid`, *Grid Paper*, 📏, group
Utilities, subGroup Stationery, `kind: "web"`, `class: "artifact"`,
`app: APK:Softapps/STATIONARY/STATIONARY.Grid/index.html`. WEB.OsApi's `project_apps()` reads it
(`read_app_manifest`/`place_app` in `PODS/POD.THIN/WEB.OsApi/SRC/server.py`) and the entry becomes
`declared: true`. It names no `stage`: stationery is not a step of the work-order pipeline, and
`stage_key` would find no number in "Stationery". No `topic` either; the page is off the bus.

To open it on its own, browse to `/APK:Softapps/STATIONARY/STATIONARY.Grid/index.html` on
web-static or on the Storage-Portal at :8080, or open `index.html` straight from a checkout. Print
it with the "Print / PDF" button at 100 % scale; it needs nothing beside it.

## Parts

| Part | File | What it holds |
| :-- | :-- | :-- |
| Readme | `README.md` | What it is and the links to this wiki. |
| Manifest | `display.json` | The launcher tile (see above). |
| Page | `index.html` | Control bar, the A4 sheet, the page's CSS and its DOM script. |
| Chrome colours | `index.html` `:root` + `/FrontEnd/shared/apk-palette.css` | `--desk`, `--bar-*`, `--danger`: the control bar and row handles by role, each reading the house palette's `--surface`, `--surface-raised`, `--text`, `--border`, `--accent*`, `--on-accent` with a literal fallback for a page opened from disk. The sheet is paper and ink and never themed. |
| Sheet and print CSS | `index.html` | `@page` A4, the 210 × 297 mm sheet, the print rules. |
| Controls | `index.html` | Layout, top and bottom pattern, thickness (mm), opacity, colour, Add Segment Row, Print. |
| Patterns | `pattern.js` | `hexToRgba`, `getPatternCSS` (CSS gradients and one SVG data URI, all lengths in mm), `applyPattern` (the one place a pane gets image, size and position), `snapMm`. Classic script in the page, CommonJS under Node. |
| Redraw | `index.html` | `updateStationary`: builds one pane or two through `applyPattern`, keeps the segment rows. |
| Segment rows | `index.html` | `createSegmentBlock` (5 × 10 mm digit), `addSegmentRow`, `initResize`, `makeDraggable` (5 mm snap from the drag's start). |
| Tests | `test/pattern.test.js` | `node --test`: each pattern, the snap, the full and split apply step against a fake DOM, the manifest. |

## Data flow

1. **Load.** `window.onload` runs `updateStationary` (`index.html:472`) with the default controls:
   full page, checkered, 0.15 mm, 40 %, `#888888`.
2. **Draw.** The colour and opacity become one `rgba()` (`hexToRgba`, `index.html:266`). Each pane
   gets that pattern as a CSS background — image, size and position — sized in millimetres.
3. **Add rows.** "+ Add Segment Row" places a row of six seven-segment outlines on the sheet.
   A digit is 5 × 10 mm with a 5 mm gap, one per 10 mm cell. Dragging the body moves the row on
   a 5 mm snap measured from where the drag began; dragging its right handle adds or removes one
   digit per 30 px of mouse travel.
4. **Print.** "Print / PDF" calls `window.print()`; the print CSS hides the controls and the row
   chrome and keeps the sheet at A4.
5. **Publish.** Nothing. It reads no topic, calls no endpoint and stores nothing; a reload starts
   from the defaults.
