# Manual: Grid Paper

This manual uses ASD-STE100 Simplified Technical English.

## Purpose

Grid Paper makes one A4 sheet of ruled or gridded paper. You print it or save it as PDF.

## Before you start

- Use a current browser.
- Set the printer to A4 paper.

CAUTION: Set the print scale to 100 %. A "fit to page" setting changes the millimetre sizes.

## Start

1. Open the **Grid Paper** tile in Utilities, Stationery.
2. As an alternative, open `index.html` from a checkout.

## The screen

![A 10 mm grid with one digit row](../%F0%9F%93%B8Shots/grid-10mm.png)

![Split page: checkered above, isometric below](../%F0%9F%93%B8Shots/split.png)

Both pictures show the real page in headless Chrome. The bar at the top does not print. The **?** button opens help and also does not print.

| Control | Function |
|---|---|
| Layout | One full page, or two halves |
| Top / Main Style | Checkered, 10 mm, 1 mm, isometric or handwriting |
| Bottom Style | Pattern of the lower half. It shows only in split layout |
| Thickness | Line width, 0.05 to 0.5 mm |
| Opacity | Line strength, 10 to 100 % |
| Color | Line and digit colour |
| **+ Add Segment Row** | Adds a row of six blank seven-segment digits |
| **Print / PDF** | Opens the print dialog |

## Make a sheet

1. Select the layout.
2. Select the style for each half.
3. Set the thickness, the opacity and the colour.
4. Press **+ Add Segment Row** if you want blank digits.
5. Drag a row to move it. The row moves in steps of 5 mm.
6. Drag the arrow handle at the right end of a row to add or remove digits.
7. Press **Print / PDF**.

CAUTION: Set the colour before you add digit rows. An existing row keeps its first colour.

## Troubleshooting

| Problem | Cause | Action |
|---|---|---|
| Printed squares are not 10 mm | The printer scales the page | Set the scale to 100 % |
| Background patterns do not print | The browser omits background graphics | Enable background graphics in the print dialog |
| A digit row has the old colour | Rows keep the colour from when you made them | Reload, set the colour, add the rows again |
| You cannot drag on a touch screen | The code handles mouse events only | Use a mouse |
| Screen colours look plain | The shared palette file is not available | No action. The sheet is not affected |

## Limits

- One A4 page in portrait only.
- No save and no load. A reload removes your rows.
- You cannot delete a row. Reload the page to remove all rows.
