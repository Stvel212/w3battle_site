// Profile-only scenery, recurring Pikachu and pony interactions. All timers stop on navigation.
function mountProfilePonies(tag) {
 if(String(tag).toLowerCase()!=='deadnoobs#21401')return;
 const root=app.querySelector('.profile');if(!root)return;
 window.__deadnoobsSceneCleanup?.();root.classList.add('deadnoobs-profile');
 const hour=Number(new Intl.DateTimeFormat('en',{timeZone:'Europe/Moscow',hour:'numeric',hourCycle:'h23'}).format(new Date()));
 root.dataset.mood=hour>=7&&hour<20?'day':'night';
 const scenery=document.createElement('div');scenery.className='deadnoobs-scenery';scenery.setAttribute('aria-hidden','true');scenery.innerHTML='<i class="scene-orb"></i><i class="scene-mountains"></i><i class="scene-hills"></i><i class="scene-fireflies"></i>';root.prepend(scenery);
 const layer=document.createElement('div');layer.className='profile-ponies';layer.setAttribute('aria-hidden','true');document.body.append(layer);
 const intro=document.createElement('div');intro.className='profile-arrival';intro.textContent='⚡ '+uiText('Deadnoobs на арене','Deadnoobs enters the arena');layer.append(intro);
 const guest=document.createElement('div');guest.className='profile-pika-guest';guest.innerHTML='<img src="/assets/profile/pikachu-jump-v1.gif" alt=""><span>⚡ Pika-pika! ⚡</span>';layer.append(guest);
 const specs=[['applejack',false,-1,88],['fluttershy',true,-1,108],['pinkie',false,1,138],['rainbow',true,-1,100],['rarity',false,-1,100],['twilight',false,1,98]];
 const actors=specs.map(([name,fly,facing,width],i)=>{const wrap=document.createElement('div'),image=document.createElement('img'),sleep=document.createElement('span');wrap.className='profile-pony-actor';image.src='/assets/profile/ponies/'+name+'.gif';image.alt='';image.draggable=false;image.className='profile-pony';image.style.width=width+'px';sleep.className='pony-sleep';sleep.textContent='z Z';wrap.append(image,sleep);layer.append(wrap);return {wrap,image,fly,facing,width,x:(i+.5)/6*innerWidth,y:(i%3+1)/4*innerHeight,tx:0,ty:0,until:0,phase:i};});
 let previous=0,frame=0,elapsed=0,nextGuest=5000+Math.random()*5000,guestUntil=0,modeUntil=6500,mode='wander',sequence=0,disposed=false;
 function cleanup(){if(disposed)return;disposed=true;cancelAnimationFrame(frame);observer.disconnect();document.removeEventListener('visibilitychange',visibility);layer.remove();scenery.remove();if(window.__deadnoobsSceneCleanup===cleanup)delete window.__deadnoobsSceneCleanup;}
 window.__deadnoobsSceneCleanup=cleanup;
 const observer=new MutationObserver(()=>{if(!root.isConnected)cleanup();});observer.observe(app,{childList:true,subtree:true});
 function tick(now){if(disposed)return;if(!root.isConnected){cleanup();return;}const dt=Math.min((now-previous)/1000,.04);previous=now;elapsed+=dt*1000;
 const w=layer.clientWidth,h=layer.clientHeight,scale=w<600?.65:1;
 if(elapsed>=nextGuest){guest.classList.remove('visiting');void guest.offsetWidth;guest.classList.add('visiting');guestUntil=elapsed+2200;nextGuest=elapsed+5000+Math.random()*5000;}
 if(guestUntil&&elapsed>guestUntil){guest.classList.remove('visiting');guestUntil=0;}
 if(elapsed>modeUntil){mode=['gather','chase','sleep','wander'][sequence++%4];layer.dataset.ponyMode=mode;modeUntil=elapsed+(mode==='sleep'?4500:6500);for(const a of actors)a.until=0;}
 const avatar=root.querySelector('.ava')?.getBoundingClientRect();
 for(const a of actors){const maxX=Math.max(0,w-a.width*scale),maxY=Math.max(0,h-115*scale);a.x=Math.max(0,Math.min(a.x,maxX));a.y=Math.max(0,Math.min(a.y,maxY));
 if(mode==='gather'&&avatar&&avatar.bottom>0&&avatar.top<h){a.tx=avatar.left+avatar.width/2+Math.cos(a.phase*Math.PI/3)*100-40;a.ty=avatar.top+avatar.height/2+Math.sin(a.phase*Math.PI/3)*90;}
 else if(mode==='chase'&&a.phase>0){const leader=actors[a.phase-1];a.tx=leader.x-65;a.ty=leader.y+(a.fly?-40:15);}
 else if(elapsed>a.until){a.tx=Math.random()*maxX;a.ty=a.fly?Math.random()*maxY:Math.min(maxY,[h*.22,h*.55,h*.87][Math.floor(Math.random()*3)]);a.until=elapsed+5000+Math.random()*6500;}
 a.tx=Math.max(0,Math.min(a.tx,maxX));a.ty=Math.max(0,Math.min(a.ty,maxY));
 const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy),sleeping=mode==='sleep'&&!a.fly,speed=mode==='chase'?105:a.fly?65:42;
 a.wrap.classList.toggle('sleeping',sleeping);if(d>3&&!sleeping){a.x+=dx/d*Math.min(d,speed*dt);a.y+=dy/d*Math.min(d,speed*dt);}
 const direction=dx>=0?1:-1,bob=sleeping?0:a.fly?Math.sin(elapsed/350+a.phase)*7:Math.abs(Math.sin(elapsed/160+a.phase))*2;
 a.wrap.style.transform=`translate3d(${a.x}px,${Math.max(0,a.y+bob)}px,0) scale(${scale})`;
 a.image.style.transform=`scaleX(${direction*a.facing})${sleeping?' rotate(-12deg)':''}`;
 }frame=requestAnimationFrame(tick);}
 function visibility(){cancelAnimationFrame(frame);if(!root.isConnected){cleanup();return;}if(!document.hidden){previous=performance.now();frame=requestAnimationFrame(tick);}}
 document.addEventListener('visibilitychange',visibility);visibility();
}
