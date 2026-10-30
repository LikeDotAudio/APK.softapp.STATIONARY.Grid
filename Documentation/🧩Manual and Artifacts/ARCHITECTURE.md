# STATIONARY.Grid architecture

## Using it

The folder has no `display.json`. WEB.OsApi's `project_apps()` walks the repository
(`PODS/POD.THIN/WEB.OsApi/SRC/server.py:3924`) and, finding `index.html` as an entry marker
(`server.py:3815`), lists the folder as an undeclared `web` project app named "STATIONARY.Grid"
with the 🌐 icon and no stage. The node's URL is
`/repo/PODS/POD.THIN/Softapps/STATIONARY/STATIONARY.Grid/index.html` (`server.py:3838`); the Launch
Pad mounts it in an iframe (`PODS/POD.THIN/OS/Apps/Project/mount-project-app/mount-project-app.js:18`).
There is no `app` or `route` key.

To open it on its own, browse to `/APK:Softapps/STATIONARY/STATIONARY.Grid/index.html` on
web-static or on the Storage-Portal at :8080, or open `index.html` straight from a checkout. Print
it with the "Print / PDF" button at 100 % scale; it needs nothing beside it.

## Parts

| Part | File | What it holds |
| :-- | :-- | :-- |
| Readme | `README.md` | What it is and the links to this wiki. |
| Page | `index.html` | Control bar, the A4 sheet, all CSS and JS inline. |
| Sheet and print CSS | `index.html:7` | `@page` A4, the 210 × 297 mm sheet, the print rules at `index.html:179`. |
| Controls | `index.html:212` | Layout, top and bottom pattern, thickness, opacity, colour, Add Segment Row, Print. |
| Patterns | `index.html:277` | `getPatternCSS`: CSS gradients and inline SVG data URIs per pattern. |
| Redraw | `index.html:314` | `updateStationary`: builds one pane or two, keeps the segment rows. |
| Segment rows | `index.html:368` | `createSegmentBlock`, `addSegmentRow`, `initResize`, `makeDraggable`. |

## Data flow

1. **Load.** `window.onload` runs `updateStationary` (`index.html:472`) with the default controls:
   full page, checkered, 0.5 px, 40 %, `#888888`.
2. **Draw.** The colour and opacity become one `rgba()` (`hexToRgba`, `index.html:266`). Each pane
   gets that pattern as a CSS background sized in millimetres.
3. **Add rows.** "+ Add Segment Row" places a row of six seven-segment outlines on the sheet.
   Dragging its body moves it on a 10 px snap; dragging its right handle adds or removes one digit
   per 30 px.
4. **Print.** "Print / PDF" calls `window.print()`; the print CSS hides the controls and the row
   chrome and keeps the sheet at A4.
5. **Publish.** Nothing. It reads no topic, calls no endpoint and stores nothing; a reload starts
   from the defaults.
