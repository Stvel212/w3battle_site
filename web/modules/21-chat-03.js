const CHAT_STICKERS=["PikaHappy","PikaHearts","PikaLove","PikaLaugh","PikaSurprise","PikaYeah"];
// The sizes of their files (web/img): with them a sticker has its place in the list before it is loaded, and it is
// loaded when it comes near the screen. They were all asked for with the chat, 80 KB the largest, shown or not.
const CHAT_STICKER_SIZES={PikaHappy:[200,200],PikaHearts:[144,128],PikaLove:[200,180],PikaLaugh:[200,200],PikaSurprise:[194,200],PikaYeah:[200,160],PikachuSticker:[260,213]};
const chatWords=uiText;
function socialMedia(media){
  if(media?.t==='sticker'&&(CHAT_STICKERS.includes(media.id)||media.id==='PikachuSticker'))
    return '<img class="chat-sticker" src="__SITE_ASSETS__/img/'+media.id+(media.id==='PikachuSticker'?'.png':'.gif')+'" alt="'+esc(media.id)+'" width="'+CHAT_STICKER_SIZES[media.id][0]+'" height="'+CHAT_STICKER_SIZES[media.id][1]+'" loading="lazy" decoding="async">';
  if(media?.t==='file'&&/^[0-9a-f-]{36}$/.test(media.k))
    return '<a class="chat-file" href="/chat/files/'+media.k+'" download>📎 '+esc(media.name)+' · '+Math.ceil(media.size/1024)+' KB</a>';
  return '';
}
function socialControls(){
  const tools=$('#chtools');if(!tools||!me())return;
  tools.insertAdjacentHTML('beforeend',("<button type=\"button\" data-social-stickers aria-label=\""+esc(uiText("Стикеры"))+"\" title=\""+esc(uiText("Стикеры"))+"\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 13V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h7l7-7Z\"/><path d=\"M13 20v-4a3 3 0 0 1 3-3h4M7 13c1.5 2 3.5 2 5 1\"/><circle cx=\"8\" cy=\"8\" r=\".7\" fill=\"currentColor\"/><circle cx=\"14\" cy=\"8\" r=\".7\" fill=\"currentColor\"/></svg></button><button type=\"button\" data-social-clear hidden>✕</button><span data-social-grid hidden></span>"));
  tools.querySelector('[data-social-clear]').onclick=()=>{CH.extraMedia=null;chatReadyView();};
  const grid=tools.querySelector('[data-social-grid]');
  grid.innerHTML=chatStickerChoices();
  tools.querySelector('[data-social-stickers]').onclick=event=>{grid.hidden=!grid.hidden;event.currentTarget.setAttribute('aria-expanded',String(!grid.hidden));};
  grid.onclick=event=>{const button=event.target.closest('[data-sticker]');if(button){grid.hidden=true;tools.querySelector('[data-social-stickers]').setAttribute('aria-expanded','false');CH.extraMedia={sticker:button.dataset.sticker};CH.extraName=button.dataset.sticker;chatReadyView();$('#chin')?.focus();}};
}
document.addEventListener('click',event=>{
  const answer=event.target.closest('[data-chat-reply]');
  if(answer){
    const m=CH.msgs.find(m=>m.id===Number(answer.dataset.chatReply));if(m){CH.reply=m;chatReplyView();$('#chin')?.focus();};
  }
});

function chatQuote(message){
 if(!message)return '';
 const label=message.text||chatWords(uiText("Вложение"),'Attachment');
 return '<blockquote class="chat-quote"><b>'+esc(nameOf(message.bt))+'</b><span>'+esc(label.slice(0,240))+'</span></blockquote>';
}
function chatReplyView(){
 const box=$('#chreply');if(!box)return;box.hidden=!CH.reply;
 box.innerHTML=CH.reply?chatQuote(CH.reply)+("<button type=\"button\" aria-label=\""+esc(uiText("Отменить ответ","Cancel reply"))+"\">✕</button>"):'';
 if(CH.reply)box.querySelector('button').onclick=()=>{CH.reply=null;chatReplyView();};
}
function chatReadyView(){
 const box=$('#chready');if(!box)return;box.hidden=!CH.extraMedia;
 box.innerHTML=CH.extraMedia?(CH.extraMedia.sticker?socialMedia({t:'sticker',id:CH.extraMedia.sticker}):'<span>📎 '+esc(CH.extraName)+'</span>')+("<button type=\"button\" aria-label=\""+esc(uiText("Убрать вложение","Remove attachment"))+"\">✕</button>"):'';
 if(CH.extraMedia)box.querySelector('button').onclick=()=>{CH.extraMedia=null;chatReadyView();};
}

function chatStickerChoices(){return CHAT_STICKERS.map(id=>'<button type="button" data-sticker="'+id+'">'+socialMedia({t:'sticker',id})+'</button>').join('');}
