import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';
import { LOG_KINDS } from '../src/web-admin-read.js';

// Every action the code writes: those written out in src/ and migrations/, and those it makes of parts.
async function actions() {
  const found = new Set(['mute', 'unmute', 'ban', 'ranked_maps', 'streamers']);
  const prefixes = Object.values(LOG_KINDS).flat().filter(k => k.endsWith('.')).map(k => k.slice(0, -1)).concat('season');
  const literal = new RegExp(`'((?:${prefixes.join('|')})\\.[a-z_]+)'`, 'g');
  for (const dir of ['../src/', '../migrations/']) for (const file of await fs.readdir(new URL(dir, import.meta.url)))
    if (/\.(js|sql)$/.test(file)) for (const [, action] of (await fs.readFile(new URL(dir + file, import.meta.url), 'utf8')).matchAll(literal)) found.add(action);
  const add = (prefix, names) => names.split(' ').forEach(n => found.add(prefix + n));
  add('role.', 'admin moderator remove'); add('modplat.', 'w3c bnet all'); add('game_ban.', 'ban unban');
  add('report.', 'new work resolved rejected'); add('appeal.', 'granted denied'); add('match.', 'annul restore'); add('mmr.', 'rebuild model');
  add('forum.', 'pin unpin lock unlock move delpost deltopic edit sections');
  add('balance.', 'cancelled rejected wontfix next backlog cancel_other cancel_expired');
  add('balance_role.', 'helper developer remove invite_helper invite_developer invite_remove');
  for (const p of ['tour.', 'tour.org.']) {
    add(p, 'edit result clear');
    for (const [, n] of (await fs.readFile(new URL('../src/web-tournament.js', import.meta.url), 'utf8')).matchAll(/name === '([a-z]+)'/g)) found.add(p + n);
  }
  found.delete('tour.org.');
  return [...found];
}
const words = html => html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const details = (c, e) => c.run(`logDetails(${JSON.stringify(e)})`);

test('every action the code writes is named in Russian and English and belongs to a kind of the log', async () => {
  const c = await client(), all = await actions();
  assert.ok(all.length > 110, String(all.length));
  for (const lang of ['ru', 'en']) {
    c.run(`lang="${lang}"`);
    for (const action of all) {
      const label = c.run(`adActLabel(${JSON.stringify(action)})`);
      assert.ok(label && !/_|другое действие|another action/.test(label) && (!action.includes('.') || !label.includes(action)), `${lang} ${action}: ${label}`);
      if (lang === 'ru') assert.match(label, /[а-я]/i, action);
    }
  }
  const kinds = Object.values(LOG_KINDS).flat();
  for (const action of all) assert.ok(kinds.some(k => k.endsWith('.') ? action.startsWith(k) : k === action), action);
  assert.deepEqual(JSON.parse(c.run('JSON.stringify(LOG_KINDS)')), Object.keys(LOG_KINDS));
});

