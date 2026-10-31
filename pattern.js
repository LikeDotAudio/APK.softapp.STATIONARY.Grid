// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* The sheet's patterns, as pure functions, so they can be tested without a page.
 *
 * A classic script: in the browser it puts its names on `window` for index.html;
 * under Node (`node --test`) it is a CommonJS module. Nothing in here touches
 * the DOM except applyPattern(), which takes the element it writes to.
 *
 * EVERY LENGTH IS IN MILLIMETRES — pitch, offset and line thickness alike — so
 * a printed sheet lands on the paper's own millimetres (house rule: CAD in mm).
 */
(function (root) {
    'use strict';

    function hexToRgba(hex, opacityPercent) {
        let c = String(hex).replace('#', '');
        if (c.length === 3) c = c.split('').map(x => x + x).join('');
        const num = parseInt(c, 16);
        const r = (num >> 16) & 255;
        const g = (num >> 8) & 255;
        const b = num & 255;
        const alpha = opacityPercent / 100;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    /* `thicknessMm` is the drawn line width in millimetres. The two SVG patterns
       are drawn in their own user units, so the width is converted: the
       isometric tile is 20 units across a 10 mm tile, 2 units per mm. */
    function getPatternCSS(patternType, colorRgba, thicknessMm) {
        const t = Number(thicknessMm);
        const lines = `linear-gradient(to right, ${colorRgba} ${t}mm, transparent ${t}mm), `
                    + `linear-gradient(to bottom, ${colorRgba} ${t}mm, transparent ${t}mm)`;
        if (patternType === 'grid1mm') {
            return { bg: lines, size: '1mm 1mm', pos: '0 0' };
        } else if (patternType === 'grid10mm') {
            return { bg: lines, size: '10mm 10mm', pos: '0 0' };
        } else if (patternType === 'isometric') {
            const svgIso = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="34.64" viewBox="0 0 20 34.64"><path d="M0 0 L20 0 L10 17.32 Z M10 17.32 L20 34.64 L0 34.64 Z" stroke="${colorRgba}" stroke-width="${t * 2}" fill="none"/></svg>`;
            return {
                bg: `url("data:image/svg+xml;utf8,${encodeURIComponent(svgIso)}")`,
                size: '10mm 17.32mm',
                pos: '0 0'
            };
        } else if (patternType === 'checkered') {
            /* Four gradients and FOUR offsets: the squares only meet if every
               layer gets its own position. Dropping `pos` is what drew the
               split page wrong. */
            return {
                bg: `linear-gradient(45deg, ${colorRgba} 25%, transparent 25%), linear-gradient(-45deg, ${colorRgba} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${colorRgba} 75%), linear-gradient(-45deg, transparent 75%, ${colorRgba} 75%)`,
                size: '10mm 10mm',
                pos: '0 0, 0 5mm, 5mm -5mm, -5mm 0px'
            };
        } else if (patternType === 'handwriting') {
            /* A gradient, not a stretched SVG: a 100-unit-wide SVG laid into a
               `100% 10mm` box keeps its aspect and draws a 100 mm line in the
               middle of a 190 mm row. The line sits on the foot of each 10 mm. */
            return {
                bg: `linear-gradient(to bottom, transparent calc(10mm - ${t}mm), ${colorRgba} calc(10mm - ${t}mm))`,
                size: '100% 10mm',
                pos: '0 0'
            };
        }
        return { bg: 'none', size: 'auto', pos: '0 0' };
    }

    /* The ONE place a pane gets its pattern. Full page and both split halves
       all come through here, so none of them can miss a property again. */
    function applyPattern(pane, styleObj) {
        pane.style.backgroundImage = styleObj.bg;
        pane.style.backgroundSize = styleObj.size;
        pane.style.backgroundPosition = styleObj.pos;
        return pane;
    }

    /* Rows of digits snap to this pitch, so a dragged row sits on the 10 mm grid
       (every second step) and on the 1 mm grid (every step). */
    const SNAP_MM = 5;
    const PX_PER_MM = 96 / 25.4; // CSS px are defined as 1/96 in
    function snapMm(px) {
        return Math.round(px / PX_PER_MM / SNAP_MM) * SNAP_MM;
    }

    const api = { hexToRgba, getPatternCSS, applyPattern, snapMm, SNAP_MM, PX_PER_MM };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else Object.assign(root, api);
})(this);
