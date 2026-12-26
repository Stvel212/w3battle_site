import test from 'node:test';
import assert from 'node:assert/strict';
import { routed, settle } from './web-client-helpers.js';

// A button sends something and the visitor goes elsewhere before the answer. What the answer leads to, the page of the button
// drawn again or another one opened, must not come up over the page that is open by then. Here every button of a
// tournament and the annulling of a game are pressed and left.

// A visitor of the site. What a page asks for comes at once; what it sends waits in `sent` until the test answers.
async function visitor(answers) {
  const sent = [], asked = [], reply = (status, body) => ({ ok: status === 200, status, json: async () => structuredClone(body) });
  // The elements of a page go with it: once the visitor has left, only the notice at the bottom of the screen is found.
  let left = false;
  const site = await routed(async (url, init = {}) => {
    const path = new URL(url, 'https://w3battle.net').pathname;
    if (init.method === 'POST') return new Promise(ok => sent.push({ path, answer: (body, status = 200) => (ok(reply(status, body)), settle()) }));
    asked.push(path);
    return reply(200, await answers[path] ?? {});
  }, name => left && name !== '#toast');
  const { c, app, dom, location } = site;
  c.run(`AUTH.user = { role: 'owner', battletag: 'Alice#1234' }; pages.stats = () => { app.innerHTML = 'The next page'; }; pages.tournaments = () => {};`);
  const open = async path => { left = path === '/stats', await site.open(path), await settle(); };
  return { c, dom, sent, asked, open, get notice() { return dom.one('#toast'); }, path: () => location.pathname, shown: () => [app.innerHTML, location.href, c.context.document.title].join(' | ') };
}

const who = ['Alice#1234', 'Bob#2345', 'Carl#3456', 'Dave#4567'], player = bt => ({ bt, seed: 1, sel: true, at: 1 });
const cup = { id: 5, revision: 3, title: 'The winter cup', status: 'running', mode: 'standard', format: 'se', size: 16, lobbySize: 4, advance: 1, points: [3, 2, 1, 0], totalRounds: 1,
  progress: { done: 0, total: 5 }, prizes: [], sponsors: [], players: who.map(player), count: 4, selected: 4, plan: [{ lobbies: 1, players: 4, stage: 'se' }], draw: [], standings: [], groups: [],
  rounds: [{ stage: 'se', lobbies: [{ id: 1, group: null, done: false, bye: false, players: [player(who[0])], game: '' }] }],
  subs: [player('Eve#5678')], subsOpen: true, bench: ['Eve#5678'], field: who, log: [], me: { battletag: who[0], canManage: true, canDelete: true, registered: true } };
const teams = { ...cup, status: 'registration', mode: 'team', rounds: [], team: { now: Date.now(), count: 2, teamGames: 3, repLimit: 1, capIdx: 0, myTeam: 0, adminTeams: false, pool: [], standings: [],
  teams: [{ name: 'One', captain: who[0], members: who.slice(0, 3), rolls: [] }, { name: 'Two', captain: who[1], members: who.slice(1, 4), rolls: [] }],
  sched: [{ n: 1, matches: [{ id: 1, teams: [0], reps: [who[0]], places: null, winner: null, done: false, game: '' }] }], draft: { phase: 'done', seq: [0], pos: 1, order: [0, 1], log: [] } } };
const TABS = [[cup, ['info', 'bracket', 'subs', 'manage']], [{ ...cup, format: 'custom' }, ['bracket']], [teams, ['info', 'bracket', 'manage']]];
// The buttons that say by their data what they do, and those that lead to another tab than their own.
const CHOICE = { '[data-sched]': ['sched', 'manual', 'random'], '[data-draw]': ['draw', 'manual', 'random'], '[data-ta]': ['ta', 'open', 'start'] };
const LEADS = { '#tcmake': 'bracket', '[data-ta] start': 'bracket' };

