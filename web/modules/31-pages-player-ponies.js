// Decorative companions belong to this profile and disappear with its DOM.
function mountProfilePonies(tag) {
 if(String(tag).toLowerCase()!=='deadnoobs#21401')return;
 const root=app.querySelector('.profile');if(!root)return;document.querySelectorAll('.profile-ponies').forEach(el=>el.remove());
 const layer=document.createElement('div');layer.className='profile-ponies';layer.setAttribute('aria-hidden','true');document.body.append(layer);
 const specs=[['applejack',false,-1,88],['fluttershy',true,-1,108],['pinkie',false,1,138],['rainbow',true,-1,100],['rarity',false,-1,100],['twilight',false,1,98]];
 const actors=specs.map(([name,fly,facing,width],i)=>{const image=document.createElement('img');image.src='/assets/profile/ponies/'+name+'.gif';image.alt='';image.draggable=false;image.className='profile-pony';image.style.width=width+'px';layer.append(image);return {image,fly,facing,width,x:(i+.5)/6*innerWidth,y:(i%3+1)/4*innerHeight,tx:0,ty:0,until:0,phase:i};});
 let previous=0,frame=0;
 function tick(now){if(!root.isConnected||!layer.isConnected){layer.remove();document.removeEventListener('visibilitychange',visibility);return;}const dt=Math.min((now-previous)/1000,.04);previous=now;const w=layer.clientWidth,h=layer.clientHeight,scale=w<600?.65:1;
 for(const a of actors){const maxX=Math.max(0,w-a.width*scale),maxY=Math.max(0,h-110*scale);a.x=Math.min(a.x,maxX);a.y=Math.min(a.y,maxY);
 if(now>a.until){a.tx=Math.random()*maxX;a.ty=a.fly?Math.random()*maxY:Math.min(maxY,[h*.22,h*.55,h*.87][Math.floor(Math.random()*3)]);a.until=now+5000+Math.random()*6500;}
 const dx=a.tx-a.x,dy=a.ty-a.y,d=Math.hypot(dx,dy),speed=a.fly?65:42;if(d>3){a.x+=dx/d*Math.min(d,speed*dt);a.y+=dy/d*Math.min(d,speed*dt);}
 const direction=dx>=0?1:-1,bob=a.fly?Math.sin(now/350+a.phase)*7:Math.abs(Math.sin(now/160+a.phase))*2;
 a.image.style.transform=`translate3d(${a.x}px,${Math.max(0,a.y+bob)}px,0) scale(${scale*direction*a.facing},${scale})`;
 }frame=requestAnimationFrame(tick);}
 function visibility(){cancelAnimationFrame(frame);if(!document.hidden){previous=performance.now();frame=requestAnimationFrame(tick);}else if(!layer.isConnected)document.removeEventListener('visibilitychange',visibility);}
 document.addEventListener('visibilitychange',visibility);visibility();
}
