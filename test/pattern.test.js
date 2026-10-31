// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Run: node --test   (from this folder; Node 18+, no dependencies)
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const P = require(path.join(ROOT, 'pattern.js'));
const INK = 'rgba(136, 136, 136, 0.4)';
const PATTERNS = ['grid1mm', 'grid10mm', 'isometric', 'checkered', 'handwriting'];

test('hexToRgba: long and short hex, opacity as a fraction', () => {
    assert.equal(P.hexToRgba('#888888', 40), INK);
    assert.equal(P.hexToRgba('#f00', 100), 'rgba(255, 0, 0, 1)');
});

test('grid1mm: 1 mm pitch, line width in mm', () => {
    const s = P.getPatternCSS('grid1mm', INK, 0.15);
    assert.equal(s.size, '1mm 1mm');
    assert.equal(s.pos, '0 0');
    assert.match(s.bg, /0\.15mm/);
    assert.doesNotMatch(s.bg, /px/);
});

test('grid10mm: 10 mm pitch', () => {
    const s = P.getPatternCSS('grid10mm', INK, 0.2);
    assert.equal(s.size, '10mm 10mm');
    assert.equal((s.bg.match(/linear-gradient/g) || []).length, 2);
});

test('isometric: 10 x 17.32 mm tile; stroke in SVG units (2 per mm)', () => {
    const s = P.getPatternCSS('isometric', INK, 0.25);
    assert.equal(s.size, '10mm 17.32mm');
    assert.match(decodeURIComponent(s.bg), /stroke-width="0\.5"/);
});

test('checkered: four layers, four offsets', () => {
    const s = P.getPatternCSS('checkered', INK, 0.15);
    assert.equal((s.bg.match(/linear-gradient/g) || []).length, 4);
    assert.equal(s.pos.split(',').length, 4);
    assert.equal(s.size, '10mm 10mm');
});

test('handwriting: a line on the foot of every 10 mm, full width', () => {
    const s = P.getPatternCSS('handwriting', INK, 0.15);
    assert.equal(s.size, '100% 10mm');
    assert.match(s.bg, /calc\(10mm - 0\.15mm\)/);
    assert.doesNotMatch(s.bg, /svg/);
});

test('unknown pattern is blank', () => {
    assert.deepEqual(P.getPatternCSS('nope', INK, 1), { bg: 'none', size: 'auto', pos: '0 0' });
});

test('snapMm: px to the 5 mm snap', () => {
    assert.equal(P.SNAP_MM, 5);
    assert.equal(P.snapMm(0), 0);
    assert.equal(P.snapMm(10 * P.PX_PER_MM), 10);
    assert.equal(P.snapMm(12 * P.PX_PER_MM), 10);
    assert.equal(P.snapMm(13 * P.PX_PER_MM), 15);
});

/* ---- the page's apply step, run against a tiny fake DOM -------------------
   This is the test that would have caught the split-layout bug: the split
   panes used to get backgroundImage and backgroundSize but no
   backgroundPosition, so the checkered pattern's four offsets were lost. */
function fakeEl(tag) {
    return {
        tag, className: '', style: { setProperty() {} }, children: [], innerText: '',
        _html: '',
        get innerHTML() { return this._html; },
        set innerHTML(v) { this._html = v; if (v === '') this.children = []; },
        appendChild(c) { this.children.push(c); return c; },
        querySelectorAll() { return []; },
    };
}
function runPage(controls) {
    const els = {};
    const byId = (id) => (els[id] = els[id] || Object.assign(fakeEl('div'), { value: controls[id] }));
    const document = { getElementById: byId, createElement: fakeEl };
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    assert.match(html, /<script src="pattern\.js"><\/script>/);
    const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
    const ctx = vm.createContext({ document, window: {}, ...P });
    vm.runInContext(inline, ctx);
    ctx.updateStationary();
    return els.paperPage;
}
const base = { lineThickness: '0.15', lineOpacity: '40', lineColor: '#888888', patternTop: 'checkered', patternBottom: 'checkered' };

test('full page: the pane gets image, size AND position', () => {
    const page = runPage({ ...base, layoutMode: 'full' });
    const pane = page.children[0];
    const want = P.getPatternCSS('checkered', INK, '0.15');
    assert.equal(pane.style.backgroundImage, want.bg);
    assert.equal(pane.style.backgroundSize, want.size);
    assert.equal(pane.style.backgroundPosition, want.pos);
});

for (const top of PATTERNS) {
    test(`split page (${top} over checkered): both halves get the offsets`, () => {
        const page = runPage({ ...base, layoutMode: 'split', patternTop: top });
        const [paneTop, divider, paneBottom] = page.children[0].children;
        assert.equal(divider.className, 'pane-divider');
        assert.equal(paneTop.style.backgroundPosition, P.getPatternCSS(top, INK, '0.15').pos);
        assert.equal(paneBottom.style.backgroundPosition, '0 0, 0 5mm, 5mm -5mm, -5mm 0px');
    });
}

/* ---- the launcher manifest ---------------------------------------------- */
test('display.json declares the tile and points at this page', () => {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'display.json'), 'utf8'));
    for (const k of ['id', 'name', 'icon', 'group', 'subGroup', 'kind', 'class', 'app', 'description'])
        assert.ok(typeof m[k] === 'string' && m[k].trim(), `display.json lacks ${k}`);
    assert.equal(m.kind, 'web');
    assert.equal(m.app, 'APK:Softapps/STATIONARY/STATIONARY.Grid/index.html');
    assert.ok(fs.existsSync(path.join(ROOT, 'index.html')));
});

/* ---- the chrome's colours ------------------------------------------------ */
test('control bar reads the shared palette, with off-disk fallbacks', () => {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    assert.match(html, /<link rel="stylesheet" href="\/FrontEnd\/shared\/apk-palette\.css">/);
    const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
    const root = css.match(/:root\s*\{([^}]*)\}/)[1];
    for (const role of ['surface', 'surface-raised', 'text', 'border', 'accent', 'on-accent'])
        assert.match(root, new RegExp(`var\\(--${role}, `), `--${role} not read from the palette`);
    const chrome = css.slice(0, css.indexOf('/* The printable page container'));
    assert.doesNotMatch(chrome.replace(/:root\s*\{[^}]*\}/, ''), /#[0-9a-f]{3,6}\b|rgba?\(0, 102/i, 'a literal chrome colour outside :root');
});