// Presses every button of every tab, then calls `after` with what it sent. Returns the names of the buttons that send something.
async function everyButton(after) {
  const answers = {}, v = await visitor(answers), pressed = [], wrong = [];
  for (const [tournament, tabs] of TABS) for (const tab of tabs) {
    answers['/tournaments/get'] = tournament;
    const draw = async () => {
      v.c.run('TE.edit = TBV.edit = 5; picked = []; tourPicker = (host, { onPick }) => picked.push(() => onPick("Zed#9999"));'), v.dom.found.clear(), await v.open('/tournament/5/' + tab);
      // The forms of a result, of a draw and of a grid made by hand open at a press.
      for (const name of ['[data-res]', '[data-draw]', '[data-sched]']) { const button = v.dom.one(name); CHOICE[name] && (button.dataset[CHOICE[name][0]] = 'manual'), button.onclick?.(); }
      const buttons = {};
      for (const [name, node] of v.dom.found) for (const on of ['onclick', 'onchange', 'onsubmit']) {
        if (typeof node[on] !== 'function' || name === 'select') continue; // The lists of a form made by hand send nothing.
        const [key, ...choices] = CHOICE[name] ?? [];
        for (const choice of key ? choices : ['']) buttons[`${name} ${choice}`.trim()] = () => (key && (node.dataset[key] = choice), node[on]({ preventDefault() {}, target: node }));
      }
      v.c.get('picked').forEach((pick, i) => { buttons['a player picked in list ' + i] = pick; });
      return buttons;
    };
    for (const name of Object.keys(await draw())) {
      const button = (await draw())[name], press = async () => { try { await button(); } catch (error) { wrong.push(`${name}: ${error}`); } };
      v.sent.length = v.asked.length = 0, v.notice.textContent = '';
      press(), v.sent.length || press(); // Some ask "sure?" first.
      if (!v.sent.length) continue;
      const known = `${tournament.mode === 'team' ? 'teams' : tournament.format} ${tab} ${name}`, say = what => wrong.push(`${known}: ${what}`);
      pressed.push(known), await after({ v, name, tab, leads: `/tournament/5/${LEADS[name] ?? tab}`, sent: v.sent[0], say });
    }
  }
  assert.ok(pressed.length > 55, `${pressed.length} buttons were pressed`);
  assert.deepEqual(wrong, []);
}

test('the answer to a button of a tournament leaves a page opened meanwhile alone, and the notice there tells of a refusal', async () => {
  for (const refused of [false, true]) await everyButton(async ({ v, sent, say }) => {
    await v.open('/stats');
    const before = v.shown();
    await (refused ? sent.answer({ error: 'bad_swap' }, 400) : sent.answer({ id: 5, revision: 4 }));
    if (v.shown() !== before) say(v.shown().replace(/\s+/g, ' ').slice(0, 90));
    if (refused && !v.notice.textContent) say('the refusal is told nowhere');
  });
});

test('another tab of the tournament opened meanwhile stays, drawn again with what the button changed', async () => {
  await everyButton(async ({ v, name, sent, say }) => {
    await v.open('/tournament/5/log'), v.asked.length = 0;
    await sent.answer({ id: 5, revision: 4 });
    if (v.path() !== '/tournament/5/log') say('led to ' + v.path());
    // What a captain says is seen in the room alone.
    if (v.asked.includes('/tournaments/get') === (name === '#tdsay')) say(name === '#tdsay' ? 'the tab is drawn again for nothing' : 'the tab shows what was before');
  });
});

test('while its tab stays open, a button leads to the tab with what it changed, and a refusal stays beside it', async () => {
  for (const refused of [false, true]) await everyButton(async ({ v, tab, leads, sent, say }) => {
    await (refused ? sent.answer({ error: 'bad_swap' }, 400) : sent.answer({ id: 5, revision: 4 }));
    if (v.path() !== (refused ? `/tournament/5/${tab}` : leads)) say('led to ' + v.path());
    if (v.asked.includes('/tournaments/get') === refused) say(refused ? 'the refusal is drawn over' : 'what it changed is not shown');
    if (refused && v.notice.textContent) say('told twice');
  });
});

// The form drawn anew before the answer has come (as the site opens, for a language that comes late) is still the visitor's:
// left standing with its words in it, it would be sent a second time.
test('a deleted tournament leads from its tabs to the list, a new one to its own page; from elsewhere neither does', async () => {
  const answers = { '/tournaments/get': cup }, v = await visitor(answers);
  for (const [opened, led] of [[null, '/tournaments'], ['/tournament/5/log', '/tournaments'], ['/tournament/55/log', '/tournament/55/log'], ['/stats', '/stats']]) {
    v.dom.found.clear(), await v.open('/tournament/5/manage');
    const button = v.dom.one('[data-ta]');
    button.dataset.ta = 'delete', button.onclick(), button.onclick();
    opened && await v.open(opened), await v.sent.pop().answer({ deleted: true });
    assert.equal(v.path(), led, `the deleted tournament, with ${opened ?? 'its tab'} open`);
  }
  for (const [opened, led] of [[null, '/tournament/77/manage'], ['/admin/tours/new', '/tournament/77/manage'], ['/stats', '/stats']]) {
    v.dom.found.clear(), await v.open('/admin/tours/new');
    const form = v.dom.one('#tform');
    form.onsubmit({ preventDefault() {}, target: form });
    opened && await v.open(opened), await v.sent.pop().answer({ id: 77, revision: 1 });
    assert.equal(v.path(), led, `the new tournament, with ${opened ?? 'its form'} open`);
  }
  // A refusal is told beside the form only while that form stands.
  for (const stands of [true, false]) {
    v.dom.found.clear(), await v.open('/admin/tours/new'), v.notice.textContent = '';
    const form = v.dom.one('#tform'), beside = form.querySelector('.terr');
    form.onsubmit({ preventDefault() {}, target: form }), beside.isConnected = stands;
    await v.sent.pop().answer({ error: 'short_title' }, 400);
    assert.deepEqual([!!beside.textContent, !!v.notice.textContent], [stands, !stands]);
  }
});

