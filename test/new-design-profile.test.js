import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';

const TAG = 'One#123', JOINED = Date.UTC(2026, 10, 9, 12);
const SUMMARY = { registered: true, role: 'moderator', joined: JOINED, thanks: 3, friends: 1, relation: 'none', thanked: false };
const ACCOUNT = { country: 'UA', bio: 'Orcs since 2004.', avatar: null };
const settled = async () => { for (let i = 0; i < 20; i++) await new Promise(setImmediate); };

// The player's page with its own data at hand; the two answers about the player come when the test says so.
async function open(modern) {
  const asked = [], answer = {}, waits = [], drawn = [];
  const c = await client({
    location: { origin: 'https://w3battle.net', pathname: '/player/One%23123', search: '', hash: '' },
    setTimeout: (run, ms) => { waits.push({ run, ms }); return 0; },
    fetcher: url => {
      const { pathname } = new URL(url);
      asked.push(pathname);
      return new Promise(resolve => { answer[pathname] = body => resolve({ ok: !!body, status: body ? 200 : 503, json: async () => body }); });
    } });
  c.context.draw = (...what) => drawn.push(what);
  c.run(`window.W3_NEW_DESIGN=${modern};route.generation=1;loadPlayer=async()=>({tag:"${TAG}",games:0});loadMatches=async()=>[];loadLadder=async()=>[];
    mountProfilePonies=()=>{};ratingHistory=async()=>[];mountPersonalIgnoreAction=()=>{};mountFavoriteRotation=()=>{};
    mountNewProfile=({card})=>draw("card",card.summary);mountAccountProfile=(tag,own,known)=>draw("words",known)`);
  c.get('pages.player')(TAG);
  await settled();
  return { asked, answer, waits, drawn };
}

test('the new design draws a player\'s card once, with the answers about the player in it', async () => {
  const page = await open(true);
  assert.deepEqual(page.asked.sort(), ['/account-profile', '/profile-social/summary'], 'both are asked for with the page\'s own data');
  assert.equal(page.drawn.length, 0, 'the card waits for them');
  page.answer['/profile-social/summary'](SUMMARY);
  await settled();
  assert.equal(page.drawn.length, 0);
  page.answer['/account-profile'](ACCOUNT);
  await settled();
  assert.deepEqual(page.drawn, [['card', SUMMARY], ['words', ACCOUNT]]);
  assert.equal(page.asked.length, 2, 'and nothing is asked for again');
});

test('a slow answer about a player holds the page for a second and a half at most', async () => {
  const page = await open(true);
  page.answer['/profile-social/summary'](SUMMARY);
  await settled();
  const [limit] = page.waits.filter(wait => wait.ms === 1500);
  limit.run();
  await settled();
  assert.deepEqual(page.drawn, [['card', SUMMARY], ['words', null]]);
  // A failed one does not hold it at all.
  const failed = await open(true);
  failed.answer['/profile-social/summary'](null);
  failed.answer['/account-profile'](null);
  await settled();
  assert.deepEqual(failed.drawn, [['card', null], ['words', null]]);
});

test('the classic design draws a player\'s page as before, without waiting', async () => {
  const page = await open(false);
  assert.deepEqual(page.asked, []);
  assert.deepEqual(page.drawn, [['words', undefined]]);
});

test('the header and the card share one request while it is on its way', async () => {
  let asked = 0, answer;
  const c = await client({ fetcher: () => { asked++; return new Promise(resolve => { answer = () => resolve({ ok: true, json: async () => ACCOUNT }); }); } });
  const ask = c.get('askProfile'), first = ask('/account-profile', TAG), second = ask('/account-profile', TAG);
  assert.equal(asked, 1);
  answer();
  assert.deepEqual([await first, await second], [ACCOUNT, ACCOUNT]);
  await settled();
  ask('/account-profile', TAG);
  assert.equal(asked, 2, 'an answer is not kept: a saved change is seen at the next opening');
});

// Enough of a page for the card: elements that remember what they are told, and one of each kind inside.
function element() {
  const inside = new Map();
  return { innerHTML: '', textContent: '', className: '', hidden: false, isConnected: true, dataset: {}, style: {}, classList: { add() {}, remove() {}, toggle() {} },
    append() {}, prepend() {}, replaceChildren() {}, setAttribute() {}, addEventListener() {}, querySelectorAll: () => [], closest: () => null,
    querySelector(selector) { if (!inside.has(selector)) inside.set(selector, element()); return inside.get(selector); } };
}
async function card({ isMe, summary, asked, role = 'moderator', since = JOINED }) {
  const requests = [], made = [], root = element();
  const c = await client({ location: { origin: 'https://w3battle.net', pathname: '/me', search: '', hash: '', href: 'https://w3battle.net/me' }, history: { replaceState() {} },
    fetcher: async url => { requests.push(new URL(url).pathname); return { ok: false, status: 503, json: async () => ({}) }; } });
  c.context.document.createElement = () => { const node = element(); made.push(node); return node; };
  c.context.document.querySelector('#app').querySelector = selector => selector === '.profile' ? root : null;
  c.context.card = { account: null, summary, asked: Promise.resolve(asked ?? null) };
  c.run(`window.W3_NEW_DESIGN=true;AUTH.user={battletag:"${TAG}",role:${JSON.stringify(role)}};REG.set("one#123",{bt:"${TAG}",since:${since}});
    mountNewProfile({tag:"${TAG}",isMe:${isMe},rec:null,games:0,winRate:"—",platform:"W3Battle",pool:"ladder",card})`);
  const meta = made.find(node => node.className === 'account-meta');
  return { requests, text: () => ['role', 'joined'].map(name => meta.querySelector(`[data-account-${name}]`).textContent) };
}

test('the role and the date of joining are in the card as it is drawn', async () => {
  const known = await card({ isMe: false, summary: SUMMARY }), written = known.text();
  assert.match(written[0], /\S/);
  assert.match(written[1], /^Joined .*2026/);
  await settled();
  assert.deepEqual(known.requests.filter(path => path.endsWith('/summary')), []);
  // One's own page knows both without that answer, in the same words: the answer changes nothing when it comes.
  const own = await card({ isMe: true, summary: null, asked: SUMMARY });
  assert.deepEqual(own.text(), written);
  await settled();
  assert.deepEqual(own.text(), written);
  assert.deepEqual(own.requests.filter(path => path.endsWith('/summary')), [], 'the answer on its way is waited for, not asked for again');
});

test('a player without a role or a date leaves no hole in the card', async () => {
  const stranger = await card({ isMe: false, summary: { registered: false } });
  assert.deepEqual(stranger.text(), ['Player', '']);
  const styles = await fs.readFile(new URL('../web/new-design/design.css', import.meta.url), 'utf8');
  assert.match(styles, /\.account-profile \.account-meta > :empty \{ display:none; \}/);
});
