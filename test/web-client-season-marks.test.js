import test from 'node:test';
import assert from 'node:assert/strict';
import { client, settle } from './web-client-helpers.js';

// The season's tables of the classic design are drawn with the marks of their rows, or they move when the marks come: a
// mark without room beside the name stands under it, and its row is taller (web/styles/style-5.css).

// The clock stands inside the winter season (number 1), whenever the tests run.
const NOW = Date.UTC(2026, 11, 24, 12);
class Clock extends Date { constructor(...given) { given.length ? super(...given) : super(NOW); } static now() { return NOW; } }

// Both tables are here, the registered players and the prizes are asked for and not here yet.
async function season({ newDesign = false } = {}) {
  const waits = [], come = {}, parts = new Map();
  const answer = (name) => new Promise((resolve) => { come[name] = (body) => resolve({ ok: true, json: async () => body }); });
  const c = await client({ Date: Clock, setTimeout: (run, ms) => { waits.push({ run, ms }); return 0; },
    fetcher: async (url) => /\/chat\/users/.test(url) ? answer('users') : /\/season\/prizes/.test(url) ? answer('prizes') : { ok: false, status: 503, json: async () => ({}) } });
  c.context.window.W3_NEW_DESIGN = newDesign;
  c.context.table = { start: 1500, matches: 40, players: ['First#1', 'Second#2', 'Third#3', 'Fourth#4'].map((tag, i) => ({ tag, rank: i + 1, pts: 1800 - i * 25, games: 10, wins: 7, losses: 3 })) };
  c.run('SV.no = 1; seasonStandings = async () => table; loadLadderPool = async () => []; loadRegistered(); loadSeasonPrizes()');
  const part = (selector) => parts.get(selector) ?? parts.set(selector, { innerHTML: '', textContent: '', removeAttribute() { } }).get(selector);
  c.get('seasonView')({ innerHTML: '', isConnected: true, querySelector: part, querySelectorAll: () => [] });
  await settle();
  return { waits, table: () => part('.sbody-ladder').innerHTML,
    async registered() { come.users({ users: [{ bt: 'First#1', streamer: true }] }); await settle(); },
    async prizes() { come.prizes({ prizes: { default: [{ text: '100 $', skin: '', note: '' }] } }); await settle(); } };
}

test('the classic tables wait for the marks beside the names and are drawn once, with them', async () => {
  const s = await season();
  assert.equal(s.table(), '', 'neither the registered players nor the prizes are here');
  await s.registered();
  assert.equal(s.table(), '', 'the prizes are not');
  await s.prizes();
  assert.match(s.table(), /First<\/span>.*?class="streamer-mark".*?class="pill prize-pill" title="100 \$"/s);
});

test('marks that do not come hold the classic tables for less than a second', async () => {
  const s = await season(), wait = s.waits.find((w) => w.ms > 0 && w.ms < 1000);
  assert.ok(wait);
  wait.run();
  await settle();
  assert.match(s.table(), /First<\/span>/);
  assert.doesNotMatch(s.table(), /streamer-mark/);
});

test('the new design keeps every mark in line with the name and does not wait', async () => {
  const s = await season({ newDesign: true });
  assert.match(s.table(), /First<\/span>/);
});
