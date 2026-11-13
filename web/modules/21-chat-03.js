const CHAT_STICKERS=['Human','Orc','Undead','NightElf','Pandaren','Murloc','Tauren','Demon'];
const chatWords=(ru,en)=>lang==='ru'?ru:en;
async function socialRequest(path,body){
  const response=await fetch(path,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:{Accept:'application/json'},body:body?JSON.stringify(body):undefined});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'request_failed');
  return data;
}
function socialMedia(media){
  if(media?.t==='sticker'&&CHAT_STICKERS.includes(media.id))
    return '<img class="chat-sticker" src="__SITE_ASSETS__/img/'+media.id+'.png" alt="'+esc(media.id)+'">';
  if(media?.t==='file'&&/^[0-9a-f-]{36}$/.test(media.k))
    return '<a class="chat-file" href="/chat/files/'+media.k+'" download>📎 '+esc(media.name)+' · '+Math.ceil(media.size/1024)+' KB</a>';
  return '';
}
async function pickChatFile(to){
  return new Promise(resolve=>{
    const input=document.createElement('input');input.type='file';
    input.oncancel=()=>resolve(null);
    input.onchange=async()=>{
      const file=input.files[0];if(!file)return resolve(null);
      if(file.size>8*1024*1024)return resolve({error:chatWords('Максимум 8 МБ','Maximum 8 MB')});
      try{
        const url='/chat/files/upload?name='+encodeURIComponent(file.name)+(to?'&to='+encodeURIComponent(to):'');
        const response=await fetch(url,{method:'POST',body:file});
        const data=await response.json();if(!response.ok)throw new Error(data.error);
        resolve({file:data.key,name:file.name});
      }catch(error){resolve({error:error.message});}
    };input.click();
  });
}
function socialDialog(initialTo='',forward=null){
  if(!me())return;
  const dialog=document.createElement('dialog');dialog.className='chat-dialog';
  dialog.innerHTML='<header><b>'+chatWords('Личные сообщения','Private messages')+'</b><button type="button" data-close>✕</button></header><label>'+chatWords('Получатель','Recipient')+'<select data-peer><option value="">—</option></select></label><div data-history class="private-history"></div><form><textarea maxlength="2000" required aria-label="'+chatWords('Сообщение','Message')+'"></textarea><div data-ready></div><button type="button" data-clear>'+chatWords('Убрать вложение','Remove attachment')+'</button><div class="social-actions"><button type="button" data-file>📎 '+chatWords('Файл','File')+'</button><button type="button" data-stickers>🎭</button><button type="submit">'+t('chat.send')+'</button></div><div data-sticker-grid hidden></div><p role="status"></p></form>';
  document.body.append(dialog);dialog.showModal();
  const peer=dialog.querySelector('[data-peer]'),history=dialog.querySelector('[data-history]'),form=dialog.querySelector('form'),input=dialog.querySelector('textarea'),status=dialog.querySelector('[role=status]');
  let media=null,loading=false,generation=0;
  const refresh=async()=>{
    if(!peer.value||loading)return;loading=true;const to=peer.value,revision=generation;
    try{const data=await socialRequest('/chat/private?to='+encodeURIComponent(to));
      if(revision!==generation)return;
      const bottom=history.scrollHeight-history.scrollTop-history.clientHeight<50;
      history.innerHTML=data.messages.map(m=>'<article><b>'+esc(nameOf(m.bt))+'</b><small> '+mskHM(m.at)+'</small><p>'+esc(m.text)+'</p>'+socialMedia(m.media)+(typeof chatMedia==='function'?chatMedia(m):'')+'<button type="button" data-forward="'+m.id+'">↪</button></article>').join('');
      history.querySelectorAll('[data-forward]').forEach(button=>button.onclick=()=>{
        const m=data.messages.find(m=>m.id===Number(button.dataset.forward));
        socialDialog('',{...m,private:true});
      });
      if(bottom)history.scrollTop=history.scrollHeight;
    }catch(error){status.textContent=error.message;}finally{loading=false;}
  };
  peer.onchange=()=>{generation++;history.innerHTML='';media=null;dialog.querySelector('[data-ready]').textContent='';input.required=true;refresh();};
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  const timer=setInterval(refresh,4000);
  dialog.onclose=()=>{clearInterval(timer);generation++;dialog.remove();};
  socialRequest('/chat/users').then(data=>{
    peer.innerHTML+=[...new Set(data.users.map(u=>u.bt))].filter(bt=>!sameTag(bt,me())).map(bt=>'<option value="'+esc(bt)+'">'+esc(bt)+'</option>').join('');
    peer.value=initialTo;
    if(forward){input.required=false;input.readOnly=true;input.value=chatWords('Переслано от ','Forwarded from ')+forward.bt+'\n'+forward.text;}
    refresh();
  }).catch(error=>status.textContent=error.message);
  dialog.querySelector('[data-file]').onclick=async()=>{
    if(!peer.value)return;
    const to=peer.value,button=dialog.querySelector('[data-file]');button.disabled=true;
    const file=await pickChatFile(to);button.disabled=false;
    if(to!==peer.value)return;
    if(file?.error){status.textContent=file.error;return;}
    if(file){media={file:file.file};input.required=false;dialog.querySelector('[data-ready]').textContent=file.name;}
  };
  dialog.querySelector('[data-clear]').onclick=()=>{media=null;dialog.querySelector('[data-ready]').textContent='';input.required=!forward;};
  const grid=dialog.querySelector('[data-sticker-grid]');
  grid.innerHTML=CHAT_STICKERS.map(id=>'<button type="button" data-sticker="'+id+'"><img src="__SITE_ASSETS__/img/'+id+'.png" alt="'+id+'"></button>').join('');
  dialog.querySelector('[data-stickers]').onclick=()=>grid.hidden=!grid.hidden;
  grid.onclick=event=>{const button=event.target.closest('[data-sticker]');if(button){media={sticker:button.dataset.sticker};input.required=false;dialog.querySelector('[data-ready]').textContent=button.dataset.sticker;grid.hidden=true;}};
  form.onsubmit=async event=>{
    event.preventDefault();if(!peer.value)return;
    const button=form.querySelector('[type=submit]');button.disabled=true;peer.disabled=true;
    try{await socialRequest('/chat/private',{to:peer.value,text:forward?'':input.value,media,forward:forward?{id:forward.id,private:!!forward.private}:undefined});forward=null;input.readOnly=false;input.value='';input.required=true;media=null;dialog.querySelector('[data-ready]').textContent='';await refresh();}
    catch(error){status.textContent=error.message;}finally{button.disabled=false;peer.disabled=false;}
  };
}
function socialControls(){
  const tools=$('#chtools');if(!tools||!me())return;
  tools.insertAdjacentHTML('beforeend','<button type="button" data-social-file>📎</button><button type="button" data-social-stickers>🎭</button><button type="button" data-social-private>'+chatWords('Личные','Messages')+'</button><button type="button" data-social-clear hidden>✕</button><span data-social-grid hidden></span>');
  tools.querySelector('[data-social-clear]').onclick=()=>{CH.extraMedia=null;tools.querySelector('[data-social-clear]').hidden=true;$('#cherr').textContent='';};
  tools.querySelector('[data-social-private]').onclick=()=>socialDialog();
  tools.querySelector('[data-social-file]').onclick=async()=>{
    const button=tools.querySelector('[data-social-file]');button.disabled=true;
    const file=await pickChatFile();button.disabled=false;
    if(file?.error)$('#cherr').textContent=file.error;
    else if(file){CH.extraMedia={file:file.file};tools.querySelector('[data-social-clear]').hidden=false;$('#cherr').textContent=chatWords('Прикреплён ','Attached ')+file.name;}
  };
  const grid=tools.querySelector('[data-social-grid]');
  grid.innerHTML=CHAT_STICKERS.map(id=>'<button type="button" data-sticker="'+id+'"><img width="48" height="48" src="__SITE_ASSETS__/img/'+id+'.png" alt="'+id+'"></button>').join('');
  tools.querySelector('[data-social-stickers]').onclick=()=>grid.hidden=!grid.hidden;
  grid.onclick=event=>{const button=event.target.closest('[data-sticker]');if(button){grid.hidden=true;chatSend({sticker:button.dataset.sticker});}};
}
document.addEventListener('click',event=>{
  const forward=event.target.closest('[data-chat-forward]'),personal=event.target.closest('[data-chat-personal]');
  if(forward){
    const m=CH.msgs.find(m=>m.id===Number(forward.dataset.chatForward));if(m)socialDialog('',m);
  }
  if(personal)socialDialog(personal.dataset.chatPersonal);
});
