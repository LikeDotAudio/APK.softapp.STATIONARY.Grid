# STATIONARY.Grid principles

STATIONARY.Grid makes one printable A4 sheet of stationery in the browser. The sheet is a
pattern (checkered, 10 mm grid, 1 mm grid, isometric, or handwriting lines) on the whole page or
on two halves, in a chosen line colour, thickness and opacity, with optional rows of blank
seven-segment digit outlines dragged onto it. It exists so a ruled or gridded page can be printed
or saved as PDF from the bench without a drawing program.

## The rules it keeps

1. **The page is A4 in millimetres.** `@page { size: A4; margin: 0 }`, a 210 mm by 297 mm
   sheet (`.page`) with a 10 mm inner margin, held the same under `@media print`.
2. **Everything on the sheet is measured in millimetres.** Grid pitches are `1mm 1mm`,
   `10mm 10mm`, `10mm 17.32mm` for the isometric triangles and `100% 10mm` for handwriting lines;
   line thickness is in mm; a digit is 5 × 10 mm and rows snap to 5 mm (`pattern.js`,
   `.segment-block` in `index.html`).
3. **One page, nothing to build.** The app is `index.html` plus `pattern.js` beside it, with no
   stored state; the only request is the house palette for the screen chrome, and every colour
   it supplies has a fallback, so the page still opens from disk.
4. **What prints is the sheet and nothing else.** The control bar, the row borders and the resize
   handles are hidden in print (`@media print` in `index.html`).
5. **Rows survive a pattern change.** `updateStationary` redraws the background and puts the
   segment rows back.
6. **The pattern is a pure function, and tested.** `getPatternCSS` and `applyPattern` live in
   `pattern.js`; `node --test` checks every pattern and that every pane — full page or either
   split half — gets the same three properties.
7. **Declared, not discovered.** `display.json` is the launcher tile; nothing else lists it.

## Where it breaks them

- **A colour change does not reach existing rows.** Each digit takes the colour at the moment it
  is made (`createSegmentBlock`); `updateStationary` re-adds old rows without recolouring them.
- **Mouse only.** Dragging and resizing use `onmousedown` and `mousemove`; there is no touch or pointer handling, and the page has no viewport meta tag.
- **No way to delete one row, and nothing is stored.** A reload clears every row.
