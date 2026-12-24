import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CODE, abilitiesOf, isPlaceholder, withCodes, withNumbers, worded } from '../tools/kb-text-numbers.mjs';
import { parseObjects } from '../tools/w3obj.mjs';

const root = new URL('../', import.meta.url);
// A map with Thunder Clap changed, a copy of it with numbers of its own, and the abilities
// whose numbers are elsewhere: in the game's table, in a unit, in a script, nowhere.
const map = abilitiesOf({
  objects: {
    AHtc: { base: null, mods: {}, data: { A: [175, 200], C: [0.10000000149011612, 0.12] } },
    A27V: { base: 'AHtc', mods: { adur: [6] }, data: { A: [50], C: [0.15] } },
    AEev: { base: null, mods: {}, data: { A: [0] } },
    AM75: { base: 'Ainf', mods: { adur: [0] }, data: { A: [0], B: [0] } },
    dsrg: { base: 'ACs8', mods: { adur: [0], Osf1: ['durg'] }, data: { B: [1] } },
  },
  table: { A21M: { alias: 'A21M', code: 'AOcr', DataA1: 25, DataB1: 2.5 } },
  units: { durg: { base: 'nsw1', mods: { uhpm: 400, ua1b: 22, ua1d: 1, ua1s: 5 } } },
}, {
  ability: {
    AHtc: { code: 'AHtc', Dur1: 5, DataA1: 60, DataC1: 0.5 }, AOcr: { code: 'AOcr', DataA1: 15, DataB1: 2 }, AEev: { code: 'AEev', DataA1: 0.1 },
    Ainf: { code: 'Ainf', DataA1: 0.1, DataB1: 5, Dur1: 60 }, ACs8: { code: 'AOsf', DataB1: 2, Dur1: 60, UnitID1: 'nsw1' },
  },
  unit: { nsw1: { realHP: 200, dmgplus1: 10, dice1: 1, sides1: 2 } },
});
const text = (id, s) => withNumbers(map, id, s);

test('a number named by its place in the data becomes the ability\'s own at the first level', () => {
  assert.equal(text('AHtc', 'dealing <AHtc,DataA1> damage'), 'dealing 175 damage');
  // ",%" is a share shown in percent, without the tail a stored fraction has.
  assert.equal(text('AHtc', 'slowing by <AHtc,DataC1,%>%'), 'slowing by 10%');
  // The wiki's text of a higher level, of several run together, and a field the map leaves to the game.
  assert.equal(text('AHtc', 'dealing <AHtc,DataA4>, <AHtc,DataC4,%>% for <AHtc,Dur4> s'), 'dealing 175, 10% for 5 s');
  assert.equal(text('AHtc', '<AHtc,DataA1> damage.","<AHtc,DataA2> damage.'), '175 damage.');
  // A copy still names the ability it was made of; an optimized map has its numbers in a table.
  assert.equal(text('A27V', 'dealing <AHtc,DataA1>, <AHtc,DataC1,%>% for <AHtc,Dur1> s'), 'dealing 50, 15% for 6 s');
  assert.equal(text('A21M', '<AOcr,DataA1>% to do <AOcr,DataB1> times damage'), '25% to do 2.5 times damage');
  // Another kind of ability is read as written, for an id the map does not have too.
  assert.equal(text('A21M', 'dealing <AHtc,DataA1>'), 'dealing 175');
  assert.equal(text('AM6i', 'dealing <AHtc,DataA1>'), 'dealing 175');
});

test('a number in a unit, in the map\'s script or nowhere', () => {
  assert.equal(text('dsrg', '<ACs8,DataB1> beasts of <nsw1,realHP> hit points, <nsw1,mindmg1> - <nsw1,maxdmg1> damage, for <ACs8,Dur1> seconds'),
    '1 beasts of 400 hit points, 23 - 27 damage, for <ACs8,Dur1> seconds');
  assert.equal(text('AEev', 'a <AEev,DataA4,%>% chance'), 'a 12% chance');
  assert.equal(text('AM75', '<Ainf,DataA1,%>% damage, <Ainf,DataB1> armor'), '<Ainf,DataA1,%>% damage, <Ainf,DataB1> armor');
  assert.equal(text('zzzz', 'dealing <zzzz,DataA1>'), 'dealing <zzzz,DataA1>');
});

