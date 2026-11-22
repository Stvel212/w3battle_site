import test from 'node:test';
import assert from 'node:assert/strict';
import { client } from './web-client-helpers.js';

test('games follow their own rating and the switch shows the chosen one', async () => {
  const c = await client();
  assert.equal(c.run('POOL.cur'), 'ladder');
  assert.equal(c.run('matchPool')({ src: 'w3c' }), 'w3c');
  assert.equal(c.run('matchPool')({ src: 'custom' }), 'ladder');
  assert.equal(c.run('matchPool')({ src: 'bot' }), 'ladder');
  assert.equal(c.run('inPool')({ src: 'w3c' }), false);
  const html = c.run('poolSwitch()');
  assert.match(html, /data-pool="ladder" aria-checked="true"/);
  assert.match(html, /data-pool="w3c" aria-checked="false"/);
  c.run('POOL.cur = "w3c"');
  assert.equal(c.run('inPool')({ src: 'w3c' }), true);
  assert.match(c.run('poolSwitch()'), /data-pool="w3c" aria-checked="true"/);
  // A W3Champions game's lobby MMR is W3Champions' own, never a site table.
  c.run('LB = [{tag:"a#1",mmr:1500},{tag:"b#1",mmr:1500},{tag:"c#1",mmr:1500},{tag:"d#1",mmr:1500}]');
  c.run('POOL.lb.w3c = [{tag:"a#1",mmr:1600},{tag:"b#1",mmr:1600},{tag:"c#1",mmr:1600},{tag:"d#1",mmr:1600}]');
  const players = '[{tag:"a#1"},{tag:"b#1"},{tag:"c#1"},{tag:"d#1"}]';
  const w3c = '[{tag:"a#1",w3c:[1200,9]},{tag:"b#1",w3c:[1300,-3]},{tag:"c#1",w3c:[1100,-3]},{tag:"d#1",w3c:[1000,-3]}]';
  assert.equal(c.run(`lobbyMmr({src:"w3c",players:${w3c}})`), 1150);
  assert.equal(c.run(`lobbyMmr({src:"w3c",players:${players}})`), null);
  assert.equal(c.run(`lobbyMmr({src:"bot",players:${players}})`), 1500);
  // The site rates a W3Champions game by its own formula (its slot, filled from the match), and
  // W3Champions' own MMR and change stay beside it.
  const w3cSlots = '[{tag:"a#1",slot:0,w3c:[1200,9]},{tag:"b#1",slot:1,w3c:[1300,-3]},{tag:"c#1",slot:2,w3c:[1100,-3]},{tag:"d#1",slot:3,w3c:[1000,-3]}]';
  const card = c.run(`matchCard({id:"w3c-1",src:"w3c",status:"validated",players:${w3cSlots},ver:"1.59"})`);
  assert.match(card, /<span class="dm-slot" data-s="0"><\/span><span class="w3cmmr"[^>]*><span class="num muted small">W3C 1200<\/span>/);
  assert.equal(card.match(/dm-slot/g).length, 4);
});
