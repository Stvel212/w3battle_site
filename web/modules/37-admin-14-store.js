function shopDialog(title,content,onSubmit){
 const dialog=document.createElement('dialog');dialog.className='shop-dialog shop-ui community-page';
 const controller=new AbortController();
 dialog.innerHTML=`<form><header><h2>${esc(title)}</h2><button type="button" class="shop-close" aria-label="${shopText('close')}">×</button></header>${content}<p class="shop-form-status" role="alert"></p><footer class="shop-actions"><button type="submit" class="btn primary">${shopText('save')}</button><button type="button" class="btn" data-cancel>${shopText('cancel')}</button></footer></form>`;
 const form=dialog.querySelector('form'),status=form.querySelector('[role=alert]');
 dialog.querySelector('.shop-close').onclick=dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{controller.abort();dialog.remove();},{once:true});
 window.addEventListener('w3l:route',()=>dialog.close(),{signal:controller.signal});
 form.onsubmit=async e=>{e.preventDefault();if(form.dataset.busy)return;form.dataset.busy='1';const submit=form.querySelector('[type=submit]'),locked=[...form.querySelectorAll('input,textarea,select,button')].filter(e=>!e.disabled);locked.forEach(e=>e.disabled=true);status.textContent='';try{await onSubmit(form);dialog.close();}catch(error){status.textContent=error.message;}finally{delete form.dataset.busy;locked.forEach(e=>e.disabled=false);}};
 document.body.append(dialog);dialog.showModal();return {dialog,form};
}
function shopEditService(item,categories,done){
 const data=item||{id:crypto.randomUUID(),title:'',category:'',description:'',features:[],icon:'crown',color:'gold',days:0,published:false,sort_order:0,revision:0};
 const translations=structuredClone(data.translations||{});let translationLocale=(data.source_lang||lang)==='en'?'ru':'en';
 const translationOptions=languageOptions.map(([code,,,name])=>`<option value="${code}">${name}</option>`).join('');
 const select=(name,values)=>`<label>${shopText(name)}<select name="${name}">${values.map(v=>`<option value="${v}" ${data[name]===v?'selected':''}>${shopText(v)}</option>`).join('')}</select></label>`;
 let imageId=data.image_id||'',selectedFile=null,uploadedFile=null;
 const {form}=shopDialog(shopText(item?'edit':'create'),`<div class="shop-form-grid"><label class="shop-form-wide">${shopText('sourceLanguage')}<select name="source_lang">${translationOptions}</select><small>${shopText('translationHint')}</small></label><label>${shopText('name')}<input name="title" value="${esc(data.title)}" maxlength="80" required></label><label>${shopText('category')}<input name="category" value="${esc(data.category)}" maxlength="40" list="shop-category-options" required><datalist id="shop-category-options">${categories.map(c=>`<option value="${esc(c.category)}"></option>`).join('')}</datalist></label><div class="shop-form-wide shop-image-editor"><label>${shopText('image')}<input type="file" name="image" accept="image/png,image/jpeg,image/webp"><small>${shopText('imageHint')}</small></label><img class="shop-image-preview" alt="${shopText('image')}" ${imageId?`src="/store/image?id=${imageId}"`:'hidden'}><button type="button" class="btn" data-remove-image ${imageId?'':'hidden'}>${shopText('removeImage')}</button></div><label class="shop-form-wide">${shopText('description')}<textarea name="description" maxlength="3000" rows="4">${esc(data.description)}</textarea></label><label class="shop-form-wide">${shopText('features')}<textarea name="features" rows="4">${esc(data.features.join('\n'))}</textarea></label><details class="shop-translations shop-form-wide"><summary>${shopText('translations')}</summary><label>${shopText('translations')}<select name="translation_locale">${translationOptions}</select></label><label>${shopText('name')}<input name="tr_title" maxlength="240"></label><label>${shopText('category')}<input name="tr_category" maxlength="120"></label><label>${shopText('description')}<textarea name="tr_description" maxlength="6000" rows="3"></textarea></label><label>${shopText('features')}<textarea name="tr_features" rows="3"></textarea></label></details>${select('icon',['crown','palette','shield','gift','star'])}${select('color',['gold','green','blue','purple','red'])}<label>${shopText('defaultDays')}<input type="number" min="0" max="3650" name="days" required value="${data.days}"><small>${shopText('zero')}</small></label><label>${shopText('sort')}<input name="sort_order" type="number" min="0" max="9999" required value="${data.sort_order}"></label><label class="shop-checkbox shop-form-wide"><input name="published" type="checkbox" ${data.published?'checked':''}>${shopText('published')}</label></div>`,async form=>{
  const fields=form.elements,features=fields.features.value.split('\n').map(v=>v.trim()).filter(Boolean);
  if(features.length>12||features.some(v=>v.length>160))throw Error(uiText("Не более 12 преимуществ, до 160 символов каждое.","Use up to 12 benefits, each up to 160 characters."));
  if(selectedFile&&uploadedFile!==selectedFile){const blob=await shopPrepareImage(selectedFile);const response=await fetch('/admin/store/image',{method:'POST',headers:{'Content-Type':'image/webp',Accept:'application/json'},body:blob});const result=await response.json();if(!response.ok)throw Error(SHOP_COPY[result.error]?shopText(result.error):shopText('failed'));imageId=result.id;uploadedFile=selectedFile;}
  captureTranslation();form.querySelector('[role=alert]').textContent=shopText('translating');
  await shopAPI('/admin/store/save',{model_key:fields.model_key.value,auto_translate:true,source_lang:fields.source_lang.value,translations,image_id:imageId,id:data.id,revision:data.revision,title:fields.title.value.trim(),category:fields.category.value.trim(),description:fields.description.value.trim(),features,icon:fields.icon.value,color:fields.color.value,days:Number(fields.days.value),sort_order:Number(fields.sort_order.value),published:fields.published.checked});
  adminToast(shopText('saved'));done();
 });
 form.querySelector('.shop-image-editor').insertAdjacentHTML('afterend',`<label class="shop-form-wide">${shopText('model')}<select name="model_key"><option value="">${shopText('noModel')}</option>${Object.entries(STORE_MODELS).map(([key,m])=>`<option value="${esc(key)}">${esc(m.label)} · ${esc(m.author)}</option>`).join('')}</select></label>`);
 form.elements.model_key.value=data.model_key||'';
 form.elements.source_lang.value=data.source_lang||lang;form.elements.translation_locale.value=translationLocale;
 function captureTranslation(){const entry={};for(const field of ['title','category','description']){const value=form.elements['tr_'+field].value.trim();if(value)entry[field]=value;}const features=form.elements.tr_features.value.split('\n').map(v=>v.trim()).filter(Boolean);if(features.length)entry.features=features;translations[translationLocale]=entry;}
 function showTranslation(){const entry=translations[translationLocale]||{};for(const field of ['title','category','description'])form.elements['tr_'+field].value=entry[field]||'';form.elements.tr_features.value=(entry.features||[]).join('\n');}
 form.elements.translation_locale.onchange=()=>{captureTranslation();translationLocale=form.elements.translation_locale.value;showTranslation();};showTranslation();
 const preview=form.querySelector('.shop-image-preview'),remove=form.querySelector('[data-remove-image]');let previewUrl='';
 const cleanup=()=>{if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl='';};
 form.closest('dialog').addEventListener('close',cleanup,{once:true});
 form.elements.image.onchange=()=>{const file=form.elements.image.files[0];if(!file)return;const status=form.querySelector('[role=alert]');if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8*1024*1024){status.textContent=shopText(file.size>8*1024*1024?'store_image_too_large':'invalid_store_image');form.elements.image.value='';return;}status.textContent='';cleanup();selectedFile=file;previewUrl=URL.createObjectURL(file);preview.src=previewUrl;preview.hidden=false;remove.hidden=false;};
 remove.onclick=()=>{cleanup();selectedFile=null;uploadedFile=null;imageId='';form.elements.image.value='';preview.removeAttribute('src');preview.hidden=true;remove.hidden=true;};
}
async function shopPrepareImage(file){
 let bitmap;try{bitmap=await createImageBitmap(file);}catch{throw Error(shopText('invalid_store_image'));}
 try{const scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.86));if(!blob||blob.type!=='image/webp')throw Error(shopText('invalid_store_image'));if(blob.size>2097152)throw Error(shopText('store_image_too_large'));return blob;}finally{bitmap.close();}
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
