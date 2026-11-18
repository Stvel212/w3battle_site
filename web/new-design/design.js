// Optional design; classic users never execute this file.
(() => {
if(!window.W3_NEW_DESIGN)return;
const PREVIEW_SOLID_ICONS={"matches":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z\"/></svg>","lab":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z\"/></svg>","home":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z\"/></svg>","labstats":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z\"/></svg>","ladder":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 24 24\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><g><rect fill=\"none\" height=\"24\" width=\"24\"/></g><g><g><rect height=\"11\" width=\"4\" x=\"4\" y=\"9\"/><rect height=\"7\" width=\"4\" x=\"16\" y=\"13\"/><rect height=\"16\" width=\"4\" x=\"10\" y=\"4\"/></g></g></svg>","admin":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 24 24\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><g><rect fill=\"none\" height=\"24\" width=\"24\"/></g><g><g><path d=\"M17,11c0.34,0,0.67,0.04,1,0.09V6.27L10.5,3L3,6.27v4.91c0,4.54,3.2,8.79,7.5,9.82c0.55-0.13,1.08-0.32,1.6-0.55 C11.41,19.47,11,18.28,11,17C11,13.69,13.69,11,17,11z\"/><path d=\"M17,13c-2.21,0-4,1.79-4,4c0,2.21,1.79,4,4,4s4-1.79,4-4C21,14.79,19.21,13,17,13z M17,14.38c0.62,0,1.12,0.51,1.12,1.12 s-0.51,1.12-1.12,1.12s-1.12-0.51-1.12-1.12S16.38,14.38,17,14.38z M17,19.75c-0.93,0-1.74-0.46-2.24-1.17 c0.05-0.72,1.51-1.08,2.24-1.08s2.19,0.36,2.24,1.08C18.74,19.29,17.93,19.75,17,19.75z\"/></g></g></svg>","guide":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 24 24\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><g><rect fill=\"none\" height=\"24\" width=\"24\"/></g><g><g/><g><path d=\"M21,5c-1.11-0.35-2.33-0.5-3.5-0.5c-1.95,0-4.05,0.4-5.5,1.5c-1.45-1.1-3.55-1.5-5.5-1.5S2.45,4.9,1,6v14.65 c0,0.25,0.25,0.5,0.5,0.5c0.1,0,0.15-0.05,0.25-0.05C3.1,20.45,5.05,20,6.5,20c1.95,0,4.05,0.4,5.5,1.5c1.35-0.85,3.8-1.5,5.5-1.5 c1.65,0,3.35,0.3,4.75,1.05c0.1,0.05,0.15,0.05,0.25,0.05c0.25,0,0.5-0.25,0.5-0.5V6C22.4,5.55,21.75,5.25,21,5z M21,18.5 c-1.1-0.35-2.3-0.5-3.5-0.5c-1.7,0-4.15,0.65-5.5,1.5V8c1.35-0.85,3.8-1.5,5.5-1.5c1.2,0,2.4,0.15,3.5,0.5V18.5z\"/><g><path d=\"M17.5,10.5c0.88,0,1.73,0.09,2.5,0.26V9.24C19.21,9.09,18.36,9,17.5,9c-1.7,0-3.24,0.29-4.5,0.83v1.66 C14.13,10.85,15.7,10.5,17.5,10.5z\"/><path d=\"M13,12.49v1.66c1.13-0.64,2.7-0.99,4.5-0.99c0.88,0,1.73,0.09,2.5,0.26V11.9c-0.79-0.15-1.64-0.24-2.5-0.24 C15.8,11.66,14.26,11.96,13,12.49z\"/><path d=\"M17.5,14.33c-1.7,0-3.24,0.29-4.5,0.83v1.66c1.13-0.64,2.7-0.99,4.5-0.99c0.88,0,1.73,0.09,2.5,0.26v-1.52 C19.21,14.41,18.36,14.33,17.5,14.33z\"/></g></g></g></svg>","changelog":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 24 24\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><g><rect fill=\"none\" height=\"24\" width=\"24\" x=\"0\"/></g><g><g><g><path d=\"M21,10.12h-6.78l2.74-2.82c-2.73-2.7-7.15-2.8-9.88-0.1c-2.73,2.71-2.73,7.08,0,9.79s7.15,2.71,9.88,0 C18.32,15.65,19,14.08,19,12.1h2c0,1.98-0.88,4.55-2.64,6.29c-3.51,3.48-9.21,3.48-12.72,0c-3.5-3.47-3.53-9.11-0.02-12.58 s9.14-3.47,12.65,0L21,3V10.12z M12.5,8v4.25l3.5,2.08l-0.72,1.21L11,13V8H12.5z\"/></g></g></g></svg>","builds":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path clip-rule=\"evenodd\" d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z\"/></svg>","tiers":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M0 0h24v24H0V0z\" fill=\"none\"/><path d=\"M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z\"/></svg>","map":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z\"/></svg>","account":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z\"/></svg>","bell":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z\"/></svg>","tournaments":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 24 24\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><rect fill=\"none\" height=\"24\" width=\"24\"/><path d=\"M19,5h-2V3H7v2H5C3.9,5,3,5.9,3,7v1c0,2.55,1.92,4.63,4.39,4.94c0.63,1.5,1.98,2.63,3.61,2.96V19H7v2h10v-2h-4v-3.1 c1.63-0.33,2.98-1.46,3.61-2.96C19.08,12.63,21,10.55,21,8V7C21,5.9,20.1,5,19,5z M5,8V7h2v3.82C5.84,10.4,5,9.3,5,8z M19,8 c0,1.3-0.84,2.4-2,2.82V7h2V8z\"/></svg>","palette":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" enable-background=\"new 0 0 24 24\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><g><rect fill=\"none\" height=\"24\" width=\"24\"/></g><g><path d=\"M12,2C6.49,2,2,6.49,2,12s4.49,10,10,10c1.38,0,2.5-1.12,2.5-2.5c0-0.61-0.23-1.2-0.64-1.67c-0.08-0.1-0.13-0.21-0.13-0.33 c0-0.28,0.22-0.5,0.5-0.5H16c3.31,0,6-2.69,6-6C22,6.04,17.51,2,12,2z M17.5,13c-0.83,0-1.5-0.67-1.5-1.5c0-0.83,0.67-1.5,1.5-1.5 s1.5,0.67,1.5,1.5C19,12.33,18.33,13,17.5,13z M14.5,9C13.67,9,13,8.33,13,7.5C13,6.67,13.67,6,14.5,6S16,6.67,16,7.5 C16,8.33,15.33,9,14.5,9z M5,11.5C5,10.67,5.67,10,6.5,10S8,10.67,8,11.5C8,12.33,7.33,13,6.5,13S5,12.33,5,11.5z M11,7.5 C11,8.33,10.33,9,9.5,9S8,8.33,8,7.5C8,6.67,8.67,6,9.5,6S11,6.67,11,7.5z\"/></g></svg>","misc":"<svg class=\"preview-solid\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z\"/></svg>"};
(() => {
 const wide=matchMedia('(min-width:761px)');
 const originalBrand=document.querySelector('.top .brand')?.innerHTML;
 document.documentElement.classList.add('rail-preview');
 document.documentElement.classList.remove('railmin');
 const logo='<svg class="preview-monogram" viewBox="0 0 48 52" aria-label="W3Battle"><defs><linearGradient id="preview-brand" x2="1" y2="1"><stop stop-color="#ff5271"/><stop offset="1" stop-color="#c31943"/></linearGradient></defs><path d="M24 1 46 8v19c0 11-14 20-22 24C16 47 2 38 2 27V8z" fill="url(#preview-brand)"/><path d="M24 5 42 11v16c0 9-11 17-18 21C17 44 6 36 6 27V11z" fill="none" stroke="#ff9cad" stroke-opacity=".45"/><text x="24" y="32" fill="white" text-anchor="middle" font-family="system-ui,sans-serif" font-size="20" font-weight="900" letter-spacing="-2">W3</text></svg>';
 const primary=['home','store','ladder','matches','lab','labstats','tiers','changelog'];
 const menuIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h11M4 18h16"/></svg>';
 const accountIcon=PREVIEW_SOLID_ICONS.account;
 const descriptions={store:'Услуги и привилегии',members:'Зарегистрированные участники',tree:'Игрушки и пожелания',home:'Новости и жизнь проекта',ladder:'Игроки и сезонный рейтинг',tournaments:'Соревнования и регистрация',matches:'Результаты прошедших игр',map:'Всё о Survival Chaos',guide:'Правила и первые шаги',lab:'Юниты, бонусы и способности',misc:'Ауры и другие механики',changelog:'Что нового в обновлениях',labstats:'Победы, расы и матчи',tiers:'Оценки от сообщества',builds:'Тактики и сборки игроков',admin:'Управление сообществом',mapadmin:'Редактирование обновлений',balance:'Предложения по балансу',devboard:'Задачи разработчиков',datadiff:'Изменения между версиями',gametime:'Длительность матчей',prices:'Стоимость улучшений'};
 const socialDescriptions={Patreon:'Поддержать разработку',Boosty:'Поддержать проект',PayPal:'Разовый вклад'};
 let busy=false,dialog,menuButton;
 function hoverPanel(trigger,panel,position=()=>{}){
  const hover=matchMedia('(hover:hover) and (pointer:fine)');let opening,closing;
  const open=()=>{clearTimeout(closing);clearTimeout(opening);if(hover.matches)opening=setTimeout(()=>{if(!trigger.isConnected)return;position();if(!panel.matches(':popover-open'))panel.showPopover();},120);};
  const leave=()=>{clearTimeout(opening);clearTimeout(closing);closing=setTimeout(()=>{if(!panel.matches(':hover')&&!trigger.matches(':hover')&&!panel.contains(document.activeElement)&&panel.matches(':popover-open'))panel.hidePopover();},240);};
  trigger.addEventListener('mouseenter',open);trigger.addEventListener('mouseleave',leave);
  panel.addEventListener('mouseenter',()=>clearTimeout(closing));panel.addEventListener('mouseleave',leave);
  panel.addEventListener('beforetoggle',e=>trigger.setAttribute('aria-expanded',String(e.newState==='open')));
  window.addEventListener('w3l:route',()=>{clearTimeout(opening);clearTimeout(closing);if(panel.matches(':popover-open'))panel.hidePopover();});
 }
 function platformMenu(link,key){
  document.getElementById('preview-platform-'+key)?.remove();
  const panel=document.createElement('div');panel.id='preview-platform-'+key;panel.className='preview-platform-menu';panel.popover='auto';
  panel.innerHTML=`<a href="/${key}?pool=w3c">W3Champions</a><a href="/${key}?pool=ladder">W3Battle</a>`;
  document.body.append(panel);link.setAttribute('aria-controls',panel.id);link.setAttribute('aria-expanded','false');
  const position=()=>{const r=link.getBoundingClientRect();panel.style.left=(r.right+8)+'px';panel.style.top=Math.max(8,Math.min(r.top,innerHeight-112))+'px';};
  hoverPanel(link,panel,position);
  panel.addEventListener('click',e=>{if(e.target.closest('a'))panel.hidePopover();});
  link.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();position();if(!panel.matches(':popover-open'))panel.showPopover();panel.querySelector('a').focus();}});
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.hidePopover();link.focus();}});
 }
 function closeMenu(){if(dialog?.matches(':popover-open'))dialog.hidePopover();}
 function markMenu(){
  if(!dialog)return;
  const links=[...dialog.querySelectorAll('a[data-k]')],current=location.pathname.replace(/\/$/,'')||'/';
  const match=links.filter(a=>{const href=a.getAttribute('href').replace(/\/$/,'')||'/';return href===current||(href!=='/'&&current.startsWith(href+'/'));}).sort((a,b)=>b.getAttribute('href').length-a.getAttribute('href').length)[0];
  links.forEach(a=>a===match?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 }
 function topbar(top){
  let bar=top.querySelector('.preview-topbar');
  if(bar){bar.hidden=false;return bar;}
  bar=document.createElement('div');bar.className='preview-topbar';
  bar.innerHTML=`<div class="preview-topbar-start"><button type="button" class="preview-menu-button" aria-haspopup="dialog" aria-controls="preview-all-menu" aria-expanded="false">${menuIcon}<span>Меню</span></button><a class="preview-top-discord" href="https://discord.gg/y9JuVjhJZA" target="_blank" rel="noopener" aria-label="Наш Discord" title="Наш Discord">${top.querySelector('.brand-discord')?.outerHTML || ""}</a></div><div class="preview-topbar-actions"><a class="preview-account" href="/me">${accountIcon}<span>Личный кабинет</span></a></div>`;
  top.append(bar);menuButton=bar.querySelector('.preview-menu-button');
  dialog=document.createElement('div');dialog.id='preview-all-menu';dialog.className='preview-all-menu';dialog.popover='auto';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-label','Все разделы сайта');
  dialog.innerHTML='<nav class="preview-all-sections" aria-label="Все разделы сайта"></nav><a class="preview-menu-promo" href="/tournament/5"><span class="preview-promo-date">29 НОЯБРЯ · 2026</span><div><span class="preview-promo-tag">ТУРНИР СООБЩЕСТВА</span><strong>SURVIVAL<br>CHAOS</strong><p>Призовой фонд<br><b>30 000 ₽</b></p><span class="preview-promo-action">Участвовать <b>→</b></span></div></a>';
  document.body.append(dialog);
  hoverPanel(menuButton,dialog);
  menuButton.setAttribute('popovertarget',dialog.id);
  dialog.addEventListener('beforetoggle',e=>{const open=e.newState==='open';if(open)markMenu();menuButton.setAttribute('aria-expanded',String(open));menuButton.innerHTML=(open?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>':menuIcon)+'<span>Меню</span>';});
  dialog.addEventListener('click',e=>{if(e.target.closest('a[href]'))closeMenu();});
  window.addEventListener('w3l:route',()=>{closeMenu();markMenu();});
  return bar;
 }
 function arrange(){
  if(busy||!wide.matches)return;
  const wrap=document.querySelector('.top .wrap'),nav=document.getElementById('nav');
  if(!wrap||!nav?.children.length)return;
  busy=true;observer.disconnect();
  const bar=topbar(document.querySelector('.top'));
  let footer=wrap.querySelector('.preview-rail-footer');
  if(!footer){footer=document.createElement('div');footer.className='preview-rail-footer';wrap.append(footer);}
  footer.hidden=false;
  const brand=wrap.querySelector('.brand');
  if(brand&&!brand.querySelector('.preview-monogram')){brand.innerHTML=logo+'<svg class="preview-santa-hat" viewBox="0 0 68 52" aria-hidden="true"><path d="M9 35C15 19 26 4 44 3c12-1 20 6 18 18l-8 6c1-10-4-12-10-7L29 42Z" fill="#e91638"/><path d="M44 3c15-1 21 8 18 18l-8 6c2-11-3-17-10-24Z" fill="#b70c28"/><path d="M11 30 33 38" fill="none" stroke="#dce6ec" stroke-width="12" stroke-linecap="round"/><path d="M10 29 33 37" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="59" cy="26" r="6" fill="#dce6ec"/><circle cx="58" cy="25" r="5" fill="#fff"/></svg>';brand.title='W3Battle — Главная';brand.setAttribute('aria-label','W3Battle — Главная');}
  let language=footer.querySelector('.preview-language');
  if(!language){language=document.createElement('div');language.className='preview-language';language.innerHTML='<small>язык</small>';footer.append(language);}
  const lang=document.getElementById('lang');if(lang&&lang.parentElement!==language)language.prepend(lang);
  const count=nav.querySelector('[data-game-activity]');
  if(count){footer.querySelector('[data-game-activity]')?.remove();language.after(count);}
  if(!nav.querySelector('.preview-primary-links')){
   nav.querySelectorAll('a[data-k]').forEach(a=>{const html=PREVIEW_SOLID_ICONS[a.dataset.k]||(a.dataset.k==='store'?a.querySelector('svg')?.outerHTML:PREVIEW_SOLID_ICONS.admin);const template=document.createElement('template');template.innerHTML=html;a.querySelector('svg')?.replaceWith(template.content.firstChild);});
   const all=dialog.querySelector('.preview-all-sections');all.replaceChildren();
   nav.querySelectorAll('.ngroup').forEach((group,index)=>{
    const section=document.createElement('section'),heading=document.createElement('h3'),grid=document.createElement('div');
    section.style.setProperty('--section-accent',['#9cdb32','#f5bc57','#41bde8','#3dd7a8','#dc80c3'][index%5]);
    heading.textContent=group.querySelector('.nglabel')?.textContent||'Разделы';heading.dataset.previewGroup=group.classList.contains('nsocial')?'community':({home:'play',guide:'know',labstats:'meta'}[group.querySelector('[data-k]')?.dataset.k]||'staff');grid.className='preview-section-grid';
    group.querySelectorAll('a[href]').forEach(a=>{const copy=a.cloneNode(true);copy.className='preview-section-link';
     if(!copy.querySelector('span')){const label=document.createElement('span');label.textContent=a.getAttribute('aria-label')||a.title;copy.append(label);copy.classList.add('preview-social-link');}
     const icon=copy.querySelector('svg'),label=copy.querySelector('span'),text=document.createElement('div'),description=document.createElement('small'),iconBox=document.createElement('i');iconBox.className='preview-section-icon';
     if(icon)iconBox.append(icon);text.className='preview-section-text';
     description.textContent=descriptions[a.dataset.k]||socialDescriptions[label.textContent]||'Общение и новости проекта';text.append(label,description);
     description.dataset.previewDesc=a.dataset.k||({Patreon:'patreon',Boosty:'boosty',PayPal:'paypal'}[label.textContent]||'discord');
     const beta=copy.querySelector('.nbeta');if(beta)label.append(beta);copy.replaceChildren(iconBox,text);
     copy.title=label.textContent+' — '+description.textContent;
     grid.append(copy);
    });section.append(heading,grid);if(grid.children.length)all.append(section);
   });
   all.style.setProperty('--section-count',all.children.length);
   const compact=document.createElement('div');compact.className='ngroup preview-primary-links';
   primary.forEach(key=>{
    const link=nav.querySelector(`a[data-k="${key}"]`);if(link)compact.append(link);

   });
   nav.replaceChildren(compact);['ladder','matches'].forEach(key=>{const link=compact.querySelector(`a[data-k="${key}"]`);if(link)platformMenu(link,key);});markMenu();
  }
  const tools=document.querySelector('.top .tools'),actions=bar.querySelector('.preview-topbar-actions');if(tools&&tools.parentElement!==actions)actions.prepend(tools);
  const skin=document.getElementById('skin');if(skin&&tools&&skin.parentElement!==tools)tools.prepend(skin);
  observer.observe(document.querySelector('.top'),{childList:true,subtree:true});busy=false;
 }
 const observer=new MutationObserver(arrange);observer.observe(document.querySelector('.top'),{childList:true,subtree:true});arrange();
 wide.addEventListener('change',()=>{
  closeMenu();
  if(!wide.matches){
   const wrap=document.querySelector('.top .wrap'),bar=document.querySelector('.preview-topbar');
   const tools=bar?.querySelector('.tools'),language=document.getElementById('lang');
   if(tools)wrap.append(tools);
   if(language)wrap.querySelector('.brandrow')?.append(language);
   const brand=wrap.querySelector('.brand');if(brand&&originalBrand)brand.innerHTML=originalBrand;
   const footer=wrap.querySelector('.preview-rail-footer');if(footer)footer.hidden=true;
   if(bar)bar.hidden=true;
  }
  window.dispatchEvent(new Event('w3l:layout'));
  arrange();
 });
})();

(() => {
 const key='w3battle:palette:v1',root=document.documentElement;
 const presets={arena:{name:'Арена',accent:'#ff2d46',tone:48,depth:35,cards:46},neon:{name:'Неон',accent:'#a855f7',tone:40,depth:28,cards:43},gold:{name:'Золото',accent:'#f5bc24',tone:85,depth:30,cards:42},ice:{name:'Лёд',accent:'#36bdeb',tone:12,depth:40,cards:50},toxic:{name:'Токсик',accent:'#87cf0d',tone:40,depth:25,cards:40},blood:{name:'Кровь',accent:'#ec3038',tone:95,depth:26,cards:40}};
 const accents=['#ff2d46','#ff742b','#f5bc24','#87cf0d','#2bd18d','#1bb9ad','#36bdeb','#3b82f6','#7161ed','#a855f7','#ed49a1','#e6e7eb'];
 const accentNames=['Красный','Оранжевый','Золотой','Лайм','Зелёный','Бирюзовый','Голубой','Синий','Индиго','Фиолетовый','Розовый','Светлый'];
 const defaults={preset:'arena',...presets.arena,theme:'dark',radius:'round',brightness:100,noSnow:true,noGarland:true,lessMotion:matchMedia('(prefers-reduced-motion: reduce)').matches};
 function validate(raw={}){const value={...defaults};if(presets[raw.preset])value.preset=raw.preset;if(accents.includes(raw.accent))value.accent=raw.accent;if(['sharp','soft','round'].includes(raw.radius))value.radius=raw.radius;for(const k of ['tone','depth','cards','brightness'])if(Number.isFinite(raw[k]))value[k]=Math.max(k==='brightness'?65:0,Math.min(k==='brightness'?125:100,raw[k]));for(const k of ['noSnow','noGarland','lessMotion'])if(typeof raw[k]==='boolean')value[k]=raw[k];return value;}
 const validateTheme=raw=>({...validate(raw),theme:raw?.theme==='light'?'light':'dark'});
 let state={...defaults};try{state=validateTheme(JSON.parse(localStorage.getItem(key)||localStorage.getItem('w3battle:palette-preview:v1')||'{}'));}catch{}
 const paletteIcon=PREVIEW_SOLID_ICONS.palette;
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
  const vars={'--preview-accent':accent,'--preview-bg':bg,'--preview-card':surface,'--preview-radius':radius,'--bg':bg,'--rail':bg,'--surface':surface,'--surface-2':mix(surface.slice(1),light?'26344b':'ffffff',.04),'--line':mix(surface.slice(1),light?'26344b':'ffffff',light?.19:.13),'--ember':accent,'--ember-soft':accent+'1f','--r':radius};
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
 function button(){if(document.getElementById('preview-palette-button'))return;const tools=document.querySelector('.top .tools');if(!tools)return;const b=document.createElement('button');b.type='button';b.id='preview-palette-button';b.className='preview-palette-button';b.title='Палитра и стиль';b.setAttribute('aria-label','Палитра и стиль');b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');b.setAttribute('popovertarget',panel.id);b.innerHTML=paletteIcon;tools.prepend(b);}
 panel.addEventListener('beforetoggle',e=>{document.getElementById('preview-palette-button')?.setAttribute('aria-expanded',String(e.newState==='open'));});
 new MutationObserver(button).observe(document.querySelector('.top'),{childList:true,subtree:true});button();apply();
})();

(() => {
 const guest=document.createElement('div');guest.id='preview-guest-notifications';guest.popover='auto';guest.setAttribute('role','dialog');guest.innerHTML='<header><b data-copy="notification">Уведомления</b><small data-copy="days">За 30 дней</small></header><p><span data-copy="signinNotice">Войдите, чтобы увидеть свои уведомления.</span> <a href="/me" data-copy="signIn">Авторизоваться</a></p>';document.body.append(guest);
 function arrangeBell(){
  const tools=document.querySelector('.top .tools'),real=document.getElementById('bellbtn');if(!tools)return;
  let button=document.getElementById('preview-guest-bell');
  if(!button){button=document.createElement('button');button.id='preview-guest-bell';button.type='button';button.setAttribute('popovertarget',guest.id);button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-label','Уведомления');button.innerHTML=PREVIEW_SOLID_ICONS.bell;tools.append(button);}
  const hidden=!!real&&!real.hidden;if(button.hidden!==hidden)button.hidden=hidden;
  if(real&&!real.querySelector('.preview-solid')){const tpl=document.createElement('template');tpl.innerHTML=PREVIEW_SOLID_ICONS.bell;real.querySelector('svg')?.replaceWith(tpl.content.firstChild);}
 }
 new MutationObserver(arrangeBell).observe(document.querySelector('.top'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});arrangeBell();
})();

(() => {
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
 const descKeys='home ladder tournaments matches map guide lab misc changelog labstats tiers builds admin mapadmin balance devboard datadiff gametime prices discord patreon boosty paypal'.split(' ');
 const descRows={
 ru:'Новости и жизнь проекта|Игроки и сезонный рейтинг|Соревнования и регистрация|Результаты прошедших игр|Всё о Survival Chaos|Правила и первые шаги|Юниты, бонусы и способности|Ауры и другие механики|Что нового в обновлениях|Победы, расы и матчи|Оценки от сообщества|Тактики и сборки игроков|Управление сообществом|Редактирование обновлений|Предложения по балансу|Задачи разработчиков|Изменения между версиями|Длительность матчей|Стоимость улучшений|Общение и новости проекта|Поддержать разработку|Поддержать проект|Разовый вклад',
 en:'Project news and activity|Players and seasonal rankings|Competitions and registration|Results of past games|All about Survival Chaos|Rules and getting started|Units, bonuses and abilities|Auras and other mechanics|What changed in updates|Wins, races and matches|Community ratings|Player tactics and builds|Community management|Edit update notes|Balance suggestions|Developer tasks|Changes between versions|Match duration|Upgrade costs|Chat and project news|Support development|Support the project|One-time contribution',
 uk:'Новини та життя проєкту|Гравці й сезонний рейтинг|Змагання та реєстрація|Результати минулих ігор|Усе про Survival Chaos|Правила та перші кроки|Юніти, бонуси й здібності|Аури та інші механіки|Що нового в оновленнях|Перемоги, раси й матчі|Оцінки спільноти|Тактики та збірки гравців|Керування спільнотою|Редагування оновлень|Пропозиції щодо балансу|Завдання розробників|Зміни між версіями|Тривалість матчів|Вартість покращень|Спілкування та новини|Підтримати розробку|Підтримати проєкт|Разовий внесок',
 de:'Neuigkeiten zum Projekt|Spieler und Saisonrangliste|Wettbewerbe und Anmeldung|Ergebnisse vergangener Spiele|Alles über Survival Chaos|Regeln und erste Schritte|Einheiten, Boni und Fähigkeiten|Auren und weitere Mechaniken|Neues in den Updates|Siege, Völker und Spiele|Bewertungen der Community|Taktiken und Spieler-Builds|Community verwalten|Update-Notizen bearbeiten|Balance-Vorschläge|Aufgaben für Entwickler|Änderungen zwischen Versionen|Spieldauer|Kosten der Verbesserungen|Chat und Projektneuigkeiten|Entwicklung unterstützen|Projekt unterstützen|Einmaliger Beitrag',
 fr:'Actualités du projet|Joueurs et classement saisonnier|Compétitions et inscriptions|Résultats des matchs passés|Tout sur Survival Chaos|Règles et premiers pas|Unités, bonus et capacités|Auras et autres mécaniques|Nouveautés des mises à jour|Victoires, races et matchs|Évaluations de la communauté|Tactiques et builds des joueurs|Gérer la communauté|Modifier les notes de mise à jour|Suggestions d’équilibrage|Tâches des développeurs|Changements entre les versions|Durée des matchs|Coût des améliorations|Discussion et actualités|Soutenir le développement|Soutenir le projet|Contribution ponctuelle',
 pl:'Aktualności projektu|Gracze i ranking sezonowy|Zawody i zapisy|Wyniki poprzednich gier|Wszystko o Survival Chaos|Zasady i pierwsze kroki|Jednostki, bonusy i umiejętności|Aury i inne mechaniki|Nowości w aktualizacjach|Zwycięstwa, rasy i mecze|Oceny społeczności|Taktyki i buildy graczy|Zarządzanie społecznością|Edycja opisów aktualizacji|Propozycje balansu|Zadania deweloperów|Zmiany między wersjami|Czas trwania meczów|Koszty ulepszeń|Czat i aktualności projektu|Wesprzyj rozwój|Wesprzyj projekt|Jednorazowe wsparcie',
 'pt-BR':'Novidades do projeto|Jogadores e ranking da temporada|Competições e inscrições|Resultados de partidas anteriores|Tudo sobre Survival Chaos|Regras e primeiros passos|Unidades, bônus e habilidades|Auras e outras mecânicas|Novidades das atualizações|Vitórias, raças e partidas|Avaliações da comunidade|Táticas e builds dos jogadores|Gerenciar a comunidade|Editar notas de atualização|Sugestões de balanceamento|Tarefas dos desenvolvedores|Mudanças entre versões|Duração das partidas|Custos de melhorias|Conversa e novidades|Apoiar o desenvolvimento|Apoiar o projeto|Contribuição única',
 sr:'Вести о пројекту|Играчи и сезонски ранг|Такмичења и пријаве|Резултати прошлих игара|Све о Survival Chaos|Правила и први кораци|Јединице, бонуси и способности|Ауре и друге механике|Шта је ново у ажурирањима|Победе, расе и мечеви|Оцене заједнице|Тактике и комбинације играча|Управљање заједницом|Уређивање ажурирања|Предлози за баланс|Задаци програмера|Промене између верзија|Трајање мечева|Цена надоградњи|Ћаскање и вести|Подржите развој|Подржите пројекат|Једнократни прилог',
 ko:'프로젝트 소식과 활동|플레이어 및 시즌 순위|대회와 참가 신청|지난 경기 결과|Survival Chaos 정보|규칙과 시작 가이드|유닛, 보너스 및 능력|오라와 기타 게임 시스템|업데이트 변경 사항|승리, 종족 및 경기|커뮤니티 평가|플레이어 전술과 빌드|커뮤니티 관리|업데이트 내역 편집|밸런스 제안|개발자 작업|버전 간 변경 사항|경기 시간|업그레이드 비용|대화와 프로젝트 소식|개발 후원|프로젝트 후원|일회성 후원',
 zh:'项目动态与新闻|玩家与赛季排名|赛事与报名|历史比赛结果|了解 Survival Chaos|规则与入门指南|单位、加成与技能|光环与其他机制|更新内容一览|胜利、种族与比赛|社区评价|玩家战术与搭配|管理社区|编辑更新说明|平衡性建议|开发者任务|版本之间的变化|比赛时长|升级费用|聊天与项目新闻|支持开发|支持项目|一次性支持'
 };
 const navRows={ru:'Главная|Рейтинг|Турниры|История матчей|Карта|Как играть|Расы|Разное|Список изменений|Статистика|Тир-листы|Билды',en:'Home|Ladder|Tournaments|Match history|Map|How to play|Races|Miscellaneous|Changelog|Statistics|Tier lists|Builds',uk:'Головна|Рейтинг|Турніри|Історія матчів|Карта|Як грати|Раси|Різне|Список змін|Статистика|Тір-листи|Збірки',de:'Startseite|Rangliste|Turniere|Spielverlauf|Karte|Spielanleitung|Völker|Verschiedenes|Änderungen|Statistik|Tier-Listen|Builds',fr:'Accueil|Classement|Tournois|Historique|Carte|Comment jouer|Races|Divers|Notes de version|Statistiques|Tier lists|Builds',pl:'Strona główna|Ranking|Turnieje|Historia meczów|Mapa|Jak grać|Rasy|Różne|Lista zmian|Statystyki|Tier listy|Buildy','pt-BR':'Início|Ranking|Torneios|Histórico|Mapa|Como jogar|Raças|Diversos|Atualizações|Estatísticas|Tier lists|Builds',sr:'Почетна|Ранг-листа|Турнири|Историја мечева|Мапа|Како играти|Расе|Разно|Листа промена|Статистика|Тир-листе|Комбинације',ko:'홈|순위|토너먼트|경기 기록|맵|플레이 방법|종족|기타|변경 내역|통계|티어 리스트|빌드',zh:'首页|排行榜|锦标赛|比赛历史|地图|玩法指南|种族|其他|更新日志|统计|梯度榜|搭配'};
 const groupRows={ru:'Игра|База знаний|Мета|Команда|Сообщество',en:'Play|Knowledge base|Meta|Staff|Community',uk:'Гра|База знань|Мета|Команда|Спільнота',de:'Spiel|Wissensbasis|Meta|Team|Community',fr:'Jeu|Base de connaissances|Méta|Équipe|Communauté',pl:'Gra|Baza wiedzy|Meta|Zespół|Społeczność','pt-BR':'Jogo|Base de conhecimento|Meta|Equipe|Comunidade',sr:'Игра|База знања|Мета|Тим|Заједница',ko:'게임|지식 베이스|메타|운영진|커뮤니티',zh:'游戏|知识库|策略|团队|社区'};
 const colorRows={ru:'Красный|Оранжевый|Золотой|Лайм|Зелёный|Бирюзовый|Голубой|Синий|Индиго|Фиолетовый|Розовый|Светлый',en:'Red|Orange|Gold|Lime|Green|Teal|Cyan|Blue|Indigo|Purple|Pink|Light',uk:'Червоний|Помаранчевий|Золотий|Лайм|Зелений|Бірюзовий|Блакитний|Синій|Індиго|Фіолетовий|Рожевий|Світлий',de:'Rot|Orange|Gold|Limette|Grün|Türkis|Hellblau|Blau|Indigo|Violett|Rosa|Hell',fr:'Rouge|Orange|Or|Citron vert|Vert|Turquoise|Cyan|Bleu|Indigo|Violet|Rose|Clair',pl:'Czerwony|Pomarańczowy|Złoty|Limonkowy|Zielony|Turkusowy|Błękitny|Niebieski|Indygo|Fioletowy|Różowy|Jasny','pt-BR':'Vermelho|Laranja|Dourado|Lima|Verde|Turquesa|Ciano|Azul|Índigo|Roxo|Rosa|Claro',sr:'Црвена|Наранџаста|Златна|Лимета|Зелена|Тиркизна|Светлоплава|Плава|Индиго|Љубичаста|Розе|Светла',ko:'빨강|주황|금색|라임|초록|청록|하늘색|파랑|남색|보라|분홍|밝은색',zh:'红色|橙色|金色|青柠|绿色|蓝绿|青色|蓝色|靛蓝|紫色|粉色|浅色'};
 const zip=(ks,values)=>Object.fromEntries(ks.map((k,i)=>[k,values.split('|')[i]]));
 for(const locale in rows){if(rows[locale].split('|').length!==keys.length||descRows[locale].split('|').length!==descKeys.length)throw Error('Invalid preview translation '+locale);}
 const set=(el,text)=>{if(el&&typeof text==='string'&&el.textContent!==text)el.textContent=text;};
 const firstText=(el,text)=>{if(!el||!text)return;let node=[...el.childNodes].find(n=>n.nodeType===3);if(!node){node=document.createTextNode('');el.prepend(node);}if(node.textContent!==text)node.textContent=text;};
 function translate(){
  const locale=rows[document.documentElement.lang]?document.documentElement.lang:'en',copy=zip(keys,rows[locale]),desc=zip(descKeys,descRows[locale]),names=zip(descKeys.slice(0,12),navRows[locale]),groups=zip(['play','know','meta','staff','community'],groupRows[locale]);
  document.querySelectorAll('[data-copy]').forEach(el=>set(el,copy[el.dataset.copy]));
  set(document.querySelector('.preview-menu-button span'),copy.menu);
  set(document.querySelector('.preview-account span'),document.getElementById('userchip')?.hidden?copy.signIn:copy.account);
  set(document.querySelector('.preview-language small'),copy.language);
  const shopCopy=({ru:'Магазин',en:'Shop',uk:'Магазин',de:'Shop',fr:'Boutique',pl:'Sklep',pt:'Loja',sr:'Продавница',ko:'상점',zh:'商店'})[locale]||'Shop';
  set(document.querySelector('[data-preview-shop-name]'),shopCopy);
  desc.store=({ru:'Услуги и привилегии',en:'Services and privileges',uk:'Послуги та привілеї',de:'Dienste und Vorteile',fr:'Services et privilèges',pl:'Usługi i przywileje','pt-BR':'Serviços e privilégios',sr:'Услуге и привилегије',ko:'서비스와 혜택',zh:'服务与特权'})[locale]||'Services and privileges';
  firstText(document.querySelector('.preview-note'),copy.previewNote);
  document.querySelectorAll('[data-preview-desc]').forEach(el=>set(el,el.dataset.previewDesc==='members'?(window.W3CommunityNav?.[locale]||window.W3CommunityNav?.en)?.[1]:el.dataset.previewDesc==='tree'?(window.W3CommunityNav?.[locale]||window.W3CommunityNav?.en)?.[3]:desc[el.dataset.previewDesc]));
  document.querySelectorAll('[data-preview-group]').forEach(el=>set(el,groups[el.dataset.previewGroup]));
  document.querySelectorAll('#nav a[data-k],.preview-all-sections a[data-k]').forEach(a=>{firstText(a.querySelector('span'),names[a.dataset.k]);const hint=a.querySelector('[data-preview-desc]');if(hint)a.title=(names[a.dataset.k]||a.querySelector('span')?.textContent)+' — '+hint.textContent;});
  const discord=document.querySelector('.preview-top-discord');if(discord){discord.title=copy.discord;discord.setAttribute('aria-label',copy.discord);}
  set(document.querySelector('.preview-promo-tag'),copy.tourBadge);
  firstText(document.querySelector('.preview-menu-promo p'),copy.prize);
  firstText(document.querySelector('.preview-promo-action'),copy.participate+' ');
  set(document.querySelector('.preview-promo-date'),new Intl.DateTimeFormat(locale,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date('2026-11-29T12:00:00Z')).toLocaleUpperCase(locale));
  document.querySelector('#preview-all-menu')?.setAttribute('aria-label',copy.allSections);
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
  document.getElementById('preview-guest-bell')?.setAttribute('aria-label',copy.notification);
  document.getElementById('preview-guest-notifications')?.setAttribute('aria-label',copy.notification);
 }
 let pending=false;const schedule=()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;translate();});}};
 new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 new MutationObserver(schedule).observe(document.querySelector('.top'),{childList:true,subtree:true});
 document.addEventListener('click',schedule);translate();
})();

