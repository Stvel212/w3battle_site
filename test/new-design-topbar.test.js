import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

const read = path => fs.readFile(new URL('../' + path, import.meta.url), 'utf8');

// Enough of a page for the account's button: elements that remember what they are told, and one of each kind inside.
function element() {
  const inside = new Map(), attributes = new Map();
  return { hidden: false, disabled: false, dataset: {}, style: {}, parentElement: null, setAttribute(name, value) { attributes.set(name, value); },
    getAttribute: name => attributes.get(name) ?? null, addEventListener() {}, matches: () => false, append(...nodes) { for (const node of nodes) node.parentElement = this; },
    replaceChildren() {}, cloneNode: () => element(), querySelector(selector) { if (!inside.has(selector)) inside.set(selector, element()); return inside.get(selector); } };
}
async function account({ signedOut = false } = {}) {
  const parts = { chip: element(), guest: element(), bar: element(), tools: element(), top: element() }, watchers = [], made = [];
  parts.chip.hidden = true;
  parts.chip.querySelector('.player-label').outerHTML = 'Alice';
  const documentElement = { dataset: signedOut ? { signedOut: '' } : {} };
  const context = vm.createContext({ AUTH: { user: null, available: false, checked: false }, lang: 'ru', t: key => key, roleName: role => role, addEventListener() {},
    window: { W3_NEW_DESIGN: true, addEventListener() {} },
    MutationObserver: class { constructor(draw) { watchers.push(draw); } observe() {} },
    document: { documentElement, body: element(), createElement(tag) { const node = element(); node.tag = tag; made.push(node); return node; }, createTextNode: text => text,
      getElementById: id => id === 'userchip' ? parts.chip : null,
      querySelector: selector => ({ '.preview-account': parts.guest, '.preview-topbar': parts.bar, '.top .tools': parts.tools, '.top': parts.top })[selector] ?? null } });
  vm.runInContext(await read('web/modules/46-new-account.js'), context);
  return { ...parts, AUTH: context.AUTH, actions: parts.bar.querySelector('.preview-topbar-actions'), draw: () => watchers[0](),
    get button() { return made.find(node => node.id === 'new-account-button'); } };
}

test('the header keeps the account\'s place from its first frame, and gives it up when nobody is signed in', async () => {
  // The page does not say that nobody is signed in: the button is there at once, empty and not to be pressed.
  const page = await account(), { button } = page;
  assert.deepEqual([button.hidden, button.disabled, page.guest.hidden], [false, true, true]);
  assert.equal(button.querySelector('img').src, undefined, 'no picture is asked for before the account is known');
  // The hidden header under this design is drawn for the account the page names, before the pages are given it.
  page.chip.hidden = false;
  page.draw();
  assert.deepEqual([button.hidden, button.disabled, page.guest.hidden], [false, true, true], 'still empty, still in its place');
  page.chip.hidden = true;
  // The account is known: the same button, now to be pressed.
  Object.assign(page.AUTH, { user: { battletag: 'Alice#1234', role: null }, available: true, checked: true });
  page.draw();
  assert.equal(button.disabled, true, 'until the header itself is drawn with the account');
  page.chip.hidden = false;
  page.draw();
  assert.deepEqual([button.hidden, button.disabled, page.guest.hidden], [false, false, true]);
  assert.equal(page.button, button);
  // The session was over, or the question failed: the way to sign in comes in its place.
  const over = await account();
  over.AUTH.checked = true;
  over.draw();
  assert.deepEqual([over.button.hidden, over.guest.hidden], [true, false]);
  // The page said it from its start: nothing waits.
  const guest = await account({ signedOut: true });
  assert.deepEqual([guest.button.hidden, guest.guest.hidden], [true, false]);
});

test('the account moves to the phone\'s header when the top bar is put away, and back', async () => {
  const page = await account(), { button } = page;
  assert.equal(button.parentElement, page.actions);
  page.bar.hidden = true;
  page.draw();
  assert.equal(button.parentElement, page.tools, 'a phone turned upright keeps its account');
  page.bar.hidden = false;
  page.draw();
  assert.equal(button.parentElement, page.actions);
});

test('nothing inside the top bar is fixed: its backdrop-filter would hold it over the other buttons', async () => {
  const styles = (await read('web/new-design/design.css')).replace(/\/\*.*?\*\//gs, '');
  assert.match(styles, /\.preview-topbar \{[^}]*backdrop-filter:/);
  const inside = [...styles.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, selector]) => /\.preview-topbar[\w-]*\s*[> ]\s*\S/.test(selector.trim()));
  assert.ok(inside.length > 5);
  for (const [, selector, body] of inside) assert.doesNotMatch(body, /position:\s*fixed/, selector.trim());
});

test('the switch to the old design has a full and a short name in every language of the site', async () => {
  const labels = vm.runInNewContext('(' + (await read('web/modules/45-new-design-mode.js')).match(/labels=(\{.*?\});/s)[1] + ')');
  for (const code of ['ru', 'en', ...Object.keys(JSON.parse(await read('web/translations/navigation.json')))]) assert.equal(labels[code]?.length, 3, code);
  for (const [code, [, full, short]] of Object.entries(labels)) {
    assert.ok(short.split(' ').every(word => word.length <= 9), code + ': a word of the short name fits the narrow button');
    assert.ok(short.length <= full.length, code);
  }
});
