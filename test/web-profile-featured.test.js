import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {client} from './web-client-helpers.js';

test('profile features the leading race and four distinct runners up',async()=>{
 const c=await client();
 const html=c.run(`profileCareerShowcase({raceList:[{c:'A19B',n:8,wr:75},{c:'A190',n:6,wr:50},{c:'A19L',n:4,wr:25},{c:'A197',n:2,wr:50},{c:'A198',n:1,wr:0},{c:'A196',n:1,wr:0}],form:[],rows:[],mine:[]})`);
 assert.match(html,/data-race="A19B"/);
 assert.doesNotMatch(html,/chaos\/featured\/|favorite-character/);
 assert.equal((html.match(/class="career-race"/g)||[]).length,4);
 assert.match(html,/Pandaren/);
 assert.match(html,/Venthyr/);
 assert.match(html,/Dwarf/);
 assert.doesNotMatch(html,/Human/);
});
test('empty history does not invent a favorite character',async()=>{
 const c=await client();
 assert.doesNotMatch(c.run('profileCareerShowcase({raceList:[],form:[],rows:[],mine:[]})'),/class="profile-favorite"/);
});
test('every map race has a featured character asset',async()=>{
 const c=await client(),mapping=c.run('PROFILE_RACE_ART');
 assert.equal(Object.keys(mapping).length,22);
 for(const [code,key] of Object.entries(mapping)){
  assert.ok(c.run(`G.races[${JSON.stringify(code)}]`),code);
  assert.ok((await fs.stat(new URL('../public/assets/chaos/units/'+key+'.mdx',import.meta.url))).size>1000,key);
 }
});
