import fs from 'node:fs/promises';
import vm from 'node:vm';

// What the tests of the new design's two themes share: contrast, and the colours the palette's script gives a page.
export const read = path => fs.readFile(new URL('../' + path, import.meta.url), 'utf8');
export const styles = async path => (await read(path)).replace(/\/\*.*?\*\//gs, '');

const luminance = color => color.slice(1).match(/../g).map(part => parseInt(part, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
export const contrast = (one, other) => { const [dark, light] = [luminance(one), luminance(other)].sort((a, b) => a - b); return (light + .05) / (dark + .05); };
export const mix = (one, other, part) => '#' + [1, 3, 5].map(i => Math.round(parseInt(one.slice(i, i + 2), 16) * (1 - part) + parseInt(other.slice(i, i + 2), 16) * part).toString(16).padStart(2, '0')).join('');

// The palette's script on a page that only remembers which colours its root is given.
const source = read('web/modules/48-site-appearance.js');
export const accents = async () => (await source).match(/accents=\[([^\]]+)\]/)[1].match(/#[0-9a-f]{6}/g);
// What it stores goes into `stored`, when the caller wants to see it.
export async function palette(saved, stored = {}) {
  const given = {}, element = () => ({ dataset: {}, style: { setProperty: (name, value) => { given[name] = value; } }, childNodes: [], classList: { add() {}, toggle() {} },
    append() {}, prepend() {}, setAttribute() {}, addEventListener() {}, querySelector: () => element(), querySelectorAll: () => [] });
  vm.runInNewContext(await source, { window: { W3_NEW_DESIGN: true }, matchMedia: () => ({ matches: false }), MutationObserver: class { observe() {} },
    localStorage: { getItem: key => key === 'w3battle:palette:v1' && saved ? JSON.stringify(saved) : null, setItem(key, value) { stored[key] = value; } },
    document: { documentElement: element(), body: element(), createElement: element, createTextNode: text => text, querySelector: element, getElementById: id => id === 'app' ? element() : null } });
  return given;
}
