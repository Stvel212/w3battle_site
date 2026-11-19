// Shared appearance controls; shell layout stays specific to each design.
(() => {
 if(typeof MutationObserver==='undefined'||!document.getElementById('app'))return;
 const keys='menu account language previewNote paletteTitle close style corners effects background depth tone cards accent brightness sharp soft round noSnow noGarland lessMotion saved reset arena neon gold ice toxic blood notification days signinNotice signIn tourBadge prize participate allSections discord'.split(' ');
 const rows={
 ru:'Меню|Личный кабинет|язык|Предпросмотр меню · не опубликовано|Палитра W3Battle|Закрыть|Стиль|Углы|Эффекты|Фон|Глубина|Тон|Карточки|Акцент|Яркость|Острые|Мягкие|Круглые|Без снега|Без гирлянды|Меньше анимаций|Настройки сохраняются в этом браузере|Сбросить|Арена|Неон|Золото|Лёд|Токсик|Кровь|Уведомления|За 30 дней|Войдите, чтобы увидеть свои уведомления.|Авторизоваться|Турнир сообщества|Призовой фонд|Участвовать|Все разделы сайта|Наш Discord',
 en:'Menu|My account|language|Menu preview · unpublished|W3Battle palette|Close|Style|Corners|Effects|Background|Depth|Tone|Cards|Accent|Brightness|Sharp|Soft|Round|No snow|No garland|Less animation|Settings are saved in this browser|Reset|Arena|Neon|Gold|Ice|Toxic|Blood|Notifications|Last 30 days|Sign in to view your notifications.|Sign in|Community tournament|Prize pool|Participate|All site sections|Our Discord',
 uk:'Меню|Особистий кабінет|мова|Попередній перегляд · не опубліковано|Палітра W3Battle|Закрити|Стиль|Кути|Ефекти|Тло|Глибина|Тон|Картки|Акцент|Яскравість|Гострі|М’які|Круглі|Без снігу|Без гірлянди|Менше анімацій|Налаштування зберігаються в цьому браузері|Скинути|Арена|Неон|Золото|Лід|Токсик|Кров|Сповіщення|За 30 днів|Увійдіть, щоб побачити свої сповіщення.|Увійти|Турнір спільноти|Призовий фонд|Взяти участь|Усі розділи сайту|Наш Discord',
 de:'Menü|Mein Konto|Sprache|Menüvorschau · unveröffentlicht|W3Battle-Palette|Schließen|Stil|Ecken|Effekte|Hintergrund|Tiefe|Farbton|Karten|Akzent|Helligkeit|Eckig|Weich|Rund|Kein Schnee|Keine Lichterkette|Weniger Animationen|Einstellungen werden in diesem Browser gespeichert|Zurücksetzen|Arena|Neon|Gold|Eis|Toxisch|Blut|Benachrichtigungen|Letzte 30 Tage|Melde dich an, um deine Benachrichtigungen zu sehen.|Anmelden|Community-Turnier|Preispool|Teilnehmen|Alle Bereiche|Unser Discord',
 fr:'Menu|Mon compte|langue|Aperçu du menu · non publié|Palette W3Battle|Fermer|Style|Angles|Effets|Fond|Profondeur|Teinte|Cartes|Accent|Luminosité|Vifs|Doux|Ronds|Sans neige|Sans guirlande|Moins d’animations|Les réglages sont enregistrés dans ce navigateur|Réinitialiser|Arène|Néon|Or|Glace|Toxique|Sang|Notifications|30 derniers jours|Connectez-vous pour voir vos notifications.|Se connecter|Tournoi communautaire|Dotation|Participer|Toutes les rubriques|Notre Discord',
 pl:'Menu|Moje konto|język|Podgląd menu · nieopublikowany|Paleta W3Battle|Zamknij|Styl|Narożniki|Efekty|Tło|Głębia|Odcień|Karty|Akcent|Jasność|Ostre|Miękkie|Okrągłe|Bez śniegu|Bez lampek|Mniej animacji|Ustawienia są zapisywane w tej przeglądarce|Resetuj|Arena|Neon|Złoto|Lód|Toksyczny|Krew|Powiadomienia|Ostatnie 30 dni|Zaloguj się, aby zobaczyć powiadomienia.|Zaloguj się|Turniej społeczności|Pula nagród|Weź udział|Wszystkie sekcje|Nasz Discord',
 'pt-BR':'Menu|Minha conta|idioma|Prévia do menu · não publicada|Paleta W3Battle|Fechar|Estilo|Cantos|Efeitos|Fundo|Profundidade|Tom|Cartões|Destaque|Brilho|Retos|Suaves|Redondos|Sem neve|Sem luzes|Menos animações|As configurações são salvas neste navegador|Redefinir|Arena|Neon|Ouro|Gelo|Tóxico|Sangue|Notificações|Últimos 30 dias|Entre para ver suas notificações.|Entrar|Torneio da comunidade|Premiação|Participar|Todas as seções|Nosso Discord',
 sr:'Мени|Мој налог|језик|Преглед менија · није објављено|W3Battle палета|Затвори|Стил|Углови|Ефекти|Позадина|Дубина|Тон|Картице|Нагласак|Светлина|Оштри|Благи|Округли|Без снега|Без лампица|Мање анимација|Подешавања се чувају у овом прегледачу|Ресетуј|Арена|Неон|Злато|Лед|Токсик|Крв|Обавештења|Последњих 30 дана|Пријавите се да видите обавештења.|Пријави се|Турнир заједнице|Наградни фонд|Учествуј|Сви одељци|Наш Discord',
 ko:'메뉴|내 계정|언어|메뉴 미리보기 · 미게시|W3Battle 팔레트|닫기|스타일|모서리|효과|배경|깊이|색조|카드|강조색|밝기|각지게|부드럽게|둥글게|눈 끄기|전구 장식 끄기|애니메이션 줄이기|설정은 이 브라우저에 저장됩니다|초기화|아레나|네온|골드|아이스|톡식|블러드|알림|최근 30일|알림을 보려면 로그인하세요.|로그인|커뮤니티 토너먼트|총상금|참가하기|전체 메뉴|공식 Discord',
 zh:'菜单|我的账户|语言|菜单预览 · 未发布|W3Battle 调色板|关闭|风格|边角|效果|背景|深度|色调|卡片|强调色|亮度|直角|柔和|圆角|关闭飘雪|关闭彩灯|减少动画|设置保存在此浏览器中|重置|竞技场|霓虹|黄金|冰霜|毒液|鲜血|通知|最近30天|登录后查看您的通知。|登录|社区锦标赛|总奖池|参加比赛|所有栏目|官方 Discord'
 };
 const colorRows={ru:'Красный|Оранжевый|Золотой|Лайм|Зелёный|Бирюзовый|Голубой|Синий|Индиго|Фиолетовый|Розовый|Светлый',en:'Red|Orange|Gold|Lime|Green|Teal|Cyan|Blue|Indigo|Purple|Pink|Light',uk:'Червоний|Помаранчевий|Золотий|Лайм|Зелений|Бірюзовий|Блакитний|Синій|Індиго|Фіолетовий|Рожевий|Світлий',de:'Rot|Orange|Gold|Limette|Grün|Türkis|Hellblau|Blau|Indigo|Violett|Rosa|Hell',fr:'Rouge|Orange|Or|Citron vert|Vert|Turquoise|Cyan|Bleu|Indigo|Violet|Rose|Clair',pl:'Czerwony|Pomarańczowy|Złoty|Limonkowy|Zielony|Turkusowy|Błękitny|Niebieski|Indygo|Fioletowy|Różowy|Jasny','pt-BR':'Vermelho|Laranja|Dourado|Lima|Verde|Turquesa|Ciano|Azul|Índigo|Roxo|Rosa|Claro',sr:'Црвена|Наранџаста|Златна|Лимета|Зелена|Тиркизна|Светлоплава|Плава|Индиго|Љубичаста|Розе|Светла',ko:'빨강|주황|금색|라임|초록|청록|하늘색|파랑|남색|보라|분홍|밝은색',zh:'红色|橙色|金色|青柠|绿色|蓝绿|青色|蓝色|靛蓝|紫色|粉色|浅色'};
 const zip=(ks,values)=>Object.fromEntries(ks.map((k,i)=>[k,values.split('|')[i]]));
 const set=(el,text)=>{if(el&&typeof text==='string'&&el.textContent!==text)el.textContent=text;};
 const firstText=(el,text)=>{if(!el||!text)return;let node=[...el.childNodes].find(n=>n.nodeType===3);if(!node){node=document.createTextNode('');el.prepend(node);}if(node.textContent!==text)node.textContent=text;};

 window.W3Appearance={keys,rows,colorRows,initNewYear};

(() => {
 const key='w3battle:palette:v1',root=document.documentElement;
 const presets={arena:{name:'Арена',accent:'#ff2d46',tone:48,depth:35,cards:46},neon:{name:'Неон',accent:'#a855f7',tone:40,depth:28,cards:43},gold:{name:'Золото',accent:'#f5bc24',tone:85,depth:30,cards:42},ice:{name:'Лёд',accent:'#36bdeb',tone:12,depth:40,cards:50},toxic:{name:'Токсик',accent:'#87cf0d',tone:40,depth:25,cards:40},blood:{name:'Кровь',accent:'#ec3038',tone:95,depth:26,cards:40}};
 const accents=['#ff2d46','#ff742b','#f5bc24','#87cf0d','#2bd18d','#1bb9ad','#36bdeb','#3b82f6','#7161ed','#a855f7','#ed49a1','#e6e7eb'];
 const accentNames=['Красный','Оранжевый','Золотой','Лайм','Зелёный','Бирюзовый','Голубой','Синий','Индиго','Фиолетовый','Розовый','Светлый'];
 const defaults={preset:'arena',...presets.arena,theme:'dark',radius:'round',brightness:100,noSnow:true,noGarland:true,lessMotion:matchMedia('(prefers-reduced-motion: reduce)').matches};
 function validate(raw={}){const value={...defaults};if(presets[raw.preset])value.preset=raw.preset;if(accents.includes(raw.accent))value.accent=raw.accent;if(['sharp','soft','round'].includes(raw.radius))value.radius=raw.radius;for(const k of ['tone','depth','cards','brightness'])if(Number.isFinite(raw[k]))value[k]=Math.max(k==='brightness'?65:0,Math.min(k==='brightness'?125:100,raw[k]));for(const k of ['noSnow','noGarland','lessMotion'])if(typeof raw[k]==='boolean')value[k]=raw[k];return value;}
 const validateTheme=raw=>({...validate(raw),theme:raw?.theme==='light'?'light':'dark'});
 let state={...defaults};try{state=validateTheme(JSON.parse(localStorage.getItem(key)||localStorage.getItem('w3battle:palette-preview:v1')||'{}'));}catch{}
 const paletteIcon="<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 24 24\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><g><rect fill=\"none\" height=\"24\" width=\"24\"/></g><g><path d=\"M12,2C6.49,2,2,6.49,2,12s4.49,10,10,10c1.38,0,2.5-1.12,2.5-2.5c0-0.61-0.23-1.2-0.64-1.67c-0.08-0.1-0.13-0.21-0.13-0.33 c0-0.28,0.22-0.5,0.5-0.5H16c3.31,0,6-2.69,6-6C22,6.04,17.51,2,12,2z M17.5,13c-0.83,0-1.5-0.67-1.5-1.5c0-0.83,0.67-1.5,1.5-1.5 s1.5,0.67,1.5,1.5C19,12.33,18.33,13,17.5,13z M14.5,9C13.67,9,13,8.33,13,7.5C13,6.67,13.67,6,14.5,6S16,6.67,16,7.5 C16,8.33,15.33,9,14.5,9z M5,11.5C5,10.67,5.67,10,6.5,10S8,10.67,8,11.5C8,12.33,7.33,13,6.5,13S5,12.33,5,11.5z M11,7.5 C11,8.33,10.33,9,9.5,9S8,8.33,8,7.5C8,6.67,8.67,6,9.5,6S11,6.67,11,7.5z\"/></g></svg>";
 const panel=document.createElement('div');panel.id='preview-palette';panel.popover='auto';panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby','palette-title');
 const slider=(field,label,min=0,max=100)=>`<label class="palette-slider"><span>${label}</span><input type="range" min="${min}" max="${max}" data-palette="${field}" aria-label="${label}"></label>`;
 panel.innerHTML=`<header><h2 id="palette-title">${paletteIcon}Палитра W3Battle</h2><button type="button" class="palette-close" aria-label="Закрыть палитру" popovertarget="preview-palette" popovertargetaction="hide">×</button></header><div class="palette-columns"><section><h3>Стиль</h3><div class="palette-presets">${Object.entries(presets).map(([id,p])=>`<button type="button" data-preset="${id}" style="--swatch:${p.accent}"><i><b></b><em></em></i><span>${p.name}</span></button>`).join('')}</div><h3>Углы</h3><div class="palette-radii">${[['sharp','Острые'],['soft','Мягкие'],['round','Круглые']].map(([id,label])=>`<button type="button" data-radius="${id}">${label}</button>`).join('')}</div><h3>Эффекты</h3><div class="palette-effects">${[['noSnow','Без снега'],['noGarland','Без гирлянды'],['lessMotion','Меньше анимаций']].map(([id,label])=>`<label><input type="checkbox" data-palette="${id}"><span>${label}</span></label>`).join('')}</div></section><section><h3>Фон</h3>${slider('depth','Глубина')}${slider('tone','Тон')}${slider('cards','Карточки')}<h3>Акцент</h3><div class="palette-accents">${accents.map((color,i)=>`<button type="button" data-accent="${color}" style="--swatch:${color}" aria-label="${accentNames[i]}" title="${accentNames[i]}"></button>`).join('')}</div>${slider('brightness','Яркость',65,125)}</section></div><footer><span>Настройки сохраняются в этом браузере</span><button type="button" data-palette-reset>Сбросить</button></footer>`;
 document.body.append(panel);
 const theme=document.createElement('div');theme.className='palette-design';theme.innerHTML='<h3 data-design-heading>Дизайн</h3><div class="palette-radii"><button type="button" data-theme="dark">Тёмный</button><button type="button" data-theme="light">Светлый</button></div>';
 panel.querySelector('.palette-columns > section:last-child').append(theme);
 const snow=document.createElement('div');snow.className='preview-snow';snow.setAttribute('aria-hidden','true');snow.innerHTML=Array.from({length:22},(_,i)=>`<i style="--x:${(i*37)%100}%;--delay:-${i*1.7}s;--duration:${12+i%6*3}s;--size:${2+i%3}px"></i>`).join('');document.body.append(snow);
 const garland=document.createElement('div');garland.className='preview-garland';garland.setAttribute('aria-hidden','true');garland.innerHTML=Array.from({length:28},(_,i)=>`<i style="--bulb:${accents[i%8]};--bulb-delay:${i%4*.5}s"></i>`).join('');document.body.append(garland);
 function mix(a,b,p){const x=a.match(/\w\w/g).map(v=>parseInt(v,16)),y=b.match(/\w\w/g).map(v=>parseInt(v,16));return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*p).toString(16).padStart(2,'0')).join('');}
 function apply(save=false){
  const light=state.theme==='light',tone=light?mix('e9f0fa','f7eee7',state.tone/100):mix('101c2d','301911',state.tone/100),bg=light?mix('ffffff',tone.slice(1),.4+state.depth/170):mix('07080c',tone,state.depth/100),surface=light?mix('ffffff',bg.slice(1),state.cards/450):mix(bg,'444451',.13+state.cards/230);
  let accent=state.brightness<=100?mix('000000',state.accent.slice(1),state.brightness/100):mix(state.accent.slice(1),'ffffff',(state.brightness-100)/80);
  const luminance=color=>color.slice(1).match(/../g).map(c=>parseInt(c,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);
  if(light)for(let i=0;i<20&&(luminance(bg)+.05)/(luminance(accent)+.05)<4.5;i++)accent=mix(accent.slice(1),'000000',.08);
  const radius={sharp:'2px',soft:'9px',round:'18px'}[state.radius];
  const vars={'--preview-accent':accent,'--preview-bg':bg,'--preview-card':surface,'--preview-radius':radius,'--preview-ink':light?'#222b3b':'#f4f4f7','--preview-muted':light?'#596477':'#a0a1ad','--fg':light?'#222b3b':'#f4f4f7','--muted':light?'#596477':'#a0a1ad','--bg':bg,'--rail':bg,'--surface':surface,'--surface-2':mix(surface.slice(1),light?'26344b':'ffffff',.04),'--line':mix(surface.slice(1),light?'26344b':'ffffff',light?.19:.13),'--ember':accent,'--ember-soft':accent+'1f','--r':radius};
  root.dataset.designTheme=state.theme;
  Object.entries(vars).forEach(([k,v])=>root.style.setProperty(k,v,'important'));
  root.classList.add('preview-palette-active');root.classList.toggle('preview-reduce-motion',state.lessMotion);snow.hidden=state.noSnow;garland.hidden=state.noGarland;
  panel.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preset===state.preset)));
  panel.querySelectorAll('[data-accent]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.accent===state.accent)));
  panel.querySelectorAll('[data-radius]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.radius===state.radius)));
  panel.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===state.theme)));
  panel.querySelectorAll('[data-palette]').forEach(el=>{if(el.type==='checkbox')el.checked=state[el.dataset.palette];else el.value=state[el.dataset.palette];});
  if(save)try{localStorage.setItem(key,JSON.stringify(state));}catch{}
 }
 panel.addEventListener('click',e=>{const preset=e.target.closest('[data-preset]'),accent=e.target.closest('[data-accent]'),radius=e.target.closest('[data-radius]');if(preset)state={...state,...presets[preset.dataset.preset],preset:preset.dataset.preset,brightness:100};else if(accent)state.accent=accent.dataset.accent;else if(radius)state.radius=radius.dataset.radius;else if(e.target.closest('[data-palette-reset]'))state={...defaults};else return;apply(true);});
 panel.addEventListener('input',e=>{const field=e.target.dataset.palette;if(!field)return;state[field]=e.target.type==='checkbox'?e.target.checked:Number(e.target.value);apply(true);});
 panel.addEventListener('click',e=>{const button=e.target.closest('button[data-theme]');if(button){state.theme=button.dataset.theme;apply(true);}});
 function button(){if(!window.W3_NEW_DESIGN)return;if(document.getElementById('preview-palette-button'))return;const tools=document.querySelector('.top .tools');if(!tools)return;const b=document.createElement('button');b.type='button';b.id='preview-palette-button';b.className='preview-palette-button';b.title='Палитра и стиль';b.setAttribute('aria-label','Палитра и стиль');b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');b.setAttribute('popovertarget',panel.id);b.innerHTML=paletteIcon;tools.prepend(b);}
 panel.addEventListener('beforetoggle',e=>{document.getElementById('preview-palette-button')?.setAttribute('aria-expanded',String(e.newState==='open'));});
 new MutationObserver(button).observe(document.querySelector('.top'),{childList:true,subtree:true});button();apply();
})();



 function initNewYear(anchor,inside=false){
 const control=document.querySelector('[data-palette="noSnow"]');
 if(!anchor||!control||anchor.dataset.hasNewyear)return;anchor.dataset.hasNewyear="true";
 const labels={
  ru:['До Нового года','Снег выключен — включить можно здесь же или в палитре','Снег включён — выключить можно здесь же или в палитре','Переключить снег'],
  en:['Until New Year','Snow is off — enable it here or in the palette','Snow is on — disable it here or in the palette','Toggle snow'],
  uk:['До Нового року','Сніг вимкнено — увімкніть тут або в палітрі','Сніг увімкнено — вимкніть тут або в палітрі','Перемкнути сніг'],
  de:['Bis Neujahr','Schnee aus — hier oder in der Palette einschalten','Schnee an — hier oder in der Palette ausschalten','Schnee umschalten'],
  fr:['Avant le Nouvel An','Neige désactivée — activez-la ici ou dans la palette','Neige activée — désactivez-la ici ou dans la palette','Activer ou désactiver la neige'],
  pl:['Do Nowego Roku','Śnieg wyłączony — włącz tutaj lub w palecie','Śnieg włączony — wyłącz tutaj lub w palecie','Przełącz śnieg'],
  'pt-BR':['Até o Ano Novo','Neve desativada — ative aqui ou na paleta','Neve ativada — desative aqui ou na paleta','Alternar neve'],
  sr:['До Нове године','Снег је искључен — укључите овде или у палети','Снег је укључен — искључите овде или у палети','Укључи или искључи снег'],
  ko:['새해까지','눈 꺼짐 — 여기 또는 팔레트에서 켤 수 있습니다','눈 켜짐 — 여기 또는 팔레트에서 끌 수 있습니다','눈 효과 전환'],
  zh:['距离新年','雪花已关闭 — 可在此处或调色板中开启','雪花已开启 — 可在此处或调色板中关闭','切换雪花效果']
 };
 const button=document.createElement('button');button.type='button';button.className='preview-newyear';
 button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 3-4 5h2l-5 6h3l-5 6h8v3h2v-3h8l-5-6h3l-5-6h2z"/><circle cx="12" cy="2" r="1.5" fill="#ffc64d"/></svg><span></span>';
 inside?anchor.append(button):anchor.after(button);
 const notice=document.createElement('div');notice.className='preview-snow-notice';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');notice.hidden=true;document.body.append(notice);
 let timeout;
 function render(){
  const locale=labels[document.documentElement.lang]?document.documentElement.lang:'en',copy=labels[locale];
  // Calendar days in the site's Moscow timezone, independent of the visitor's timezone.
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en',{timeZone:'Europe/Moscow',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
  const days=Math.round((Date.UTC(+parts.year+1,0,1)-Date.UTC(+parts.year,+parts.month-1,+parts.day))/86400000);
  const count=new Intl.NumberFormat(locale,{style:'unit',unit:'day',unitDisplay:'long'}).formatToParts(days);
  const span=button.querySelector('span');span.replaceChildren(...count.map(part=>{if(part.type!=='integer')return document.createTextNode(part.value);const b=document.createElement('b');b.textContent=part.value;return b;}));
  button.title=copy[0]+': '+count.map(p=>p.value).join('')+' · '+copy[3];button.setAttribute('aria-label',button.title);button.setAttribute('aria-pressed',String(!control.checked));
  if(!notice.hidden)notice.textContent=copy[control.checked?1:2];
 }
 button.addEventListener('click',()=>{control.checked=!control.checked;control.dispatchEvent(new Event('input',{bubbles:true}));notice.hidden=false;render();clearTimeout(timeout);timeout=setTimeout(()=>{notice.hidden=true;},4500);});
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 new MutationObserver(render).observe(document.querySelector('.preview-snow'),{attributes:true,attributeFilter:['hidden']});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});setInterval(render,60000);render();
 }


 if(!window.W3_NEW_DESIGN){
  const toolbar=document.createElement('div');toolbar.className='classic-appearance-tools';
  initNewYear(toolbar,true);
  const button=document.createElement('button');button.type='button';button.id='preview-palette-button';button.className='preview-palette-button';button.innerHTML="<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 24 24\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><g><rect fill=\"none\" height=\"24\" width=\"24\"/></g><g><path d=\"M12,2C6.49,2,2,6.49,2,12s4.49,10,10,10c1.38,0,2.5-1.12,2.5-2.5c0-0.61-0.23-1.2-0.64-1.67c-0.08-0.1-0.13-0.21-0.13-0.33 c0-0.28,0.22-0.5,0.5-0.5H16c3.31,0,6-2.69,6-6C22,6.04,17.51,2,12,2z M17.5,13c-0.83,0-1.5-0.67-1.5-1.5c0-0.83,0.67-1.5,1.5-1.5 s1.5,0.67,1.5,1.5C19,12.33,18.33,13,17.5,13z M14.5,9C13.67,9,13,8.33,13,7.5C13,6.67,13.67,6,14.5,6S16,6.67,16,7.5 C16,8.33,15.33,9,14.5,9z M5,11.5C5,10.67,5.67,10,6.5,10S8,10.67,8,11.5C8,12.33,7.33,13,6.5,13S5,12.33,5,11.5z M11,7.5 C11,8.33,10.33,9,9.5,9S8,8.33,8,7.5C8,6.67,8.67,6,9.5,6S11,6.67,11,7.5z\"/></g></svg>";
  button.setAttribute('popovertarget','preview-palette');button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-expanded','false');toolbar.append(button);
  function mount(){const intro=document.querySelector('.d2intro');if(intro&&toolbar.parentElement!==intro){intro.prepend(toolbar);translatePalette();}}
  new MutationObserver(mount).observe(document.getElementById('app'),{childList:true,subtree:true});mount();
 }
 function translatePalette(){
  const locale=rows[document.documentElement.lang]?document.documentElement.lang:'en',copy=zip(keys,rows[locale]);
  const panel=document.getElementById('preview-palette');
  firstText(panel?.querySelector('h2'),copy.paletteTitle);
  panel?.querySelectorAll('h3:not([data-design-heading])').forEach((el,i)=>set(el,copy[['style','corners','effects','background','accent'][i]]));
  const themeCopy=({ru:['Дизайн','Тёмный','Светлый'],en:['Design','Dark','Light'],uk:['Дизайн','Темний','Світлий'],de:['Design','Dunkel','Hell'],fr:['Design','Sombre','Clair'],pl:['Wygląd','Ciemny','Jasny'],pt:['Design','Escuro','Claro'],sr:['Дизајн','Тамни','Светли'],ko:['디자인','다크','라이트'],zh:['外观','深色','浅色']})[locale]||['Design','Dark','Light'];
  set(panel?.querySelector('[data-design-heading]'),themeCopy[0]);set(panel?.querySelector('[data-theme=dark]'),themeCopy[1]);set(panel?.querySelector('[data-theme=light]'),themeCopy[2]);
  panel?.querySelectorAll('[data-preset]').forEach(el=>set(el.querySelector('span'),copy[el.dataset.preset]));
  panel?.querySelectorAll('[data-radius]').forEach(el=>set(el,copy[el.dataset.radius]));
  panel?.querySelectorAll('[data-palette]').forEach(el=>{const label=copy[el.dataset.palette];set(el.parentElement.querySelector('span'),label);el.setAttribute('aria-label',label);});
  panel?.querySelectorAll('[data-accent]').forEach((el,i)=>{const label=colorRows[locale].split('|')[i];el.title=label;el.setAttribute('aria-label',label);});
  set(panel?.querySelector('footer > span'),copy.saved);set(panel?.querySelector('[data-palette-reset]'),copy.reset);
  panel?.querySelector('.palette-close')?.setAttribute('aria-label',copy.close);
  const paletteButton=document.getElementById('preview-palette-button');if(paletteButton){paletteButton.title=copy.paletteTitle;paletteButton.setAttribute('aria-label',copy.paletteTitle);}

 }
 new MutationObserver(translatePalette).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 new MutationObserver(translatePalette).observe(document.querySelector('.top'),{childList:true,subtree:true});
 translatePalette();
})();
