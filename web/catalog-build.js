const roles = {UP_FORT2:'castle2',UP_FORT3:'castle3',UP_BARRACK2:'barrack2',UP_BARRACK3:'barrack3',UP_BARRACK4:'barrack4'};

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
      if(type==='PICK_BONUS' && !Object.entries(row).some(([role,code])=>role.startsWith('bonus[') && code===raw)) return false;
    }
    for(const player of match.players){
      const row=build.races[player.race];
      if(row && player.bonus.some(raw=>!Object.entries(row).some(([role,code])=>role.startsWith('bonus[') && code===raw))) return false;
    }
    return true;
  });
  if(candidates.length===1) return candidates[0];
  // A reported version is used only when the actual records do not contradict it.
  return candidates.find(b=>b.map.endsWith(`_${match.ver}.w3x`)) || candidates.at(-1) || latest;
}

export function applyCatalogBuild(match, builds) {
  const build=selectCatalogBuild(match,builds);
  const resolve=code=>build.codes[code] || code;
  match.catalogBuild=build.id;
  for(const player of match.players){
    player.rawBonus=[...player.bonus];
    player.rawAura=player.aura;
    player.rawUltimate=player.ult;
    player.bonus=player.bonus.map(resolve);
    player.aura=resolve(player.aura);
    player.ult=resolve(player.ult);
  }
  if(match.tl) match.tl.e=match.tl.e.map(event=>[event[0],event[1],resolve(event[2]),event[3],event[2]]);
  return match;
}
