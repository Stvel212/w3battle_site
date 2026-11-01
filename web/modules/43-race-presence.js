function mountRacePresence(page){
 if(!D2.fan||page==='home')return;const main=app.querySelector('main.page');if(!main||main.querySelector('.race-presence'))return;
 const theme=['ladder','matches','match','tiers','forum'].includes(page)?'undead':['lab','race','races','stats','labstats','builds'].includes(page)?'naga':'tauren';
 const title={undead:lang==='ru'?'Власть над полем боя':'Command the battlefield',naga:lang==='ru'?'Сила древних глубин':'Power of the ancient depths',tauren:lang==='ru'?'Наследие великих воинов':'Legacy of great warriors'};
 const section=document.createElement('section');section.className='race-presence race-illustration race-illustration-'+theme;section.setAttribute('aria-label','Survival Chaos');section.innerHTML='<img class="race-character-cutout" src="/assets/chaos/'+theme+'-cutout-v1.png" alt="" decoding="async"><div class="race-presence-copy"><span>SURVIVAL CHAOS REBORN</span><strong>'+title[theme]+'</strong><small>'+(lang==='ru'?'Нежить · Наги · Таурены':'Undead · Naga · Tauren')+'</small></div>';if(page==='ladder'){
  const season=main.querySelector('.shead');if(season){season.classList.add('race-character-anchor');season.append(section);}else{main.classList.add('race-character-anchor');main.append(section);}
 }else{const target=main.querySelector('.career-showcase')||main.querySelector('.panel:not(.tablewrap)')||main.querySelector('.panel')||main;target.classList.add('race-character-anchor');if(target===main||target.getBoundingClientRect().top<300)target.classList.add('race-character-side');target.append(section);}
}
