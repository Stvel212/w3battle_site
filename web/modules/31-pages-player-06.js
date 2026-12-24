const PROFILE_COUNTRIES=["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","XK","YE","YT","ZA","ZM","ZW"];
// An answer about a player, or null. One request for all who ask for the same while it is on its way: the header and the
// profile want a player's photo at the same moment, and the browser sends two requests for one address one after the
// other, so the profile waited for it twice as long.
const profileAsked=new Map();
function askProfile(path,tag){
 const url=tag?path+'?tag='+encodeURIComponent(tag):path;
 if(!profileAsked.has(url))profileAsked.set(url,fetch(url,{cache:'no-store'}).then(res=>res.ok?res.json():null).catch(()=>null).finally(()=>profileAsked.delete(url)));
 return profileAsked.get(url);
}
// `known`: the flag, the photo and the words about oneself when the page already has them; the card is then complete as
// it is drawn. Without them it is drawn with all that does not depend on them, the editor's line too, and they are put
// in when they come.
async function mountAccountProfile(tag,isOwner,known){
 const side=app.querySelector('.pside');if(!side)return;
 const profile=app.querySelector('.profile');profile?.classList.add('dota-profile');
 let data=known||{country:'',bio:'',avatar:null};
 const originalAvatar=side.querySelector('.ava')?.outerHTML||'';
 function paint(){const ava=side.querySelector('.ava');if(ava&&data.avatar){ava.innerHTML='<img class="custom-profile-photo" src="'+esc(data.avatar)+("\" alt=\""+esc(uiText("Фото игрока"))+"\">");ava.classList.add('custom-avatar');}const name=side.querySelector('.pname h1');if(name){let flag=name.querySelector('.chosen-country');if(!flag){flag=document.createElement('span');flag.className='chosen-country';(name.querySelector('.profile-player-identity')||name).prepend(flag);}flag.innerHTML=data.country?flagImg(data.country):'';if(data.country)name.querySelectorAll('.player-label [data-country-flag]').forEach(e=>e.hidden=true);}
 let bio=side.querySelector('.profile-bio');if(!bio){bio=document.createElement('p');bio.className='profile-bio';(side.querySelector('.pident')||side.querySelector('.ava'))?.after(bio);}bio.textContent=data.bio||'';bio.hidden=!data.bio;}
 paint();
 const late=known?null:askProfile('/account-profile',tag).then(answer=>{data=answer||data;if(side.isConnected)paint();});
 if(!isOwner)return late;
 const details=document.createElement('details');details.className='profile-editor';details.innerHTML='<summary>✎ '+(uiText("Редактировать профиль","Edit profile"))+("</summary><form><label>"+esc(uiText("Фото профиля"))+"<span class=\"profile-photo-picker\"><span class=\"btn profile-photo-button\" aria-hidden=\"true\">"+esc(uiText("Выбрать файл","Choose file"))+"</span><span class=\"profile-photo-name\" aria-live=\"polite\">"+esc(uiText("Файл не выбран","No file selected"))+"</span><input name=\"photo\" type=\"file\" accept=\"image/jpeg,image/png,image/webp\" aria-label=\""+esc(uiText("Выбрать файл","Choose file"))+"\"></span></label><small>"+esc(uiText("JPG, PNG или WebP, до 8 МБ. Фото будет обрезано по центру."))+"</small><img class=\"photo-preview\" alt=\""+esc(uiText("Предпросмотр"))+"\" hidden><label>"+esc(uiText("Страна"))+"<select name=\"country\"><option value=\"\">"+esc(uiText("Не показывать флаг"))+"</option></select></label><label>"+esc(uiText("О себе"))+"<textarea name=\"bio\" maxlength=\"240\" rows=\"3\" placeholder=\""+esc(uiText("Расскажите о себе"))+"\"></textarea></label><div class=\"profile-editor-actions\"><button class=\"btn primary\" type=\"submit\">"+esc(uiText("Сохранить"))+"</button><button class=\"btn\" type=\"button\" data-cancel>"+esc(uiText("Отмена"))+"</button></div><p role=\"status\" class=\"profile-save-status\"></p></form>");
 const settings=app.querySelector('[data-account-body="settings"]');if(settings){settings.prepend(details);details.open=true;}else (side.querySelector('.pident')||side.querySelector('.ava'))?.after(details);const form=details.querySelector('form'),select=form.elements.country,preview=form.querySelector('.photo-preview'),status=form.querySelector('[role=status]');const names=new Intl.DisplayNames([lang],{type:'region'});const codes=PROFILE_COUNTRIES.map(code=>({code,name:names.of(code)})).sort((a,b)=>a.name.localeCompare(b.name,lang));for(const {code,name}of codes){const option=document.createElement('option');option.value=code;option.textContent=name;select.append(option);}
 const fill=()=>{select.value=data.country||'';form.elements.bio.value=data.bio||'';};fill();
 const photoName=form.querySelector('.profile-photo-name');
 function updatePhotoName(){const name=form.elements.photo.files[0]?.name||uiText('Файл не выбран','No file selected');photoName.textContent=name;form.elements.photo.title=name;}
 updatePhotoName();
 let photoBlob=null,previewURL=null;
 form.elements.photo.onchange=async()=>{updatePhotoName();status.textContent='';if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null;}preview.hidden=true;const file=form.elements.photo.files[0];photoBlob=null;if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024){status.textContent=uiText("Выберите JPG, PNG или WebP до 8 МБ.");return;}try{const bitmap=await createImageBitmap(file);const canvas=document.createElement('canvas');canvas.width=canvas.height=384;const context=canvas.getContext('2d');context.fillStyle='#21191c';context.fillRect(0,0,384,384);const size=Math.min(bitmap.width,bitmap.height);context.drawImage(bitmap,(bitmap.width-size)/2,(bitmap.height-size)/2,size,size,0,0,384,384);bitmap.close();photoBlob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.86));if(previewURL)URL.revokeObjectURL(previewURL);previewURL=URL.createObjectURL(photoBlob);preview.src=previewURL;preview.hidden=false;}catch{status.textContent=uiText("Не удалось прочитать изображение.");}};
 form.querySelector('[data-cancel]').onclick=()=>{details.open=!!window.W3_NEW_DESIGN;form.reset();updatePhotoName();fill();photoBlob=null;preview.hidden=true;status.textContent='';if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null;}profile?.dispatchEvent(new Event('account:cancel'));};
 form.onsubmit=async event=>{event.preventDefault();const save=form.querySelector('[type=submit]');save.disabled=true;status.textContent=uiText("Сохраняем…");try{if(photoBlob){const res=await fetch('/account-profile/avatar',{method:'POST',headers:{'Content-Type':'image/jpeg'},body:photoBlob});if(!res.ok)throw Error(uiText("Не удалось загрузить фото. Попробуйте ещё раз."));data.avatar='/account-profile/avatar?tag='+encodeURIComponent(tag)+'&v='+Date.now();}const update={country:select.value,bio:form.elements.bio.value};const res=await fetch('/account-profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(update)});if(!res.ok)throw Error(uiText("Не удалось сохранить профиль. Проверьте вход в аккаунт."));Object.assign(data,update);paint();photoBlob=null;status.textContent=uiText("Профиль сохранён");if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null;}preview.hidden=true;form.elements.photo.value='';updatePhotoName();}catch(error){status.textContent=error.message;}finally{save.disabled=false;}};
 // Saved before the stored words are here, an empty form would wipe them.
 if(late){form.inert=true;await late;fill();form.inert=false;}
}
// The league emblem with its name under it.
function profileEmblem(p){
 const league=MMR_LEAGUES.find(l=>l[0]===mmrLeague(p));
 return league?'<div class="pemb">'+leagueBadge(p)+'<span class="pemb-n">'+esc(league[1])+'</span></div>':'';
}
const PROFILE_RACE_ART={"A196":"human","A198":"dwarf","A193":"rogue","A19J":"kul_tiras","A197":"orc","A19A":"tauren","A194":"vulpera","A19C":"goblin","A19D":"troll","A195":"satyr","A19E":"demon","A19F":"fel_orc","A19G":"undead","A19L":"venthyr","A199":"night_elf","A19B":"blood_elf","A19H":"naga","A19K":"murloc","A190":"pandaren","A191":"arakkoa","A192":"draconid","A19I":"gnoll"};
function profilePlatform(pool,both){
 const names={ladder:'W3Battle',w3c:'W3Champions'};
 return both?`<div class="career-platform" role="tablist">${['ladder','w3c'].map(k=>`<button type="button" role="tab" data-profile-pool="${k}" aria-selected="${pool===k}">${names[k]}</button>`).join('')}</div>`:`<div class="career-platform"><span>${names[pool]}</span></div>`;
}
function profileFavoriteRace(race,pool,both){
 if(!race)return '';
 const ru=lang==='ru',key=PROFILE_RACE_ART[race.c],name=esc(codeName(race.c));
 return `<div class="profile-favorite" data-race="${esc(race.c)}"><div class="profile-favorite-copy">${profilePlatform(pool,both)}<span class="favorite-eyebrow">${uiText("САМАЯ ЛЮБИМАЯ РАСА","SIGNATURE RACE")}</span><h3>${name}</h3><div class="favorite-record"><span><b>${race.n}</b>${uiText("матчей","matches")}</span><span><b>${fmtPct(race.wr)}</b>${uiText("побед","wins")}</span></div></div><div class="profile-favorite-stage"><div class="favorite-aura"></div>${key?`<small class="unit-status" role="status">${uiText("Загрузка 3D-модели…","Loading 3D model…")}</small>`:icon(race.c,96)}<span class="favorite-pedestal"></span></div></div>`;
}
function profileRecentGames(aggregate){
 const ru=lang==='ru',list=aggregate.rows.filter(x=>['WIN','LOSS'].includes(x.p.result)).slice(0,4);
 const cards=list.map(({m,p})=>{const win=p.result==='WIN',icons=p.race?histIcon(p.race,40,'race',p)+(p.bonus||[]).map(b=>b?histIcon(b,32,'bonus',p):'').join('')+(p.aura?histIcon(p.aura,32,'aura',p):'')+(p.ult?histIcon(p.ult,32,'ult',p):''):'';
  const elo=m.status==='validated'?`<span class="dm-slot" data-s="${p.slot}"></span>`:'';
  return `<a class="rgame ${win?'win':'loss'}" href="${href('match',m.id)}" data-mid="${esc(m.id)}"><b class="rg-wl">${win?'W':'L'}</b><span class="rg-ic">${icons}</span><span class="rg-meta"><small>${fmtDateNum(m.start)}</small>${elo}</span></a>`;}).join('');
 return `<div class="career-recentg"><h4>${uiText("Последние игры","Recent Games")}</h4>${cards||`<p class="muted">${uiText("Нет игр","No games")}</p>`}</div>`;
}function profileCareerShowcase(aggregate,pool,both){
 const ru=lang==='ru',favorite=aggregate.raceList[0],races=aggregate.raceList.slice(1,5),results=aggregate.form.slice(-10),wins=aggregate.rows.filter(x=>x.p.result==='WIN').length,decided=aggregate.rows.filter(x=>['WIN','LOSS'].includes(x.p.result)).length;
 return `<section class="career-showcase"><div class="career-races">${favorite?profileFavoriteRace(favorite,pool,both):profilePlatform(pool,both)}<div class="career-race-grid" data-title="${uiText("Лучшие расы","Best Races")}">${favorite?races.map((race,i)=>`<a href="${href('race',race.c)}" class="career-race"><span class="career-race-no">0${i+2}</span>${icon(race.c,40)}<strong>${esc(codeName(race.c))}</strong><span>${race.n} ${uiText("игр","games")} · ${fmtPct(race.wr)} ${uiText("побед","wins")}</span><i><b style="width:${race.wr}%"></b></i></a>`).join(''):`<p class="muted">${uiText("Расы появятся после матчей с полной статистикой.","Races appear after games with full statistics.")}</p>`}</div>${profileRecentGames(aggregate)}</div></section>`;
}
function leagueRewardsPanel(selected = ""){
 const ru=lang==='ru';return `<details class="league-rewards" open><summary><span>${uiText("Награды лиг MMR","MMR league rewards")}</span><small>${uiText("Эмблемы и оформление профиля","Emblems and profile styles")} ↓</small></summary><p>${uiText("Лига определяется текущим MMR. Её эмблема отображается рядом с ником, а цвет лиги оформляет профиль. W3Battle и W3Champions считаются отдельно.","Your current MMR determines the emblem beside your name and profile frame color. W3Battle and W3Champions are counted separately.")}</p><div class="league-rewards-grid">${MMR_LEAGUES.filter(l=>!selected||l[0]===selected).map((l,i)=>`<article data-league="${l[0]}">${leagueBadge({mmr:l[2]===-Infinity?l[3]-1:l[2]})}<strong>${l[1]}</strong><span>${l[2]===-Infinity?(uiText("до ","up to "))+(l[3]-1):l[3]===Infinity?l[2]+'+':l[2]+'–'+(l[3]-1)} MMR</span><small>${['adept','master','grandmaster'].includes(l[0])?(uiText("Эмблема + огненная рамка","Emblem + flame frame")):(uiText("Эмблема + рамка профиля","Emblem + profile frame"))}</small></article>`).join('')}</div></details>`;
}

function mountFavoriteRotation(){
 const stage=app.querySelector('.profile-favorite-stage');
 const unit=PROFILE_RACE_ART[stage?.closest('[data-race]')?.dataset.race];
 if(!unit)return;
 const viewer='/assets/chaos/profile-unit-v2.js';
  const status=stage.querySelector('.unit-status');
 function unavailable(){if(status)status.textContent=uiText("3D-модель недоступна","3D model unavailable")}
 import(viewer).then(module=>module.mount(stage,unit,lang)).then(()=>{
  if(stage.classList.contains('unit-ready'))status?.remove();
  else unavailable();
 }).catch(unavailable);
}
