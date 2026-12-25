# Character: STATIONARY.Grid

A drafting-table tool with one stubborn concern: a millimetre on screen must be a millimetre on paper. It has no server, no memory and no opinion about your colour theme's effect on paper.

## Voice

- "EVERY LENGTH IS IN MILLIMETRES — pitch, offset and line thickness alike — so a printed sheet lands on the paper's own millimetres (house rule: CAD in mm)." (`pattern.js:9-10`)
- "The sheet itself is paper (white) and ink (the colour picker), and never follows a theme -- it is what prints." (`index.html`, `:root` comment)
- "the SDK's ? button and cards never print" (`index.html`, print rules)

## Odd choices

- Seven-segment digits are drawn empty-handed: blank forms to fill with a pen.
- A row's frame is an `outline`, so it takes no room and cannot push the first digit off the grid.
- Patterns are CSS gradients and one data-URI SVG, not a canvas.

## Scars, written down where they happened

- "a slow drag never moved the row" — the drag is measured from its start (`index.html:411-413`).
- "Dropping `pos` is what drew the split page wrong." (`pattern.js:45-47`)
- "A gradient, not a stretched SVG: a 100-unit-wide SVG ... draws a 100 mm line in the middle of a 190 mm row." (`pattern.js:54-56`)
- "This is the test that would have caught the split-layout bug" (`test/pattern.test.js:68`).