test('a result the site confirmed is told in words, by the players or by their numbers', async () => {
  const c = await client();
  const e = { by: null, auto: true, action: 'match.corroborated_result', target: '00ed5d1bf2b45ddeca8306d49fc8d2ca', at: 1,
    details: '{"method":"matching_final_cards","winner_slot":1,"witness_slot":3,"missing_slot":2,"received_ballots":3}',
    match: { number: 9123, players: { 0: 'Ann#1', 1: 'Bob#2222', 2: 'Cat#3333', 3: 'Dan#4444' } } };
  c.run('lang="en"');
  assert.match(words(details(c, e)), /Winner: Bob ?No result came from: Cat, counted as a loss ?Proof: .* the winner and a loser \(Dan\) ?Results received: 3 of 4/);
  const row = c.run(`logFeed([${JSON.stringify(e)}])`);
  assert.match(words(row), /^System confirmed the result of game #9123/);
  assert.match(row, /href="\/match\/00ed5d1bf2b45ddeca8306d49fc8d2ca"/);
  c.run('lang="ru"');
  assert.match(words(details(c, { ...e, match: undefined })), /Победитель: игрок 2 ?Не пришёл результат от: игрок 3, засчитано поражение/);
  assert.match(words(c.run(`logFeed([${JSON.stringify({ ...e, match: undefined })}])`)), /^Система подтвердила результат игры #00ed5d1b/);
  for (const html of [details(c, e), row]) assert.doesNotMatch(html, /winner_slot|matching_final|[{}]/);
  const manual = { by: 'Boss#1', action: 'match.manual_result', target: 'x', details: JSON.stringify({ winner_slot: 0, reason: 'реплей', previous_state: { status: 'void', players: [{ slot: 0, battletag: 'Ann#1' }] } }) };
  assert.match(words(details(c, manual)), /Победитель: Ann ?Причина: реплей ?До этого: игра без результата/);
});

test('a moderation record keeps the report, the answer and what the answer quotes apart', async () => {
  const c = await client();
  c.run('lang="ru"');
  const rule = '§2 Манипуляция: игрок через чат подталкивал других к саботажу игры.';
  for (const gap of ['\n', ' ']) {
    const html = details(c, { by: 'Mod#1', action: 'report.resolved', target: 'Venom#215809', details: `#122 ${rule}${gap}Venom#215809: bro have <b>items</b>` });
    assert.match(html, /Репорт:<\/span> #122<\/span>/);
    assert.match(html, /Ответ модератора:<\/span><span>§2 Манипуляция: [^<]*игры\.<\/span><q class="lgq"><b>Venom#215809<\/b>: bro have &lt;b&gt;items&lt;\/b&gt;<\/q>/);
  }
  assert.equal(words(details(c, { by: 'Mod#1', action: 'appeal.denied', target: 'A#123', details: '#7' })), 'Репорт: #7');
  const say = (action, text) => words(details(c, { by: 'Mod#1', action, target: 'A#123', details: text }));
  assert.equal(say('punish.give', '#5, #6 bnet: a 3-day mute + a permanent ban, muted'), 'Репорты: #5, #6Площадка: Battle.netНаказание: мут на 3 дня + бан навсегда, с мутом на сайте');
  assert.equal(say('punish.give', '#142 w3c: a warning + a warning'), say('punish.give', '#142 w3c: a warning'));
  assert.equal(say('punish.cancel', '#9: a warning (appeal #5)'), 'Наказание: предупреждениепо апелляции, репорт #5');
  assert.equal(say('mute', '60 minutes: спам'), 'Срок: 1 часПричина: спам');
  assert.equal(say('ban', '-1 minutes: спам'), 'Причина: спам');
  assert.equal(say('unmute', '0 minutes'), '');
  assert.match(say('game_ban.ban', 'site: флуд until 2026-12-30T10:00:00.000Z'), /^До: .*2026.*Причина: флуд$/);
  assert.equal(say('balance.group_rename', '3: Орки'), 'Группа: ОркиПредложений: 3');
  assert.equal(say('store.grant', 'VIP · 30 days'), 'Товар: VIPСрок: 30 дн.');
});

test('an unknown action, details of another shape and hostile text are shown, escaped, without an error', async () => {
  const c = await client(), evil = '<img src=x onerror=1>';
  const all = [...await actions(), 'new.thing', 'constructor', '__proto__', evil];
  for (const lang of ['ru', 'en']) {
    c.run(`lang="${lang}"`);
    for (const action of all) for (const text of ['', evil, '{broken', 'null', '[]', '7: ' + evil, '#7 ' + evil, `site: ${evil}`, JSON.stringify({ a: evil, [evil]: 1, winner_slot: 1, reason: evil }), JSON.stringify({ winner_slot: evil })]) {
      const e = { id: 1, at: 1, by: null, auto: true, action, target: evil, details: text, match: { number: null, players: { 1: evil } }, tour: { id: 1, title: evil } };
      for (const draw of ['logFeed', 'logTable']) assert.doesNotMatch(c.run(`${draw}([${JSON.stringify(e)}])`), /<img/, `${draw} ${action} ${text}`);
    }
  }
  c.run('lang="ru"');
  assert.equal(c.run('adActLabel("new.thing")'), 'другое действие (new.thing)');
  assert.equal(words(details(c, { by: 'A#1', action: 'new.thing', details: '{"some_key":5,"more":{"x":1}}' })), 'some key: 5');
  assert.equal(words(details(c, { by: 'A#1', action: 'new.thing', details: 'как есть' })), 'как есть');
  assert.match(words(c.run('logFeed([{"at":1,"by":null,"action":"balance.done","target":"A#123","details":"22: trello bob"}])')), /^Trello: bob пометил «сделано» предложение от A.*#22через Trello$/);
});
