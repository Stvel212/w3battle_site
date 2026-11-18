function tlLikes(list) {
  const ru = lang === 'ru';
  const button = me()
    ? '<button type="button" data-vote title="'+(uiText("Один голос на все тир-листы","One vote across all tier lists"))+'" aria-pressed="'+Boolean(list.liked)+'" aria-label="'+(uiText("Нравится","Like"))+'">♥ '+list.likes+'</button>'
    : '<a href="/auth/login?return='+encodeURIComponent(curPath())+'">♡ '+list.likes+' · '+(uiText("Войти","Sign in"))+'</a>';
  return '<div class="tl-likes" data-tier-id="'+list.id+'">'+button+
    '<button type="button" data-voters aria-expanded="false">'+(uiText("Кто лайкнул","Liked by"))+'</button><div data-names hidden></div></div>';
}

let tlVotePending=false;
document.addEventListener('click',async event=>{
  const action=event.target.closest?.('[data-vote],[data-voters]');
  const box=action?.closest('.tl-likes');
  if(!box)return;
  const id=Number(box.dataset.tierId),names=box.querySelector('[data-names]');
  if(action.hasAttribute('data-vote') && tlVotePending)return;
  if(action.hasAttribute('data-vote'))tlVotePending=true;
  const restore=[];
  action.disabled=true;
  try{
    if(action.hasAttribute('data-vote')){
      const on=action.getAttribute('aria-pressed')!=='true';
      for(const button of document.querySelectorAll('.tl-likes [data-vote]')){
        const same=Number(button.closest('.tl-likes').dataset.tierId)===id;
        const previous=button.getAttribute('aria-pressed')==='true';
        const next=same ? on : (previous && !on);
        if(previous===next)continue;
        const label=button.textContent;
        restore.push(()=>{button.setAttribute('aria-pressed',String(previous));button.textContent=label;});
        button.setAttribute('aria-pressed',String(next));
        button.textContent='♥ '+Math.max(0,Number(label.slice(1).trim())+(next?1:-1));
      }
      const {list}=await TLAPI('like',{id,on});
      for(const button of document.querySelectorAll('.tl-likes [data-voters][aria-expanded="true"]')){
        button.setAttribute('aria-expanded','false');
        button.closest('.tl-likes').querySelector('[data-names]').hidden=true;
      }
      for(const item of document.querySelectorAll('.tl-likes')){
        const key=Number(item.dataset.tierId),button=item.querySelector('[data-vote]');
        if(key===id)item.outerHTML=tlLikes(list);
        else if(list.liked && button?.getAttribute('aria-pressed')==='true')
          item.outerHTML=tlLikes({id:key, liked:false, likes:Math.max(0,Number(button.textContent.slice(1).trim())-1)});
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
      names.innerHTML=players.length?players.map(tlWho).join(' · '):(uiText("Пока никто не лайкнул","No likes yet"));
      names.hidden=false;
      action.setAttribute('aria-expanded','true');
    }
  }catch(error){
    for(const undo of restore)undo();
    names.textContent=TLERR(error.message);
    names.hidden=false;
  }finally{if(action.hasAttribute('data-vote'))tlVotePending=false;action.disabled=false}
});
