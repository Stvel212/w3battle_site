let shopLanguageState=null;
pages.store=async function(id){
 const staff=(ROLE_RANK[AUTH.user?.role]||0)>=2;
 // Under construction: only admins see the catalog; everyone else, including "my services", waits.
 if(!staff&&id!=='mine'){app.innerHTML=`<div class="wrap"><main class="page shop-page shop-ui community-page"><div class="shop-empty">${shopIcon('gift')}<h2>${shopText('title')}</h2><p>${shopText('soon')}</p></div></main></div>`;return;}
 app.innerHTML=`<div class="wrap"><main class="page shop-page shop-ui community-page"><header class="shop-hero"><div><span class="eyebrow">W3BATTLE · SURVIVAL CHAOS</span><h1>${shopText('title')}</h1><p>${shopText('subtitle')}</p><div class="shop-actions"><a class="btn primary" href="/me?tab=services">${shopIcon('gift')}${shopText('mine')}</a>${staff?`<a class="btn" href="/admin/store">${shopText('manage')} →</a>`:''}</div></div><div class="shop-hero-art" aria-hidden="true">${shopIcon('crown')}<span>W3</span></div></header><div data-store-content>${loadingBox()}</div></main></div>`;
 const root=app.querySelector('[data-store-content]');
 if(id==='mine'){
  if(AUTH.user)await renderMyServices(root);else root.innerHTML=`<div class="shop-empty"><h2>${shopText('login')}</h2>${bnetButton(true)}</div>`;return;
 }
 if(id){
  try{const item=await shopAPI('/store/item?id='+encodeURIComponent(id));if(!root.isConnected)return;
   root.innerHTML=`<a class="back" href="/store">← ${shopText('back')}</a><section class="shop-detail" data-tone="${item.color}"><div class="shop-detail-art">${shopMedia(item)}<span>${esc(item.category)}</span></div><div><span class="eyebrow">${esc(item.category)}</span><h2>${esc(item.title)}</h2><p class="shop-description">${esc(item.description)}</p><h3>${shopText('benefits')}</h3><ul class="shop-benefits">${item.features.map(text=>`<li>${esc(text)}</li>`).join('')}</ul><div class="shop-detail-bottom"><span>${shopText('duration')}<b>${shopDuration(item.days)}</b></span><span>${shopText('manual')}</span></div><p class="muted">${shopText('manualHint')}</p><a class="btn primary" href="/me?tab=services">${shopText('mine')} →</a></div></section>`;
   shopModelPanel(root,item);
  }catch(e){if(root.isConnected)root.innerHTML=`<a class="back" href="/store">← ${shopText('back')}</a><div class="shop-empty" role="alert">${esc(e.message)}</div>`;}return;
 }
 root.innerHTML=`<div class="shop-layout"><aside class="shop-categories"><h2>${shopText('categories')}</h2><nav data-shop-categories></nav></aside><section><form class="shop-search"><label class="sr-only" for="shop-search">${shopText('search')}</label><input type="search" id="shop-search" name="q" placeholder="${shopText('search')}" maxlength="80"><button class="btn" type="submit">${shopText('search')}</button></form><div data-shop-results></div></section></div>`;
 let {query='',category='',page=1}=shopLanguageState||{};shopLanguageState=null;let generation=0;root.querySelector('input[name=q]').value=query;
 const results=root.querySelector('[data-shop-results]'),categories=root.querySelector('[data-shop-categories]');
 async function load(){const token=++generation;results.innerHTML=loadingBox();
  try{const data=await shopAPI('/store/catalog?'+new URLSearchParams({q:query,category,page}));if(!root.isConnected||token!==generation)return;
   categories.innerHTML=`<button class="${!category?'selected':''}" data-category="">${shopText('all')}<span>${data.categories.reduce((n,c)=>n+c.total,0)}</span></button>`+data.categories.map(c=>`<button class="${category===c.category?'selected':''}" data-category="${esc(c.category)}">${esc(c.label||c.category)}<span>${c.total}</span></button>`).join('');
   results.innerHTML=`<div class="shop-section-head"><h2>${shopText('catalog')}</h2><span class="muted">${fmtInt(data.total)}</span></div><div class="shop-grid">${data.items.map(i=>shopCard(i)).join('')}</div>${!data.items.length?`<div class="shop-empty">${shopIcon('gift')}<h3>${shopText(query||category?'noResults':'empty')}</h3><p>${shopText('emptyHint')}</p>${staff?`<a class="btn" href="/admin/store">${shopText('create')}</a>`:''}</div>`:''}${shopPager(data)}`;
  }catch(e){if(root.isConnected&&token===generation){results.innerHTML=`<div class="shop-empty" role="alert">${esc(e.message)}<button class="btn" data-retry>${shopText('retry')}</button></div>`;}}
 }
 root.querySelector('form').onsubmit=e=>{e.preventDefault();query=e.target.elements.q.value.trim();page=1;load();};
 root.onclick=e=>{const c=e.target.closest('[data-category]'),p=e.target.closest('[data-shop-page]');if(c){category=c.dataset.category;page=1;load();}if(p){page=Number(p.dataset.shopPage);load();}if(e.target.closest('[data-retry]'))load();};
 route.captureLanguageState=()=>{shopLanguageState={query,category,page};};await load();
};