test('a placeholder of the map\'s authors gets its text, with the numbers of that version', () => {
  const bash = (chance) => abilitiesOf({ objects: { A1BD: { base: 'AHbh', mods: { adur: [3] }, data: { A: [chance], C: [300] } } }, table: {}, units: {} },
    { ability: { AHbh: { code: 'AHbh', DataA1: 20, DataC1: 25, Dur1: 2 } }, unit: {} });
  assert.equal(worded(bash(20), 'A1BD', 'Fuck You COCKJOE'), 'Gives a 20% chance on attack to deal 300 bonus damage and stun the target for 3 seconds.');
  assert.equal(worded(bash(10), 'A1BD', 'Fuck You COCKJOE'), 'Gives a 10% chance on attack to deal 300 bonus damage and stun the target for 3 seconds.');
  // A map that has a text of its own keeps it.
  assert.equal(worded(bash(20), 'A1BD', '25% chance on attack to stun the target.'), '25% chance on attack to stun the target.');
  // The import of a new version knows the ability by it, and nothing else is taken for it.
  assert.deepEqual([['A1BD', 'Fuck You COCKJOE'], ['A1BD', 'Bash'], ['A1BD', undefined], ['A1AZ', 'Fuck You COCKJOE'], ['A1AZ', undefined]].map((a) => isPlaceholder(...a)), [true, false, false, false, false]);
});

test('an ability\'s numbers are read by the column of the game\'s table', () => {
  const part = [], int = (n) => part.push(Buffer.from(new Int32Array([n]).buffer)), real = (n) => part.push(Buffer.from(new Float32Array([n]).buffer)), id = (s) => part.push(Buffer.from(s, 'latin1'));
  int(2), int(0), int(1), id('AHtc'), id('A27V'), int(3);
  for (const [field, level, column, v] of [['Htc1', 1, 1, 50], ['Htc3', 2, 3, 0.25], ['adur', 1, 0, 6]]) id(field), int(2), int(level), int(column), real(v), int(0);
  const { A27V } = parseObjects(Buffer.concat(part), true);
  assert.deepEqual(A27V, { id: 'A27V', base: 'AHtc', mods: { Htc1: [50], Htc3: [, 0.25], adur: [6] }, data: { A: [50], C: [, 0.25] } });
});

test('no version of the map has a code left where the number is known, and the codes can be put back', () => {
  const left = new Set(), { versions } = JSON.parse(fs.readFileSync(new URL('tools/kb-text-codes.json', root), 'utf8')), restored = {};
  const texts = (o, each) => {
    if (Array.isArray(o)) return o.forEach((x) => texts(x, each));
    if (!o || typeof o !== 'object') return;
    typeof o.description === 'string' && each(o);
    Object.values(o).forEach((x) => texts(x, each));
  };
  const dirs = ['web/kb', ...fs.readdirSync(new URL('public/assets/kb-v1', root)).filter((d) => /^\d/.test(d)).map((d) => 'public/assets/kb-v1/' + d)];
  for (const dir of dirs) for (const f of fs.readdirSync(new URL(dir, root)).filter((f) => f.endsWith('.json'))) {
    const pack = JSON.parse(fs.readFileSync(new URL(`${dir}/${f}`, root), 'utf8'));
    if (!pack.data) continue;
    texts(pack.data, (o) => { for (const [code] of o.description.matchAll(CODE)) left.add(`${dir.split('/').pop()} ${o.id} ${code}`); });
    withCodes(dir, pack);
    texts(pack.data, (o) => o.description.match(CODE) && ((restored[dir] ||= new Set()).add(o.id)));
  }
  // The dwarves' golem stays for good; the taurens' Inner Fire is only a button for a script.
  assert.deepEqual([...left].filter((s) => !/ dsrg <ACs8,Dur1>$| AM\S\S <Ainf,(DataA1,%|DataB1|Dur1)>$/.test(s)), [], 'run tools/kb-text-numbers.mjs after anything that writes the texts anew');
  for (const dir of dirs) assert.deepEqual([...(restored[dir] ?? [])].sort(), Object.keys(versions[dir] ?? {}).sort(), dir);
});

test('no version of the map and no changelog shows the placeholder', () => {
  const left = [];
  for (const dir of ['web/kb', ...fs.readdirSync(new URL('public/assets/kb-v1', root)).map((d) => 'public/assets/kb-v1/' + d)])
    for (const f of fs.readdirSync(new URL(dir, root)).filter((f) => f.endsWith('.json')))
      if (/cockjoe/i.test(fs.readFileSync(new URL(`${dir}/${f}`, root), 'utf8'))) left.push(`${dir}/${f}`);
  assert.deepEqual(left, [], 'run tools/kb-text-numbers.mjs after anything that writes the texts anew');
});