(() => {
 const discord=document.querySelector('.preview-top-discord');
 const control=document.querySelector('[data-palette="noSnow"]');
 if(!discord||!control)return;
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
 discord.after(button);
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
})();

// Mobile standings keep the original table data, links and translated headings.
(() => {
 function labelStandings(){
  document.querySelectorAll('#lt table.lt, #lseason table.stable').forEach(table=>{
   const labels=[...table.querySelectorAll('thead th')].map(th=>th.textContent.trim());
   table.querySelectorAll('tbody tr[data-go]').forEach(row=>[...row.cells].forEach((cell,i)=>{
    if(cell.dataset.label!==labels[i])cell.dataset.label=labels[i]||'';
   }));
  });
 }
 new MutationObserver(labelStandings).observe(document.getElementById('app'),{childList:true,subtree:true});labelStandings();
})();

// Home layout; original app nodes retain their handlers/data.
(() => {
 const enabled=true;
 function arrange(){
  const hero=document.querySelector('.d2hero');
  document.documentElement.classList.toggle('preview-home',enabled&&!!hero);
  if(!enabled||!hero||hero.dataset.homePreview)return;
  hero.dataset.homePreview='true';
  const intro=hero.querySelector('.d2intro'),facts=hero.querySelector('.facts');
  intro.style.setProperty('--home-art','url(/assets/chaos/chaos-keyart.png)');
  const character=document.createElement('img');character.className='newyear-hero-character';character.src='/assets/chaos/newyear-archer-v1.png';character.alt='';character.width=1376;character.height=1152;character.decoding='async';intro.append(character);
  if(facts)intro.after(facts);
  const eyebrow=document.createElement('div');eyebrow.className='preview-home-eyebrow';eyebrow.textContent='WARCRAFT III · SURVIVAL CHAOS';intro.prepend(eyebrow);
  const streams=hero.querySelector('.d2streams');
  streams?.addEventListener('click',e=>{if(e.target.closest('[data-strsel]'))streams.classList.add('preview-player-open');});
  if(streams){const close=document.createElement('button');close.type='button';close.className='preview-player-close';close.textContent='×';close.setAttribute('aria-label','Закрыть просмотр');close.onclick=()=>streams.classList.remove('preview-player-open');streams.append(close);}
 }
 new MutationObserver(arrange).observe(document.getElementById('app'),{childList:true,subtree:true});arrange();
})();


})();
