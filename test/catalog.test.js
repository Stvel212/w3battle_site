import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {timelineDisplayCode} from '../web/catalog-display.js';
import {applyCatalogBuild, selectCatalogBuild} from '../web/catalog-build.js';

const base = new URL('../web/games/survival-chaos/', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL(name, base), 'utf8'));
const shards = Array.from({length:10}, (_, i) => read(`codes-${i}.json`));
const codes = Object.assign({}, ...shards);
const manifest = read('catalog-manifest.json');
const races = read('raceObjects-0.json');
const builds = read('catalog-builds.json');

test('the complete active roster has named illustrated bonuses, buildings, researches and choices', () => {
  assert.equal(Object.keys(manifest.races).length, 22);
  assert.equal(shards.reduce((n, s) => n + Object.keys(s).length, 0), Object.keys(codes).length, 'no duplicate IDs across shards');
  for (const row of Object.values(manifest.races)) {
    assert.equal(Object.keys(row).filter(k => k.startsWith('bonus[')).length, 12);
    for (const [role, id] of Object.entries(row)) {
      if (!id || ['auraPickId', 'raceInfoId'].includes(role)) continue;
      assert.ok(codes[id], `${role}: ${id}`);
      if (role.startsWith('bonus[')) assert.equal(codes[id].k, 'bonus', id);
    }
  }
  for (const id of manifest.required) {
    const entry = codes[id];
    assert.ok(entry && entry.n !== id && entry.n.trim(), id);
    assert.ok(Number.isInteger(entry.i) && entry.i >= 0 && entry.i < manifest.icons, id);
  }
  for (const [id, entry] of Object.entries(codes)) {
    assert.doesNotMatch(entry.n + (entry.d || ''), /\|c[0-9a-f]{8}|\|r|\|n|TRIGSTR_|<[^>]+>/i, id);
    assert.ok(Number.isInteger(entry.i) && entry.i < manifest.icons, id);
  }
});

test('match 374 shows choices, not raw IDs or generic building names', () => {
  const expected = {e00I:'Shieldbreaker', ndch:'Dark Iron War Machine', h032:'Veteran Scum', n01Y:'Troll Manticore', n02O:'Axemen'};
  const context = {G:{codes, races:{}, cols:24}, lang:'en', esc:s=>String(s)};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(new URL('../web/modules/00-core-03.js', import.meta.url), 'utf8'), context);
  for (const [id, label] of Object.entries(expected)) {
    assert.equal(context.codeName(id), label);
    assert.match(context.icon(id), /background-position/);
    assert.doesNotMatch(context.icon(id), /\bic blank\b/);
    assert.ok(codes[id].d.length > 50);
  }
  assert.equal(codes.Ewrd.n, 'Warden');
  assert.equal(codes.HM09.n, 'Dark Knight');
  assert.equal(codes.A24L.n, 'Shiny Bag');
  assert.equal(codes.A0R5.n, 'Teleport');
});

test('all rawcodes observed in the public archive have readable catalogue entries', () => {
  const historical = JSON.parse(fs.readFileSync(new URL('./fixtures/catalog-observed-20261025.json', import.meta.url),'utf8'));
  for (const id of historical) {
    const variants=[id,...builds.map(b=>b.codes[id])].filter(Boolean);
    assert.ok(variants.some(key=>codes[key] && codes[key].n !== id && Number.isInteger(codes[key].i)),id);
  }
  const raceDescriptions=Object.assign({},read('races-0.json'),read('races-1.json'));
  assert.ok(raceDescriptions.A19E.sec.Units.includes('-5% attack rate'));
  assert.ok(!raceDescriptions.A19E.sec.Units.includes('-10% attack rate'));
});

test('reused rawcodes keep their meaning in old games, even with a 1.59a version label', () => {
  const fixtures=JSON.parse(fs.readFileSync(new URL('./fixtures/catalog-build-matches.json',import.meta.url),'utf8'));
  for(const fixture of fixtures){
    const raw=JSON.stringify(fixture.match);
    const mapped=applyCatalogBuild(structuredClone(fixture.match),builds);
    assert.equal(mapped.catalogBuild,fixture.build,String(fixture.number));
    assert.equal(JSON.stringify(fixture.match),raw);
    for(const event of mapped.tl?.e||[]){
      assert.ok(codes[event[2]],`${fixture.number}: ${event[4]}`);
      if(mapped.catalogBuild==='legacy0' && event[4]==='AM2s')assert.match(codes[event[2]].n,/^Black Magic(?: \(Lv1\))?$/);
      if(mapped.catalogBuild==='legacy0' && event[4]==='x00q' && event[1]==='UNIT_BUY')assert.equal(codes[event[2]].n,'Exalted Oracles');
      if(event[4]==='x00|' && event[1]==='PICK_BONUS')assert.equal(codes[event[2]].n,'Lavablood Hurler');
    }
  }
  assert.equal(fixtures.find(f=>f.number===288).build,'legacy1');
  assert.equal(fixtures.find(f=>f.number===374).build,'current');
  assert.equal(codes.A350.n,'Blue Scales (Pick Bonus)');
  assert.equal(codes.A351.n,'Blind Rage (Pick Bonus)');
  assert.equal(codes.A350.k,'upgrade');
  assert.equal(codes.A351.k,'upgrade');
});

