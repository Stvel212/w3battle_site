function tlLikes(list) {
  const ru = lang === 'ru';
  const button = me()
    ? '<button type="button" data-vote aria-pressed="'+Boolean(list.liked)+'" aria-label="'+(ru?'Нравится':'Like')+'">♥ '+list.likes+'</button>'
    : '<a href="/auth/login?return='+encodeURIComponent(curPath())+'">♡ '+list.likes+' · '+(ru?'Войти':'Sign in')+'</a>';
  return '<div class="tl-likes" data-tier-id="'+list.id+'">'+button+
    '<button type="button" data-voters aria-expanded="false">'+(ru?'Кто лайкнул':'Liked by')+'</button><div data-names hidden></div></div>';
}

document.addEventListener('click',async event=>{
  const action=event.target.closest?.('[data-vote],[data-voters]');
  const box=action?.closest('.tl-likes');
  if(!box)return;
  const id=Number(box.dataset.tierId),names=box.querySelector('[data-names]');
  action.disabled=true;
  try{
    if(action.hasAttribute('data-vote')){
      const {list}=await TLAPI('like',{id,on:action.getAttribute('aria-pressed')!=='true'});
      for(const item of document.querySelectorAll('.tl-likes[data-tier-id="'+id+'"]')){
        item.outerHTML=tlLikes(list);
      }
      for(const grid of document.querySelectorAll('.tlcards')){
        const count=card=>Number(card.querySelector('[data-vote]')?.textContent.slice(1).trim())||0;
        grid.append(...Array.from(grid.children).sort((a,b)=>count(b)-count(a)));
      }
    }else if(action.getAttribute('aria-expanded')==='true'){
      names.hidden=true;
      action.setAttribute('aria-expanded','false');
    }else{
      const {players}=await TLAPI('likers?id='+id);
      names.innerHTML=players.length?players.map(tlWho).join(' · '):(lang==='ru'?'Пока никто не лайкнул':'No likes yet');
      names.hidden=false;
      action.setAttribute('aria-expanded','true');
    }
  }catch(error){
    names.textContent=TLERR(error.message);
    names.hidden=false;
  }finally{action.disabled=false}
});