test('the room of the team picks shows its own tournament when the answer about another one comes late', async () => {
  const answers = { '/tournaments/get': teams }, v = await visitor(answers);
  await v.open('/tournament/5/info');
  let answer;
  answers['/tournaments/get'] = new Promise(ok => { answer = ok; });
  const late = v.c.get('tdFetch')();
  answers['/tournaments/get'] = { ...teams, id: 6 }, await v.open('/tournament/6/info');
  answer(teams), await late;
  assert.equal(v.c.get('TD').x.id, 6);
});

const kept = v => ({ ...v.c.run('({ games: MS.list?.length, ladder: LB?.length, again: !!MS.again, everyDay: !!MS.exact })') });
// Annuls a game on its page, or restores it, does `meanwhile` and lets the answer come.
async function annulled(restore, meanwhile, refused) {
  const v = await visitor({ '/admin/annulments': { matches: restore ? [{ match_id: 'm1', reason: 'crash', actor: 'Bob#2345', created_at: 1 }] : [] } });
  v.c.run(`const game = { id: 'm1', name: 'The first game', num: 1, start: '2026-12-20T10:00:00Z', dur: 1800, ver: '1.59a', status: 'validated', players: [] };
    loadMatches = async () => MS.list ??= [game]; refreshMatches = async () => { MS.again = true; }; loadLadder = async () => LB ??= [{ tag: 'Alice#1234', mmr: 1500 }]; loadRating = async () => null;`);
  await v.open('/match/m1');
  v.dom.one(restore ? '[data-anrestore]' : '#ango').onclick();
  const done = v.dom.one(restore ? '[data-yes]' : '#anyes').onclick({ target: {} });
  await meanwhile?.(v);
  const before = v.shown();
  v.asked.length = 0;
  await (refused ? v.sent[0].answer({ error: 'forbidden' }, 403) : v.sent[0].answer({ rated: true })), await done;
  return { v, before };
}

for (const restore of [false, true]) test(`${restore ? 'restoring' : 'annulling'} a game leaves a page opened meanwhile alone, with the games and ratings it stands on`, async () => {
  for (const refused of [false, true]) {
    const { v, before } = await annulled(restore, v => v.open('/stats'), refused);
    assert.equal(v.shown(), before);
    assert.ok(v.notice.textContent, 'the notice tells how it ended');
    // Every day is asked for again, but only when a page needs the games: that costs the database much.
    assert.deepEqual(kept(v), { games: 1, ladder: 1, again: false, everyDay: !refused });
  }
  // The list of games shows the change while it is open. Its filters read the games at every press.
  const list = (await annulled(restore, v => v.open('/matches'))).v;
  assert.deepEqual(kept(list), { games: 1, ladder: 1, again: true, everyDay: true });
  list.dom.one('#ms').onchange({ target: { value: 'validated' } });
  // The page of the game still open is drawn again, though it was drawn anew before the answer (as the site opens).
  for (const meanwhile of [undefined, v => v.open('/match/m1')]) {
    const { v } = await annulled(restore, meanwhile);
    assert.ok(v.asked.includes('/admin/annulments'));
    assert.equal(v.path(), '/match/m1');
  }
});

test('a result written by hand tells how it ended, beside its form or, once that was left, by the notice', async () => {
  for (const left of [false, true]) for (const refused of [false, true]) {
    const v = await visitor({ '/admin/matches/manual': { id: 'm1', status: 'void', eligible: true, players: [] } }), made = [], { document } = v.c.context;
    v.c.run('MS.list = [{ id: "m1" }]; LB = [{ tag: "Alice#1234" }];');
    document.createElement = () => (made.push(v.dom.make()), made.at(-1));
    v.c.get('adManualResults')(v.dom.make()), await v.dom.one('[data-search]').onsubmit({ preventDefault() {} });
    const [section, form] = made;
    form.dataset.busy = '';
    const done = form.onsubmit({ preventDefault() {} });
    if (left) section.isConnected = false, await v.open('/stats');
    await (refused ? v.sent[0].answer({ error: 'match_not_recoverable' }, 409) : v.sent[0].answer({ ok: true })), await done;
    const beside = v.dom.found.get('[data-status]')?.textContent, [told, other] = left ? [v.notice.textContent, beside] : [beside, v.notice.textContent];
    assert.match(told, refused ? /already counted/ : /Match recovered/, `left: ${left}`), assert.equal(other, '');
    assert.deepEqual(kept(v), { games: 1, ladder: 1, again: false, everyDay: !refused });
  }
});
