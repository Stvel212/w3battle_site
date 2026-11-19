import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { fixture, webRequest } from './web-auth-helpers.js';
import { webPage } from '../src/web-page.js';

test('initial page defaults every visitor to classic design and isolates account preferences', async t => {
  const env = await fixture(t);
  env.ASSETS = { fetch: async () => new Response('<!doctype html><html lang="en"><head></head><body></body></html>', {headers:{ETag:'shared', 'Content-Length':'88'}}) };
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Balkron#21136', '104');
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Crow#2208', '105');
  const scopes = new Set();
  for (const [user, design] of [[undefined,'classic'],['alice','classic'],['bob','classic'],['owner','classic']]) {
    // Viewing an exception's profile must not change the visitor's own design.
    const response = await webPage(webRequest('/player/Balkron%2321136', {user}), env);
    const html = await response.text();
    assert.match(html, new RegExp(`data-design-default="${design}"`));
    const scope = html.match(/data-design-scope="([^"]+)"/)[1];
    assert.equal(scopes.has(scope), false); scopes.add(scope);
    assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
    assert.equal(response.headers.get('Vary'), 'Cookie');
    assert.equal(response.headers.has('ETag'), false);
    assert.equal(response.headers.has('Content-Length'), false);
    assert.doesNotMatch(html, /Balkron|Crow|web_sessions/);
  }
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Balkron#9999', '104');
  assert.match(await (await webPage(webRequest('/', {user:'alice'}), env)).text(), /data-design-default="classic"/);
  env.db.prepare('UPDATE web_sessions SET expires_at=0 WHERE user_id=?').run('105');
  assert.match(await (await webPage(webRequest('/', {user:'bob'}), env)).text(), /data-design-default="classic"/);
});

test('bootstrap defaults to classic and preserves explicit design choices on hard reload', async () => {
  const bootstrap = await fs.readFile(new URL('../web/new-design/bootstrap.js', import.meta.url), 'utf8');
  const mode = await fs.readFile(new URL('../web/modules/45-new-design-mode.js', import.meta.url), 'utf8');
  function load(dataset = {}, saved = {}, blocked = false) {
    const classes = new Set();
    const context = vm.createContext({window:{}, document:{documentElement:{dataset, classList:{add(...names){names.forEach(name=>classes.add(name));}}},
      createElement:()=>({addEventListener(){}}),head:{append(){}}},
      localStorage:{getItem(key){if(blocked)throw Error('blocked');return saved[key]??null;}},setTimeout(){}});
    vm.runInContext(bootstrap, context);
    vm.runInContext(mode, context); // No MutationObserver in this harness: only initial selection runs.
    assert.equal(context.window.W3_NEW_DESIGN, classes.has('new-design'));
    return context.window.__w3DesignSelection.selected;
  }
  assert.equal(load(), 'classic');
  assert.equal(load({}, {'w3battle:design':'classic'}), 'classic');
  assert.equal(load({designDefault:'classic',designScope:'balkron'}), 'classic');
  assert.equal(load({designDefault:'classic',designScope:'crow'}, {'w3battle:design':'new'}), 'classic');
  const choices = {'w3battle:design:v2:alice':'classic', 'w3battle:design:v2:crow':'new'};
  assert.equal(load({designScope:'alice'}, choices), 'classic');
  assert.equal(load({designScope:'bob'}, choices), 'classic');
  assert.equal(load({designDefault:'classic',designScope:'crow'}, choices), 'new');
  assert.equal(load({designDefault:'classic'}, {}, true), 'classic');
  assert.equal(load({}, {}, true), 'classic');
  assert.equal(load({}, {'w3battle:design:v2:guest':'new'}), 'new');
});
