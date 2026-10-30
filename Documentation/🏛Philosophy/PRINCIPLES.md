# STATIONARY.Grid principles

STATIONARY.Grid makes one printable A4 sheet of stationery in the browser. The sheet is a
pattern (checkered, 10 mm grid, 1 mm grid, isometric, or handwriting lines) on the whole page or
on two halves, in a chosen line colour, thickness and opacity, with optional rows of blank
seven-segment digit outlines dragged onto it. It exists so a ruled or gridded page can be printed
or saved as PDF from the bench without a drawing program.

## The rules it keeps

1. **The page is A4 in millimetres.** `@page { size: A4; margin: 0 }` (`index.html:8`), a
   210 mm by 297 mm sheet (`index.html:76`) with a 10 mm inner margin (`index.html:84`), held the
   same under `@media print` (`index.html:179`).
2. **Patterns are measured in millimetres.** Grid pitches are `1mm 1mm`, `10mm 10mm`,
   `10mm 17.32mm` for the isometric triangles and `100% 10mm` for handwriting lines
   (`getPatternCSS`, `index.html:277`; sizes at `index.html:281`, `index.html:287`,
   `index.html:294`, `index.html:307`).
3. **One page, nothing to build.** The whole app is `index.html`, markup, style and script inline,
   with no network request and no stored state.
4. **What prints is the sheet and nothing else.** The control bar, the row borders and the resize
   handles are hidden in print (`index.html:187`, `index.html:204`).
5. **Rows survive a pattern change.** `updateStationary` (`index.html:314`) redraws the
   background and puts the segment rows back (`index.html:365`).

## Where it breaks them

- **No launcher manifest.** The folder has no `display.json`. WEB.OsApi's project-app walker still
  finds it, because `index.html` is an entry marker
  (`PODS/POD.THIN/WEB.OsApi/SRC/server.py:3815`), but it is listed as "STATIONARY.Grid" with the
  default 🌐 icon, no description and no stage, and `declared: false`
  (`PODS/POD.THIN/OS/system/project-apps.json`). It is visible, but unfiled.
- **Split layout drops the pattern offset.** In split mode the panes get `backgroundImage` and
  `backgroundSize` (`index.html:348`, `index.html:357`) but not `backgroundPosition`, which only
  the full-page pane sets (`index.html:338`). The checkered pattern depends on its four offsets
  (`index.html:301`), so it draws wrong in either half of a split page.
- **The segment rows are in pixels, not millimetres.** A digit is 24 px by 44 px
  (`index.html:160`), a new row starts at 40 px (`index.html:390`), drags snap to 10 px
  (`index.html:458`), and line thickness is in px (`index.html:244`). On paper these land on no
  millimetre grid.
- **A colour change does not reach existing rows.** Each digit takes the colour at the moment it
  is made (`createSegmentBlock`, `index.html:368`); `updateStationary` re-adds old rows without
  recolouring them.
- **Mouse only.** Dragging and resizing use `onmousedown` and `mousemove` (`index.html:402`,
  `index.html:439`); there is no touch or pointer handling, and the page has no viewport meta tag.
