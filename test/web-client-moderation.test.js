import test from 'node:test';
import assert from 'node:assert/strict';
import { client } from './web-client-helpers.js';

test('the menu has Moderation for every visitor, named in every language; the admin panel has its tab', async () => {
  const c = await client();
  for (const user of [null, { battletag: 'Player#1', role: null }, { battletag: 'Mod#1', role: 'moderator' }]) {
    c.run('AUTH.user=' + JSON.stringify(user));
    assert.match(c.run('navHtml([])'), /href="\/moderation" data-k="moderation"/);
    assert.match(c.run('mobileNavigationHtml()'), /href="\/moderation"/);
  }
  for (const locale of ['ru', 'en', 'ko', 'zh', 'de', 'pl', 'uk', 'pt-BR', 'fr', 'sr']) {
    assert.ok(c.run(`window.I18N[${JSON.stringify(locale)}].nav.moderation`), locale);
    assert.ok(c.run(`window.I18N[${JSON.stringify(locale)}].adm.tabs.moderation`), locale);
    assert.ok(c.run(`window.I18N[${JSON.stringify(locale)}].adm.act.report_resolved`), locale);
  }
  assert.ok(c.run('ATABS.includes("moderation") && isPagePath("/moderation/report") && typeof pages.moderation === "function"'));
  c.run('lang="ru"');
  assert.equal(c.run('adActLabel("report.work")'), 'взял репорт в работу');
  assert.equal(c.run('adActLabel("rules.save")'), 'изменил правила');
});

test('the rules are shown in the visitor\'s language, the other text when theirs is empty', async () => {
  const c = await client();
  const text = rules => c.run('modRulesText(' + JSON.stringify(rules) + ')');
  c.run('lang="ru"');
  assert.deepEqual([text({ ru: 'РУ', en: 'EN' }), text({ ru: '', en: 'EN' })], ['РУ', 'EN']);
  c.run('lang="de"');
  assert.deepEqual([text({ ru: 'РУ', en: 'EN' }), text({ ru: 'РУ', en: '' }), text({ ru: '', en: '' })], ['EN', 'РУ', '']);
});

test('a report is drawn with its text escaped; the staff\'s buttons follow its status', async () => {
  const c = await client();
  c.run('lang="en"');
  const report = { id: 7, platform: 'w3c', target: 'Bob#1234', by: 'Alice#1234', reason: 'insult', text: '<img src=x onerror=1>', match: 'game-1',
    status: 'new', answer: '', created: Date.UTC(2026, 10, 1), handler: null, handled: null, updated: 5 };
  const own = c.run('modOwnCard(' + JSON.stringify(report) + ')');
  assert.match(own, /&lt;img src=x/);
  assert.doesNotMatch(own, /<img|Alice/);
  assert.match(own, /href="\/match\/game-1"/);
  // The platform is marked on a report; the switch has both, and "All" in the staff's queue.
  assert.match(own, /class="pill modpf mp-w3c">W3Champions</);
  assert.match(c.run('modQueueCard(' + JSON.stringify({ ...report, platform: 'bnet' }) + ')'), /mp-bnet">Battle\.net</);
  const pressed = html => [...html.matchAll(/data-platform="(\w*)" aria-pressed="(\w+)"/g)].map(m => m[1] + ':' + m[2]);
  assert.deepEqual(pressed(c.run('modPlatformSwitch("bnet")')), ['w3c:false', 'bnet:true']);
  assert.deepEqual(pressed(c.run('modPlatformSwitch("", true)')), [':true', 'w3c:false', 'bnet:false']);
  assert.ok(c.run('isPagePath("/moderation/w3c") && MOD_PLATFORMS.includes(MOD.platform)'));
  // The button in a row of one's own games opens the report form with the game.
  const button = c.run('modGameReport(' + JSON.stringify({ id: 'game "1"/x', src: 'w3c', num: 5 }) + ')');
  assert.match(button, /^<a class="rpbtn hmreport" href="\/moderation\/report\/game\/game%20%221%22%2Fx" title="Report a player of this game" aria-label="Report a player of this game">/);
  assert.match(button, /<span>Report<\/span><\/a>$/);
  assert.ok(c.run('isPagePath("/moderation/report/game/abc")'));
  const games = 'histTable(' + JSON.stringify([{ id: 'g1', src: 'bot', num: 3, status: 'pending', players: [], races: [], start: '2026-11-01T10:00:00Z' }]) + ',"Me#1",';
  assert.match(c.run(games + 'true)'), /href="\/moderation\/report\/game\/g1"/);
  assert.doesNotMatch(c.run(games + 'false)'), /hmreport/);
  const sets = html => [...html.matchAll(/data-set="(\w+)"/g)].map(m => m[1]);
  assert.deepEqual(sets(c.run('modQueueCard(' + JSON.stringify(report) + ')')), ['work', 'resolved', 'rejected']);
  assert.deepEqual(sets(c.run('modQueueCard(' + JSON.stringify({ ...report, status: 'work' }) + ')')), ['resolved', 'rejected', 'new']);
  assert.deepEqual(sets(c.run('modQueueCard(' + JSON.stringify({ ...report, status: 'rejected', answer: '"quoted" </textarea>' }) + ')')), ['rejected', 'new']);
  assert.doesNotMatch(c.run('modQueueCard(' + JSON.stringify({ ...report, answer: '</textarea><b>' }) + ')'), /<\/textarea><b>/);
  assert.equal(c.run('notifyText(' + JSON.stringify({ kind: 'report_new', by: 'Alice#1234', report: { id: 7, target: 'Bob#1234' } }) + ')'),
    'Alice filed a report on <b>Bob</b>');
  assert.equal(c.run('notifyText(' + JSON.stringify({ kind: 'report_done', by: null, report: { id: 7, target: 'Bob#1234', status: 'rejected' } }) + ')'),
    'Your report on <b>Bob</b> is decided: rejected');
});