test('historical building IDs resolve by race and event without modifying source data', () => {
  const p = [{slot:0,race:'A193'}];
  const e = [0,'UP_FORT3','x00m',123400];
  const before = JSON.stringify(e);
  assert.equal(codes[timelineDisplayCode(e,p,races,codes)].n, 'Fort (Lv3)');
  assert.equal(JSON.stringify(e),before);
  assert.equal(timelineDisplayCode([0,'HERO_BUY','HM09',12],p,races,codes),'HM09');
  assert.equal(timelineDisplayCode(e,[],races,codes),'x00m');
  const old = [0,'UP_BARRACK2','x02u',123400];
  assert.equal(codes[timelineDisplayCode(old,p,races,codes)].n,'Mercenary Camp (Lv2)');
});

test('timeline race changes are applied in order, including records without a final card', () => {
  const first=[0,'INITIAL_RACE','A198',100];
  const before=[0,'UP_BARRACK2','old1',200];
  const repick=[0,'REPICK_RACE','A193',300];
  const after=[0,'UP_BARRACK2','old2',400];
  const events=[first,before,repick,after];
  assert.equal(timelineDisplayCode(before,[],races,codes,events),races.A198.barrack2);
  assert.equal(timelineDisplayCode(after,[],races,codes,events),races.A193.barrack2);
});

test("a game's build is chosen as by listing every row's entries, which the page did for every bonus of every game", () => {
  // The rule as it was written before the bonus codes of a row were found once (web/catalog-build.js).
  const roles = {UP_FORT2:'castle2',UP_FORT3:'castle3',UP_BARRACK2:'barrack2',UP_BARRACK3:'barrack3',UP_BARRACK4:'barrack4'};
  const listed = (match, all) => {
    const events = match.tl?.e || [];
    const candidates = all.filter(build => {
      const races = Object.fromEntries(match.players.map(p => [p.slot, p.initRace || p.race]));
      for (const [slot, type, raw] of events) {
        if (type === 'INITIAL_RACE' || type === 'REPICK_RACE') races[slot] = raw;
        const row = build.races[races[slot]];
        if (!row) continue;
        if (roles[type] && row[roles[type]] !== raw) return false;
        if (type === 'PICK_BONUS' && !Object.entries(row).some(([role, code]) => role.startsWith('bonus[') && code === raw)) return false;
      }
      for (const player of match.players) {
        const row = build.races[player.race];
        if (row && player.bonus.some(raw => !Object.entries(row).some(([role, code]) => role.startsWith('bonus[') && code === raw))) return false;
      }
      return true;
    });
    if (candidates.length === 1) return candidates[0];
    return candidates.find(b => b.map.endsWith(`_${match.ver}.w3x`)) || candidates.at(-1) || all.at(-1);
  };
  const fixtures = JSON.parse(fs.readFileSync(new URL('./fixtures/catalog-build-matches.json', import.meta.url), 'utf8'));
  const games = fixtures.map(fixture => fixture.match);
  // Every bonus of every race of every build, alone and beside one that no build has; and codes that are not
  // bonuses of the row: a building of it, a name every object has, nothing.
  for (const build of builds) for (const [race, row] of Object.entries(build.races)) {
    const bonuses = Object.entries(row).filter(([role]) => role.startsWith('bonus[')).map(([, code]) => code);
    for (const bonus of [...bonuses.map(code => [code]), bonuses, [bonuses[0], 'zzzz'], [row.castle2], ['constructor'], ['toString'], [undefined], []])
      for (const ver of ['1.59', '1.59a', 'unknown'])
        games.push({ver, players:[{slot:0, race, bonus}, {slot:1, race:'none', bonus:['zzzz']}],
          tl:{e:[[0,'PICK_BONUS',bonus[0]], [0,'UP_FORT2',row.castle2], [1,'REPICK_RACE',race], [1,'PICK_BONUS',bonuses.at(-1)]]}});
  }
  assert.ok(games.length > 1000);
  const chosen = new Set();
  for (const game of games) {
    const build = selectCatalogBuild(game, builds);
    assert.equal(build, listed(game, builds), JSON.stringify(game).slice(0, 200));
    chosen.add(build.id);
  }
  assert.deepEqual([...chosen].sort(), builds.map(build => build.id).sort(), 'the games tried choose every build');
});

// A code's icon may be a cell of a knowledge base sprite (x: version, race file, left, top, sprite width and
// height): the sprite's size is stored with it, so a rebuilt sprite (new icons make it taller) must be followed here.
test('catalog icons from knowledge base sprites match the sprites as they are now', () => {
  const kb = new URL('../public/assets/kb-v1/', import.meta.url), packs = {};
  const cells = Object.entries(codes).filter(([, e]) => Array.isArray(e?.x));
  assert.ok(cells.length > 0);
  for (const [code, e] of cells) {
    const [ver, file, left, top, w, h] = e.x;
    const pack = packs[ver + '/' + file] ||= JSON.parse(fs.readFileSync(new URL(`${ver}/${file}.json`, kb), 'utf8'));
    assert.deepEqual([w, h], [pack.sprite.w, pack.sprite.h], `${code}: the size of ${ver}/${file}.webp`);
    assert.ok(Object.values(pack.icons).some(([x, y]) => x === left && y === top), `${code}: no icon at ${left},${top} of ${ver}/${file}`);
  }
});
