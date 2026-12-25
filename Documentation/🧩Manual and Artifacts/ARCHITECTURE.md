# Architecture: STATIONARY.Grid

| Part | File | Holds |
|---|---|---|
| Tile | `display.json` | launcher entry |
| Page | `index.html` | controls, A4 sheet, digit rows, drag and resize, print CSS, `describe()` |
| Patterns | `pattern.js` | pure pattern CSS, colour and snap functions |
| Vendor | `vendor/` | contracts web bundle and softapp SDK copies |
| Test | `test/pattern.test.js` | 16 cases |

## Data flow

1. `window.onload` calls `updateStationary()`.
2. Each change reads the controls, keeps the existing digit rows, clears the sheet, builds one pane or two, applies `getPatternCSS` through `applyPattern`, and puts the rows back.
3. Rows are DOM elements positioned in mm. There is no stored model.
4. **Print** is `window.print()`; the print CSS removes the chrome.

It is served as static files by WEB.Frontend-Assets; the Storage-Portal proxies to it. See [DELIVERY](../%F0%9F%8C%8DPublishing/DELIVERY.md).
