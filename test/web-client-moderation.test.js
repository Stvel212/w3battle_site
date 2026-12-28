import test from 'node:test';
import assert from 'node:assert/strict';
import { client, languagePacks } from './web-client-helpers.js';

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

test('the staff\'s actions in the log and the terms of punishments are told in the visitor\'s language, also when it comes late', async () => {
  const c = await client({ languagePacks: { en: languagePacks.en } }), face = c.context.window.W3_INTERFACE;
  for (const locale of Object.keys(face.navigation)) {
    face.packs[locale] = languagePacks[locale];
    face.adopt(locale);
    c.run('lang=' + JSON.stringify(locale));
    const said = (text) => { assert.ok(languagePacks[locale][text], locale + ': ' + text); return languagePacks[locale][text]; };
    assert.equal(c.run('adActLabel("report.resolved")'), said('resolved a report'), locale);
    assert.equal(c.run('adActLabel("tour.org.add")'), said('as the organizer,') + ' ' + said('added a player to'), locale);
    assert.equal(c.run('modTermFor(3, "insult")'), said('{t} mute').replace('{t}', said('3 days')), locale);
    assert.equal(c.run('modTermFor(-1, "leave")'), said('permanent ban'), locale);
    assert.equal(c.run('muteWhy("#11: a 3-day mute")'), '#11: ' + said('{t} mute').replace('{t}', said('3 days')), locale);
    assert.equal(c.run('muteWhy("#11: <b>own words</b>")'), '#11: &lt;b&gt;own words&lt;/b&gt;', locale);
    assert.equal(c.run('forumNames({ cats: [{ title: "General", sections: [{ title: "Off-topic", desc: "x" }] }] }).cats[0].title'), said('General'), locale);
  }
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
  // Appeals: the player a report was resolved against gets the form, then their appeal in its place.
  const against = { id: 7, platform: 'bnet', reason: 'leave', text: '<b>left</b>', match: null, answer: 'Muted.', decided: Date.UTC(2026, 10, 2), appeal: null };
  const appeal = { text: 'I was <i>disconnected</i>.', at: Date.UTC(2026, 10, 3), status: 'open', answer: '', decided: null };
  assert.match(c.run('modAgainstCard(' + JSON.stringify(against) + ')'), /<form class="modappealform">[^]*&lt;b&gt;left|&lt;b&gt;left[^]*<form class="modappealform">/);
  const appealed = c.run('modAgainstCard(' + JSON.stringify({ ...against, appeal }) + ')');
  // Who filed it and the punishment with its term.
  const shown = c.run('modAgainstCard(' + JSON.stringify({ ...against, reason: 'insult', by: 'Al<i>', punishment: { days: 90, kind: null, cancelled: false } }) + ')');
  assert.match(shown, /Filed by Al&lt;i&gt;/);
  assert.match(shown, /<b>Punishment:<\/b> 3 months mute<\/p>/);
  assert.match(c.run('modAgainstCard(' + JSON.stringify({ ...against, punishment: { days: 1, kind: 'ban', cancelled: true } }) + ')'), /modrec-off[^]*1 day ban · taken back/);
  assert.match(appealed, /class="pill modst ma-open">Waiting</);
  assert.match(appealed, /I was &lt;i&gt;disconnected/);
  assert.doesNotMatch(appealed, /<form|<i>/);
  // The staff: one who may answer the appeal gets the two decisions in place of the report's buttons, another a note.
  const setsOf = html => [...html.matchAll(/data-set="(\w+)"/g)].map(m => m[1]);
  const queued = { ...report, status: 'resolved', answer: 'Muted.', appeal: { ...appeal, judge: null } };
  const forJudge = c.run('modQueueCard(' + JSON.stringify({ ...queued, canJudge: true }) + ')'), forOther = c.run('modQueueCard(' + JSON.stringify({ ...queued, canJudge: false }) + ')');
  assert.deepEqual([[...forJudge.matchAll(/data-judge="(\w+)"/g)].map(m => m[1]), setsOf(forJudge), setsOf(forOther)], [['granted', 'denied'], [], []]);
  assert.doesNotMatch(forOther, /data-judge=/);
  assert.match(forOther, /Another moderator answers this appeal/);
  const answered = c.run('modQueueCard(' + JSON.stringify({ ...queued, canJudge: false, appeal: { ...appeal, status: 'denied', answer: 'Stands.', decided: Date.UTC(2026, 10, 4), judge: 'Owner#1234' } }) + ')');
  assert.deepEqual(setsOf(answered), ['resolved', 'new'], 'answered, the report has its buttons again');
  assert.match(answered, /Denied: Owner, /);
  assert.match(c.run('modOwnCard(' + JSON.stringify({ ...report, overturned: true }) + ')'), /overturned on the player's appeal/);
  const told = n => c.run('notifyText(' + JSON.stringify(n) + ')');
  assert.equal(told({ kind: 'report_against', by: null, report: { id: 7, reason: 'leave' } }), 'A report on you was resolved: <b>§5 Leaving, AFK</b>. You can appeal');
  assert.equal(told({ kind: 'appeal_new', by: 'Bob#1234', report: { id: 7 } }), 'Bob appealed report #7');
  assert.equal(told({ kind: 'appeal_done', by: null, report: { id: 7, status: 'granted' } }), 'Your appeal on report #7 is granted');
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
  // The players' earlier history: the file as the server takes it, the list's card and the line under a report.
  const dmsg = { date: '2026-02-02', by: 'Rep<i>orter', text: 'Player: https://www.w3champions.com/player/Bad%231234\nleft <b>early</b>', files: ['g.w3g'], url: 'x' };
  const file = { players: [
    { battletag: ' Bad#1234 ', punishments: [{ punishment: '1 month <b>ban</b>', date: '2026-02-03', by: 'Stvel', message: 'https://discord.com/channels/1/2/3', report: dmsg, said: null }, { punishment: '  ' }],
      reports: 3, reporters: 2, passedOn: 1, first: '2026-01-01', last: '2026-02-02', reasons: ['toxic', ''], messages: [dmsg, 'https://discord.com/channels/1/2/4', { date: 'x', text: '' }] },
    { battletag: 'Clean#1234', punishments: [], reports: 0, passedOn: 0 }, { battletag: 'Reported#1234', punishments: [], reports: 5, passedOn: 3 }] };
  const payload = JSON.parse(c.run('JSON.stringify(modPastPayload(' + JSON.stringify(file) + '))'));
  const kept = { date: '2026-02-02', by: 'Rep<i>orter', text: dmsg.text, files: ['g.w3g'] };
  assert.deepEqual(payload, [{ battletag: 'Bad#1234', punishments: [{ date: '2026-02-03', text: '1 month <b>ban</b>', by: 'Stvel', said: null, report: kept }],
    reports: 3, reporters: 2, passedOn: 1, first: '2026-01-01', last: '2026-02-02', reasons: ['toxic'], messages: [kept] }], 'only the banned or muted are kept, and an empty message is left out');
  assert.throws(() => c.run('modPastPayload({ players: [] })'), /bad_history/);
  // Parts of fifty players at most, and of some 200 KB.
  assert.deepEqual(JSON.parse(c.run('JSON.stringify(modPastParts(Array.from({ length: 120 }, (_, i) => ({ i }))).map((p) => p.length))')), [50, 50, 20]);
  assert.deepEqual(JSON.parse(c.run('JSON.stringify(modPastParts(Array.from({ length: 5 }, () => ({ t: "я".repeat(20000) }))).map((p) => p.length))')), [3, 2]);
  const card = c.run('modPastCard(' + JSON.stringify(payload[0]) + ')');
  assert.match(card, /1 month &lt;b&gt;ban/);
  assert.doesNotMatch(card, /<b>ban|<b>early|<i>orter|discord.com|href="http/);
  assert.match(card, /In answer to the report:[^]*Rep&lt;i&gt;orter[^]*Player: <b>Bad#1234<\/b>\nleft &lt;b&gt;early[^]*Files: g.w3g/);
  assert.match(card, /<details class="modpastall"><summary class="small">Messages from Discord \(1\)/);
  assert.match(c.run('modPastCard(' + JSON.stringify(payload[0]) + ', true)'), /<details class="modpastall" open>/, 'open when the search finds one player');
  assert.match(c.run('modPastText("https://w3champions.com/player/%3Cb%3E%231")'), /^<b>&lt;b&gt;#1<\/b>$/, 'a decoded tag is escaped');
  assert.match(card, /Punishments: 1[^]*Reports: 3, from 2 players[^]*moderators' notes: 1/);
  const line = h => c.run('modPastLine(' + JSON.stringify({ ...report, history: h }) + ')');
  assert.equal(line(null), '');
  assert.equal(line({ punishments: [], reports: 0, reporters: 0, passedOn: 0, site: 1, siteResolved: 0 }), '', 'the only report on the site says nothing new');
  const known = line({ punishments: [{ text: '<i>ban</i>', date: '2026-02-03' }], reports: 3, reporters: 2, passedOn: 0, site: 2, siteResolved: 1 });
  // One punishment a line: what it was, then the rule, the day and the moderator.
  assert.match(known, /punishments: 1<\/b>[^]*<li><b class="modpastp">&lt;i&gt;ban&lt;\/i&gt;<\/b> <span class="muted">2026-02-03<\/span><\/li>[^]*reports in Discord: 3 from 2 players · reports on the site: 2, resolved 1/);
  assert.match(line({ punishments: [{ text: '1 month mute — §6 Toxicity', date: '2026-08-04', by: 'ERS' }], reports: 0, reporters: 0, passedOn: 0, site: 1, siteResolved: 0 }),
    /<li><b class="modpastp">1 month mute<\/b> — §6 Toxicity <span class="muted">2026-08-04 · ERS<\/span><\/li>/);
  // A moderator's "Report <tag>" line: "Punished" in the card; under a report, the five latest with the moderator.
  const marks = Array.from({ length: 7 }, (_, i) => ({ text: 'punished', date: '2026-0' + (5 - i) + '-01', by: 'Ag<b>enie' }));
  assert.match(c.run('modPastCard(' + JSON.stringify({ ...payload[0], punishments: marks.slice(0, 1) }) + ')'), /<li><b>Punished<\/b> <span class="muted small">2026-05-01 · Ag&lt;b&gt;enie/);
  assert.match(line({ punishments: marks, reports: 0, reporters: 0, passedOn: 0, site: 1, siteResolved: 0 }),
    /punishments: 7<\/b>[^]*(<li><b class="modpastp">Punished<\/b> <span class="muted">2026-0\d-01 · Ag&lt;b&gt;enie<\/span><\/li>){5}<li class="muted">and 2 more<\/li>/);
  assert.match(known, /data-history="Bob#1234"/);
  assert.match(line({ punishments: [], reports: 0, reporters: 0, passedOn: 0, site: 3, siteResolved: 0 }), /^(?![^]*data-history)[^]*reports on the site: 3/, 'no link where the file knows nothing');
  assert.doesNotMatch(line({ punishments: [], reports: 4, reporters: 2, passedOn: 1, site: 1, siteResolved: 0 }), /data-history/, 'the history lists only the punished');
  // A chat offence is a mute, an offence in the game a ban; a warning and "other" say only the term.
  assert.deepEqual([...c.run('[modTermFor(90, "insult"), modTermFor(-1, "manipulation"), modTermFor(7, "leave"), modTermFor(0, "insult"), modTermFor(30, "other")]')],
    ['3 months mute', 'permanent mute', '7 days ban', 'a warning', '1 month']);
  assert.equal(c.run('modTermFor(1, "manipulation", "ban")'), '1 day ban', 'for manipulation the moderator chose a ban');
  // A decision of two: both are told, but two warnings are one.
  assert.deepEqual([...c.run('[[0, 0], [1, 0], [0, 7]].map(([a, b]) => modGivenTerm({ days: a, kind: "mute", second: { days: b, kind: "ban" } }, "insult"))')],
    ['a warning', '1 day mute + a warning', 'a warning + 7 days ban']);
  // The player's page on W3Champions, where the punishment is given.
  assert.match(c.run('modW3c("Herkamen#2642")'), /href="https:\/\/w3champions\.com\/player\/Herkamen%232642" target="_blank"/);
});
