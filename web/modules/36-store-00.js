const SHOP_COPY={
 title:['Магазин','Store'],mine:['Мои услуги','My services'],manage:['Управление магазином','Manage store'],
 subtitle:['Услуги и привилегии сообщества Survival Chaos. Всё, что вы получили, — в личном кабинете.','Services and privileges for the Survival Chaos community. Find your granted services in your account.'],
 catalog:['Каталог услуг','Service catalog'],categories:['Категории','Categories'],all:['Все услуги','All services'],search:['Найти услугу','Find a service'],
 details:['Подробнее','Details'],back:['В каталог','Back to catalog'],benefits:['Что входит','Included benefits'],duration:['Срок действия','Duration'],permanent:['Бессрочно','Permanent'],days:['дн.','days'],
 manual:['Выдаёт администрация','Granted by an administrator'],manualHint:['Услугу выдаёт администрация проекта. Полученные услуги появятся в личном кабинете.','Project administrators grant services. Granted services appear in your account.'],
 empty:['Каталог скоро пополнится','New services are on the way'],emptyHint:['Здесь появятся опубликованные услуги проекта.','Published project services will appear here.'],noResults:['Ничего не найдено','No matching services'],
 create:['Создать услугу','Create service'],edit:['Редактировать','Edit'],save:['Сохранить','Save'],cancel:['Отмена','Cancel'],close:['Закрыть','Close'],
 name:['Название','Name'],category:['Категория','Category'],description:['Описание','Description'],features:['Преимущества — каждое с новой строки','Benefits — one per line'],icon:['Значок','Icon'],color:['Цвет','Color'],
 sort:['Порядок в каталоге','Catalog order'],defaultDays:['Срок по умолчанию, дней','Default duration, days'],zero:['0 — бессрочно','0 — permanent'],published:['Показывать в каталоге','Show in catalog'],draft:['Скрыта','Hidden'],visible:['Опубликована','Published'],
 grant:['Выдать услугу','Grant service'],recipient:['BattleTag получателя','Recipient BattleTag'],grantDays:['Выдать на срок, дней','Grant for days'],note:['Комментарий для администрации','Staff note'],
 granted:['Услуга выдана','Service granted'],saved:['Услуга сохранена','Service saved'],history:['История выдач','Grant history'],findUser:['Найти по BattleTag','Find by BattleTag'],
 active:['Активна','Active'],expired:['Срок истёк','Expired'],revoked:['Отозвана','Revoked'],since:['Выдана','Granted'],until:['До','Until'],
 revoke:['Отозвать','Revoke'],reason:['Причина отзыва','Revocation reason'],revokeHint:['Услуга перестанет действовать. Запись останется в истории.','The service will become inactive. Its record stays in the history.'],
 myEmpty:['Пока нет выданных услуг','No granted services yet'],myHint:['После выдачи администратором услуги появятся здесь вместе со сроком действия.','Services granted by an administrator appear here with their expiry dates.'],
 login:['Войдите, чтобы посмотреть свои услуги','Sign in to view your services'],retry:['Повторить','Retry'],prev:['Назад','Previous'],next:['Далее','Next'],
 failed:['Не удалось выполнить действие. Попробуйте ещё раз.','Could not complete the action. Try again.'],
 store_conflict:['Данные изменились или эта услуга уже активна у игрока. Обновите список и проверьте историю.','The data changed or this service is already active for the player. Refresh the list and check the history.'],
 store_user_not_found:['Этот BattleTag не найден среди зарегистрированных пользователей.','This BattleTag is not a registered user.'],service_not_found:['Услуга скрыта или не найдена.','This service is hidden or unavailable.'],
 forbidden:['Недостаточно прав.','You do not have permission.'],not_signed_in:['Войдите в аккаунт.','Please sign in.'],rate_limited:['Слишком много действий. Попробуйте через минуту.','Too many actions. Try again in a minute.'],
 crown:['Корона','Crown'],palette:['Палитра','Palette'],shield:['Щит','Shield'],gift:['Подарок','Gift'],star:['Звезда','Star'],
 gold:['Золотой','Gold'],green:['Зелёный','Green'],blue:['Синий','Blue'],purple:['Фиолетовый','Purple'],red:['Красный','Red']
};
function shopText(key){return SHOP_COPY[key]?.[lang==='ru'?0:1]||key;}
for(const [locale,dictionary] of Object.entries(window.I18N)){
 const label=({ru:'Магазин',en:'Store',uk:'Магазин',de:'Shop',fr:'Boutique',pl:'Sklep','pt-BR':'Loja',sr:'Продавница',ko:'상점',zh:'商店'})[locale]||'Store';
 dictionary.nav={...dictionary.nav,store:label};dictionary.adm={...dictionary.adm,tabs:{...dictionary.adm?.tabs,store:label}};
}
const SHOP_GLYPHS={crown:'<path d="m3 7 5 4 4-7 4 7 5-4-2 12H5ZM6 22h12"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h4a4 4 0 0 0 4-4c0-3-4-6-9-6Z"/><circle cx="7" cy="9" r="1"/><circle cx="11" cy="6" r="1"/><circle cx="6" cy="14" r="1"/>',shield:'<path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6ZM8 12l3 3 5-6"/>',gift:'<path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13"/><path d="M12 8S3 8 5 4c2-4 7 4 7 4Zm0 0s9 0 7-4c-2-4-7 4-7 4Z"/>',star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/>'};
function shopIcon(key){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SHOP_GLYPHS[key]||SHOP_GLYPHS.crown}</svg>`;}
function shopDuration(days){return days?`${fmtInt(days)} ${shopText('days')}`:shopText('permanent');}
async function shopAPI(path,body){
 const response=await fetch(path,{cache:'no-store',headers:{Accept:'application/json',...(body!==undefined?{'Content-Type':'application/json'}:{})},...(body!==undefined?{method:'POST',body:JSON.stringify(body)}:{})});
 const data=await response.json().catch(()=>({}));if(!response.ok)throw Error(SHOP_COPY[data.error]?shopText(data.error):shopText('failed'));return data;
}
function shopPager(data){return data.pages>1?`<nav class="shop-pagination" aria-label="${esc(shopText('catalog'))}"><button type="button" class="btn" data-shop-page="${data.page-1}" ${data.page===1?'disabled':''}>← ${shopText('prev')}</button><span>${data.page} / ${data.pages}</span><button type="button" class="btn" data-shop-page="${data.page+1}" ${data.page>=data.pages?'disabled':''}>${shopText('next')} →</button></nav>`:'';}
function shopCard(item,admin=false){return `<article class="shop-card" data-service-id="${esc(item.id)}" data-tone="${esc(item.color)}"><div class="shop-card-art">${shopIcon(item.icon)}<span>${esc(item.category)}</span>${admin?`<small class="shop-publication">${shopText(item.published?'visible':'draft')}</small>`:''}</div><div class="shop-card-body"><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><ul>${item.features.slice(0,3).map(text=>`<li>${esc(text)}</li>`).join('')}</ul><footer><span class="shop-duration">${shopDuration(item.days)}</span>${admin?`<div class="shop-actions"><button class="btn" data-edit="${item.id}">${shopText('edit')}</button><button class="btn primary" data-grant="${item.id}" ${item.published?'':'disabled'}>${shopText('grant')}</button></div>`:`<a class="btn" href="/store/${item.id}">${shopText('details')} →</a>`}</footer></div></article>`;}
function shopInventoryCard(item,admin){return `<article class="shop-inventory-item" data-tone="${esc(item.color)}"><i class="shop-small-icon">${shopIcon(item.icon)}</i><div><h3>${esc(item.title)}</h3>${admin?`<a href="${href('player',item.tag)}">${playerLabel(item.tag)}</a>`:`<span class="muted">${esc(item.category)}</span>`}<p>${shopText('since')}: ${new Date(item.granted_at).toLocaleDateString(lang)} · ${item.expires_at?shopText('until')+': '+new Date(item.expires_at).toLocaleString(lang):shopText('permanent')}</p>${admin&&item.note?`<p>${esc(item.note)}</p>`:''}${admin&&item.revoke_reason?`<p>${esc(item.revoke_reason)}</p>`:''}</div><span class="shop-state" data-state="${item.status}">${shopText(item.status)}</span>${admin&&item.status==='active'?`<button type="button" class="btn" data-revoke="${item.id}">${shopText('revoke')}</button>`:''}${!admin&&item.description?`<details><summary>${shopText('details')}</summary><p>${esc(item.description)}</p><ul>${item.features.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></details>`:''}</article>`;}
async function renderMyServices(box,page=1){
 box.classList.add('shop-ui');box.innerHTML=loadingBox();
 try{const data=await shopAPI('/store/mine?page='+page);if(!box.isConnected)return;
  box.innerHTML=`<div class="shop-section-head"><p class="muted">${shopText('myHint')}</p><a class="btn" href="/store">${shopText('catalog')} →</a></div><div class="shop-inventory">${data.items.length?data.items.map(i=>shopInventoryCard(i,false)).join(''):`<div class="shop-empty">${shopIcon('gift')}<h3>${shopText('myEmpty')}</h3></div>`}</div>${shopPager(data)}`;
  box.onclick=e=>{const b=e.target.closest('[data-shop-page]');if(b)renderMyServices(box,Number(b.dataset.shopPage));};
 }catch(error){if(box.isConnected){box.innerHTML=`<p role="alert">${esc(error.message)}</p><button type="button" class="btn">${shopText('retry')}</button>`;box.querySelector('button').onclick=()=>renderMyServices(box,page);}}
}
