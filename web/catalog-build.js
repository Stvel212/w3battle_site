const roles = {UP_FORT2:'castle2',UP_FORT3:'castle3',UP_BARRACK2:'barrack2',UP_BARRACK3:'barrack3',UP_BARRACK4:'barrack4'};

// The codes a race's row lists as bonuses, found once a row. They were looked for by listing all of the row's
// 47 entries again for every bonus of every player of every game, against every build: 0.4 s of a first
// visit's 6,000 games, the largest single piece of work the page did then. A row is the catalogue's own
// object and is never changed.
const bonusCodes = new WeakMap();
function isBonus(row, code) {
  let codes = bonusCodes.get(row);
  if (!codes) {
    codes = new Set();
    for (const role of Object.keys(row)) if (role.startsWith('bonus[')) codes.add(row[role]);
    bonusCodes.set(row, codes);
  }
  return codes.has(code);
}

export function selectCatalogBuild(match, builds) {
  const latest=builds.at(-1);
  const events=match.tl?.e || [];
  const candidates=builds.filter(build=>{
    const races=Object.fromEntries(match.players.map(p=>[p.slot,p.initRace || p.race]));
    for(const event of events){
      const [slot,type,raw]=event;
      if(type==='INITIAL_RACE' || type==='REPICK_RACE') races[slot]=raw;
      const row=build.races[races[slot]];
      if(!row) continue;
      if(roles[type] && row[roles[type]]!==raw) return false;
      if(type==='PICK_BONUS' && !isBonus(row,raw)) return false;
    }
    for(const player of match.players){
      const row=build.races[player.race];
      if(row && player.bonus.some(raw=>!isBonus(row,raw))) return false;
    }
    return true;
  });
  if(candidates.length===1) return candidates[0];
  // A reported version is used only when the actual records do not contradict it.
  return candidates.find(b=>b.map.endsWith(`_${match.ver}.w3x`)) || candidates.at(-1) || latest;
}

// Codes the 1.59b map gives to bonuses that the site's catalog knows under another code: x00q, in the games of 1.59b, is the Draconid's
// Lavablood Hurler bonus (x010 in the catalog), while the catalog's x00q is a Fort (Lv3). Used in the bonus slots only.
const BONUS_ALIAS = {x00q: 'x010'};

export function applyCatalogBuild(match, builds) {
  const build=selectCatalogBuild(match,builds);
  const resolve=code=>build.codes[code] || code;
  const resolveBonus=code=>build.codes[code] || BONUS_ALIAS[code] || code;
  match.catalogBuild=build.id;
  for(const player of match.players){
    player.rawBonus=[...player.bonus];
    player.rawAura=player.aura;
    player.rawUltimate=player.ult;
    player.bonus=player.bonus.map(resolveBonus);
    player.aura=resolve(player.aura);
    player.ult=resolve(player.ult);
  }
  if(match.tl) match.tl.e=match.tl.e.map(event=>[event[0],event[1],event[1]==='PICK_BONUS' ? resolveBonus(event[2]) : resolve(event[2]),event[3],event[2]]);
  return match;
}
