const CHAT_STICKERS=["PikaHappy","PikaHearts","PikaLove","PikaLaugh","PikaSurprise","PikaYeah"];
const chatWords=(ru,en)=>lang==='ru'?ru:en;
async function socialRequest(path,body){
  const response=await fetch(path,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:{Accept:'application/json'},body:body?JSON.stringify(body):undefined});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'request_failed');
  return data;
}
function socialMedia(media){
  if(media?.t==='sticker'&&(CHAT_STICKERS.includes(media.id)||media.id==='PikachuSticker'))
    return '<img class="chat-sticker" src="__SITE_ASSETS__/img/'+media.id+(media.id==='PikachuSticker'?'.png':'.gif')+'" alt="'+esc(media.id)+'">';
  if(media?.t==='file'&&/^[0-9a-f-]{36}$/.test(media.k))
    return '<a class="chat-file" href="/chat/files/'+media.k+'" download>📎 '+esc(media.name)+' · '+Math.ceil(media.size/1024)+' KB</a>';
  return '';
}
function socialDialog(initialTo=''){
  if(!me())return;
  const dialog=document.createElement('dialog');dialog.className='chat-dialog';
  dialog.innerHTML='<header><b>'+chatWords('Личные сообщения','Private messages')+'</b><button type="button" data-close>✕</button></header><label>'+chatWords('Получатель','Recipient')+'<select data-peer><option value="">—</option></select></label><div data-history class="private-history"></div><form><div data-reply class="reply-draft" hidden></div><textarea maxlength="2000" required aria-label="'+chatWords('Сообщение','Message')+'"></textarea><div data-ready></div><button type="button" data-clear>'+chatWords('Убрать вложение','Remove attachment')+'</button><div class="social-actions"><button type="button" data-stickers aria-label="Стикеры" title="Стикеры" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h7l7-7Z"/><path d="M13 20v-4a3 3 0 0 1 3-3h4M7 13c1.5 2 3.5 2 5 1"/><circle cx="8" cy="8" r=".7" fill="currentColor"/><circle cx="14" cy="8" r=".7" fill="currentColor"/></svg></button><button type="submit">'+t('chat.send')+'</button></div><div data-sticker-grid hidden></div><p role="status"></p></form>';
  document.body.append(dialog);dialog.showModal();
  const peer=dialog.querySelector('[data-peer]'),history=dialog.querySelector('[data-history]'),form=dialog.querySelector('form'),input=dialog.querySelector('textarea'),status=dialog.querySelector('[role=status]');
  let media=null,reply=null,loading=false,generation=0;
  const refresh=async()=>{
    if(!peer.value||loading)return;loading=true;const to=peer.value,revision=generation;
    try{const data=await socialRequest('/chat/private?to='+encodeURIComponent(to));
      if(revision!==generation)return;
      const bottom=history.scrollHeight-history.scrollTop-history.clientHeight<50;
      history.innerHTML=data.messages.map(m=>'<article class="'+(sameTag(m.bt,me())?'mine':'')+'"><b>'+esc(nameOf(m.bt))+'</b><small> '+mskHM(m.at)+'</small>'+chatQuote(m.media?.reply)+'<p>'+esc(m.text)+'</p>'+socialMedia(m.media)+(typeof chatMedia==='function'?chatMedia(m):'')+'<button type="button" data-reply-id="'+m.id+'">↩ '+chatWords('Ответить','Reply')+'</button></article>').join('');
      history.querySelectorAll('[data-reply-id]').forEach(button=>button.onclick=()=>{
        const m=data.messages.find(m=>m.id===Number(button.dataset.replyId));
        reply=m;const box=dialog.querySelector('[data-reply]');box.hidden=false;box.innerHTML=chatQuote(m)+'<button type="button" data-cancel-reply>✕</button>';box.querySelector('button').onclick=()=>{reply=null;box.hidden=true;};input.focus();
      });
      if(bottom)history.scrollTop=history.scrollHeight;
    }catch(error){status.textContent=error.message;}finally{loading=false;}
  };
  peer.onchange=()=>{reply=null;dialog.querySelector('[data-reply]').hidden=true;generation++;history.innerHTML='';media=null;dialog.querySelector('[data-ready]').textContent='';input.required=true;refresh();};
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  const timer=setInterval(refresh,4000);
  dialog.onclose=()=>{clearInterval(timer);generation++;dialog.remove();};
  socialRequest('/chat/users').then(data=>{
    peer.innerHTML+=[...new Set(data.users.map(u=>u.bt))].filter(bt=>!sameTag(bt,me())).map(bt=>'<option value="'+esc(bt)+'">'+esc(bt)+'</option>').join('');
    peer.value=initialTo;
    refresh();
  }).catch(error=>status.textContent=error.message);
  dialog.querySelector('[data-clear]').onclick=()=>{media=null;dialog.querySelector('[data-ready]').textContent='';input.required=true;};
  const grid=dialog.querySelector('[data-sticker-grid]');
  grid.innerHTML=CHAT_STICKERS.map(id=>'<button type="button" data-sticker="'+id+'"><img src="__SITE_ASSETS__/img/'+id+'.gif" alt="'+id+'"></button>').join('')+'<a class="sticker-credit" href="https://tenor.com/ru/search/pikachu-stickers-gifs?format=stickers" target="_blank" rel="noopener noreferrer">Tenor ↗</a>';
  dialog.querySelector('[data-stickers]').onclick=event=>{grid.hidden=!grid.hidden;event.currentTarget.setAttribute('aria-expanded',String(!grid.hidden));};
  grid.onclick=event=>{const button=event.target.closest('[data-sticker]');if(button){media={sticker:button.dataset.sticker};input.required=false;dialog.querySelector('[data-ready]').innerHTML=socialMedia({t:'sticker',id:button.dataset.sticker});grid.hidden=true;dialog.querySelector('[data-stickers]').setAttribute('aria-expanded','false');}};
  form.onsubmit=async event=>{
    event.preventDefault();if(!peer.value)return;
    const button=form.querySelector('[type=submit]');button.disabled=true;peer.disabled=true;
    try{await socialRequest('/chat/private',{to:peer.value,text:input.value,media,replyTo:reply?.id});reply=null;dialog.querySelector('[data-reply]').hidden=true;input.value='';input.required=true;media=null;dialog.querySelector('[data-ready]').textContent='';await refresh();}
    catch(error){status.textContent=error.message;}finally{button.disabled=false;peer.disabled=false;}
  };
}
function socialControls(){
  const tools=$('#chtools');if(!tools||!me())return;
  tools.insertAdjacentHTML('beforeend','<button type="button" data-social-stickers aria-label="Стикеры" title="Стикеры" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h7l7-7Z"/><path d="M13 20v-4a3 3 0 0 1 3-3h4M7 13c1.5 2 3.5 2 5 1"/><circle cx="8" cy="8" r=".7" fill="currentColor"/><circle cx="14" cy="8" r=".7" fill="currentColor"/></svg></button><button type="button" data-social-private>'+chatWords('Личные','Messages')+'</button><button type="button" data-social-clear hidden>✕</button><span data-social-grid hidden></span>');
  tools.querySelector('[data-social-clear]').onclick=()=>{CH.extraMedia=null;chatReadyView();};
  tools.querySelector('[data-social-private]').onclick=()=>socialDialog();
  const grid=tools.querySelector('[data-social-grid]');
  grid.innerHTML=CHAT_STICKERS.map(id=>'<button type="button" data-sticker="'+id+'"><img width="48" height="48" src="__SITE_ASSETS__/img/'+id+'.png" alt="'+id+'"></button>').join('')+'<a class="sticker-credit" href="https://tenor.com/ru/search/pikachu-stickers-gifs?format=stickers" target="_blank" rel="noopener noreferrer">Tenor ↗</a>';
  tools.querySelector('[data-social-stickers]').onclick=event=>{grid.hidden=!grid.hidden;event.currentTarget.setAttribute('aria-expanded',String(!grid.hidden));};
  grid.onclick=event=>{const button=event.target.closest('[data-sticker]');if(button){grid.hidden=true;tools.querySelector('[data-social-stickers]').setAttribute('aria-expanded','false');CH.extraMedia={sticker:button.dataset.sticker};CH.extraName=button.dataset.sticker;chatReadyView();$('#chin')?.focus();}};
}
document.addEventListener('click',event=>{
  const answer=event.target.closest('[data-chat-reply]'),personal=event.target.closest('[data-chat-personal]');
  if(answer){
    const m=CH.msgs.find(m=>m.id===Number(answer.dataset.chatReply));if(m){CH.reply=m;chatReplyView();$('#chin')?.focus();};
  }
  if(personal)socialDialog(personal.dataset.chatPersonal);
});

function chatQuote(message){
 if(!message)return '';
 const label=message.text||chatWords('Вложение','Attachment');
 return '<blockquote class="chat-quote"><b>'+esc(nameOf(message.bt))+'</b><span>'+esc(label.slice(0,240))+'</span></blockquote>';
}
function chatReplyView(){
 const box=$('#chreply');if(!box)return;box.hidden=!CH.reply;
 box.innerHTML=CH.reply?chatQuote(CH.reply)+'<button type="button" aria-label="Cancel reply">✕</button>':'';
 if(CH.reply)box.querySelector('button').onclick=()=>{CH.reply=null;chatReplyView();};
}
function chatReadyView(){
 const box=$('#chready');if(!box)return;box.hidden=!CH.extraMedia;
 box.innerHTML=CH.extraMedia?(CH.extraMedia.sticker?socialMedia({t:'sticker',id:CH.extraMedia.sticker}):'<span>📎 '+esc(CH.extraName)+'</span>')+'<button type="button" aria-label="Remove attachment">✕</button>':'';
 if(CH.extraMedia)box.querySelector('button').onclick=()=>{CH.extraMedia=null;chatReadyView();};
}
