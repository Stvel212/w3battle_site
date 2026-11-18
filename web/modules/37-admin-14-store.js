function shopDialog(title,content,onSubmit){
 const dialog=document.createElement('dialog');dialog.className='shop-dialog shop-ui community-page';
 const controller=new AbortController();
 dialog.innerHTML=`<form><header><h2>${esc(title)}</h2><button type="button" class="shop-close" aria-label="${shopText('close')}">×</button></header>${content}<p class="shop-form-status" role="alert"></p><footer class="shop-actions"><button type="submit" class="btn primary">${shopText('save')}</button><button type="button" class="btn" data-cancel>${shopText('cancel')}</button></footer></form>`;
 const form=dialog.querySelector('form'),status=form.querySelector('[role=alert]');
 dialog.querySelector('.shop-close').onclick=dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{controller.abort();dialog.remove();},{once:true});
 window.addEventListener('w3l:route',()=>dialog.close(),{signal:controller.signal});
 form.onsubmit=async e=>{e.preventDefault();if(form.dataset.busy)return;form.dataset.busy='1';const submit=form.querySelector('[type=submit]');submit.disabled=true;status.textContent='';try{await onSubmit(form);dialog.close();}catch(error){status.textContent=error.message;}finally{delete form.dataset.busy;submit.disabled=false;}};
 document.body.append(dialog);dialog.showModal();return {dialog,form};
}
function shopEditService(item,categories,done){
 const data=item||{id:crypto.randomUUID(),title:'',category:'',description:'',features:[],icon:'crown',color:'gold',days:0,published:false,sort_order:0,revision:0};
 const select=(name,values)=>`<label>${shopText(name)}<select name="${name}">${values.map(v=>`<option value="${v}" ${data[name]===v?'selected':''}>${shopText(v)}</option>`).join('')}</select></label>`;
 shopDialog(shopText(item?'edit':'create'),`<div class="shop-form-grid"><label>${shopText('name')}<input name="title" value="${esc(data.title)}" maxlength="80" required></label><label>${shopText('category')}<input name="category" value="${esc(data.category)}" maxlength="40" list="shop-category-options" required><datalist id="shop-category-options">${categories.map(c=>`<option value="${esc(c.category)}"></option>`).join('')}</datalist></label><label class="shop-form-wide">${shopText('description')}<textarea name="description" maxlength="3000" rows="4">${esc(data.description)}</textarea></label><label class="shop-form-wide">${shopText('features')}<textarea name="features" rows="4">${esc(data.features.join('\n'))}</textarea></label>${select('icon',['crown','palette','shield','gift','star'])}${select('color',['gold','green','blue','purple','red'])}<label>${shopText('defaultDays')}<input type="number" min="0" max="3650" name="days" required value="${data.days}"><small>${shopText('zero')}</small></label><label>${shopText('sort')}<input name="sort_order" type="number" min="0" max="9999" required value="${data.sort_order}"></label><label class="shop-checkbox shop-form-wide"><input name="published" type="checkbox" ${data.published?'checked':''}>${shopText('published')}</label></div>`,async form=>{
  const fields=form.elements,features=fields.features.value.split('\n').map(v=>v.trim()).filter(Boolean);
  if(features.length>12||features.some(v=>v.length>160))throw Error(lang==='ru'?'Не более 12 преимуществ, до 160 символов каждое.':'Use up to 12 benefits, each up to 160 characters.');
  await shopAPI('/admin/store/save',{id:data.id,revision:data.revision,title:fields.title.value.trim(),category:fields.category.value.trim(),description:fields.description.value.trim(),features,icon:fields.icon.value,color:fields.color.value,days:Number(fields.days.value),sort_order:Number(fields.sort_order.value),published:fields.published.checked});
  adminToast(shopText('saved'));done();
 });
}
function shopGrantService(item,done){
 const id=crypto.randomUUID();
 const {form}=shopDialog(shopText('grant'),`<div class="shop-grant-heading" data-tone="${item.color}"><i class="shop-small-icon">${shopIcon(item.icon)}</i><div><h3>${esc(item.title)}</h3><span class="muted">${esc(item.category)}</span></div></div><div class="shop-form-grid"><label class="shop-form-wide">${shopText('recipient')}<input name="battletag" placeholder="Player#1234" required maxlength="80" autocomplete="off" list="shop-recipient-options"><datalist id="shop-recipient-options"></datalist></label><label class="shop-form-wide">${shopText('grantDays')}<input name="days" type="number" min="0" max="3650" value="${item.days}" required><small>${shopText('zero')}</small></label><label class="shop-form-wide">${shopText('note')}<textarea name="note" maxlength="300" rows="2"></textarea></label></div>`,async form=>{
  await shopAPI('/admin/store/grant',{id,service_id:item.id,battletag:form.elements.battletag.value.trim(),days:Number(form.elements.days.value),note:form.elements.note.value.trim()});adminToast(shopText('granted'));done();
 });
 form.querySelector('[type=submit]').textContent=shopText('grant');
 let timer,generation=0;
 form.elements.battletag.oninput=()=>{clearTimeout(timer);const q=form.elements.battletag.value.trim(),ticket=++generation;if(q.length<2)return;
  timer=setTimeout(async()=>{try{const data=await shopAPI('/community/members?page=1&q='+encodeURIComponent(q));if(form.isConnected&&ticket===generation)form.querySelector('datalist').innerHTML=data.items.map(u=>`<option value="${esc(u.tag)}"></option>`).join('');}catch{}},250);
 };
}
async function adStore(box){
 if((ROLE_RANK[AUTH.user?.role]||0)<2){box.innerHTML=`<p>${shopText('forbidden')}</p>`;return;}
 box.classList.add('shop-ui','community-page');
 box.innerHTML=`<div class="shop-admin-head"><div><span class="eyebrow">W3BATTLE</span><h2>${shopText('manage')}</h2></div><div class="shop-actions"><a class="btn" href="/store">${shopText('catalog')} ↗</a><button type="button" class="btn primary" data-create-service>+ ${shopText('create')}</button></div></div><div class="shop-admin-tabs"><button class="btn" data-store-tab="catalog" aria-pressed="true">${shopText('catalog')}</button><button class="btn" data-store-tab="history" aria-pressed="false">${shopText('history')}</button></div><form class="shop-search"><input type="search" name="q" maxlength="80" aria-label="${shopText('search')}" placeholder="${shopText('search')}"><button type="submit" class="btn">${shopText('search')}</button></form><div data-admin-store-results></div>`;
 let tab='catalog',query='',page=1,generation=0,data={items:[],categories:[]};
 const results=box.querySelector('[data-admin-store-results]');
 async function load(){const token=++generation;results.innerHTML=loadingBox();
  try{const response=await shopAPI('/admin/store/'+(tab==='catalog'?'catalog':'grants')+'?'+new URLSearchParams({q:query,page}));if(!box.isConnected||token!==generation)return;data=response;
   results.innerHTML=tab==='catalog'?`<div class="shop-grid">${data.items.map(i=>shopCard(i,true)).join('')}</div>${!data.items.length?`<div class="shop-empty">${shopIcon('gift')}<h3>${shopText(query?'noResults':'empty')}</h3><button class="btn" data-create-service>${shopText('create')}</button></div>`:''}`:`<div class="shop-inventory">${data.items.map(i=>shopInventoryCard(i,true)).join('')||`<div class="shop-empty">${shopText('myEmpty')}</div>`}</div>`;
   results.insertAdjacentHTML('beforeend',shopPager(data));
  }catch(error){if(box.isConnected&&token===generation)results.innerHTML=`<div class="shop-empty" role="alert">${esc(error.message)}<button class="btn" data-store-retry>${shopText('retry')}</button></div>`;}
 }
 box.querySelector('form').onsubmit=e=>{e.preventDefault();query=e.target.elements.q.value.trim();page=1;load();};
 box.onclick=e=>{
  const action=e.target.closest('button');if(!action)return;
  if(action.hasAttribute('data-create-service'))shopEditService(null,data.categories||[],()=>{tab='catalog';page=1;query='';box.querySelector('input[name=q]').value='';markTab();load();});
  if(action.dataset.edit)shopEditService(data.items.find(i=>i.id===action.dataset.edit),data.categories,load);
  if(action.dataset.grant)shopGrantService(data.items.find(i=>i.id===action.dataset.grant),load);
  if(action.dataset.revoke){const item=data.items.find(i=>i.id===action.dataset.revoke);const {form}=shopDialog(shopText('revoke'),`<h3>${esc(item.title)}</h3><p>${esc(item.tag)}</p><p class="muted">${shopText('revokeHint')}</p><label>${shopText('reason')}<textarea name="reason" maxlength="300" required rows="3"></textarea></label>`,async f=>{await shopAPI('/admin/store/revoke',{id:item.id,reason:f.elements.reason.value.trim()});load();});form.querySelector('[type=submit]').textContent=shopText('revoke');}
  if(action.dataset.shopPage){page=Number(action.dataset.shopPage);load();}
  if(action.dataset.storeTab){tab=action.dataset.storeTab;query='';page=1;box.querySelector('input[name=q]').value='';markTab();load();}
  if(action.hasAttribute('data-store-retry'))load();
 };
 function markTab(){box.querySelectorAll('[data-store-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.storeTab===tab)));box.querySelector('input[name=q]').placeholder=shopText(tab==='catalog'?'search':'findUser');}
 await load();
}
