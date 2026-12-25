import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

const read = path => fs.readFile(new URL('../' + path, import.meta.url), 'utf8');

// The new design's home page: the part of its script that arranges it, on a page that has only the streamers.
async function home() {
  const script = (await read('web/new-design/design.js')).match(/\/\/ Home layout;[^]*?\n\}\)\(\);/)[0];
  const classes = () => { const set = new Set(); return { add: name => set.add(name), remove: name => set.delete(name), contains: name => set.has(name), toggle: (name, on) => on ? set.add(name) : set.delete(name) }; };
  const shown = [], stage = { player: null, scrollIntoView: options => shown.push(options.block) }, listeners = {};
  const streams = { classList: classes(), addEventListener: (type, run) => { listeners[type] = run; }, append: node => { streams.cross = node; },
    querySelector: selector => ({ '.strstage': stage, '.strstage iframe': stage.player })[selector] ?? null };
  const hero = { dataset: {}, querySelector: selector => ({ '.d2intro': { prepend() {} }, '.d2streams': streams })[selector] ?? null };
  vm.runInNewContext(script, { window: { UI_TEXT: (lang, ru) => ru }, MutationObserver: class { observe() {} },
    document: { documentElement: { classList: classes(), lang: 'ru' }, querySelector: selector => selector === '.d2hero' ? hero : null, getElementById: () => null, createElement: () => ({ setAttribute() {} }) } });
  const player = name => ({ name, cloneNode: () => player(name + ' anew'), replaceWith: next => { stage.player = next; } });
  return { streams, stage, shown, player, press: on => listeners.click({ target: { closest: selector => on === selector ? {} : null } }) };
}

test('a streamer pressed in the new design is shown above the list, inside the window', async () => {
  const page = await home();
  page.press('.strjoin');
  assert.deepEqual([page.streams.classList.contains('preview-player-open'), page.shown], [false, []]);
  page.press('[data-strsel]');
  assert.deepEqual([page.streams.classList.contains('preview-player-open'), page.shown], [true, ['nearest']]);
});

test('a stream that was closed in the new design plays again when it is opened', async () => {
  const page = await home();
  page.press('[data-strsel]');
  page.stage.player = page.player('the stream');
  page.streams.cross.onclick();
  assert.equal(page.streams.classList.contains('preview-player-open'), false);
  // Twitch's player stops when it is hidden and does not go on by itself. A new frame plays, and loads only when it is seen: it is a lazy one.
  assert.equal(page.stage.player.name, 'the stream anew');
  assert.match(await read('web/modules/40-streams-02.js'), /<iframe [^>]*loading="lazy"/);
  page.stage.player = null;
  page.press('[data-strsel]');
  page.streams.cross.onclick();
  assert.equal(page.streams.classList.contains('preview-player-open'), false, 'the card of a streamer who is not live has no player');
});

test('the new design gives the player a width, and its button a place of its own', async () => {
  const styles = (await read('web/new-design/design.css')).replace(/\/\*.*?\*\//gs, ''), open = 'html\\.d2\\.preview-home \\.preview-player-open ';
  const rules = selector => [...styles.matchAll(new RegExp(open + selector + ' \\{([^}]*)\\}', 'g'))].map(([, body]) => body);
  // The player lies over its box and gives it no width: between margins of `auto` the box was 4 px wide.
  const [stage, narrow] = rules('#h-streams \\.strstage'), [cross, above] = rules('\\.preview-player-close');
  assert.match(stage, / width:100%; max-width:740px;/);
  // Beside the player: half its width and 8 px from the middle. Without room for that, above it: the button is 32 px high.
  assert.match(cross, / top:0; left:calc\(50% \+ 378px\); width:32px; height:32px;/);
  assert.match(narrow, / padding-top:40px;/);
  assert.match(above, / left:auto; right:max\(0px,calc\(50% - 370px\)\);/);
});
