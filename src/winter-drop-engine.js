export const DROP_VERSION=1, DROP_MAX_FRAMES=10800;
export function dropRandom(seed){let value=seed>>>0;return()=>{value=(Math.imul(value,1664525)+1013904223)>>>0;return value/4294967296;};}
export function dropRank(caught){return [[150,'Grand Master'],[125,'Master'],[100,'Adept'],[75,'Diamond'],[50,'Platinum'],[25,'Gold'],[10,'Silver'],[0,'Bronze']].find(([n])=>caught>=n)?.[1]||'Bronze';}
export class WinterDrop {
  constructor(width=960,height=420,random=Math.random){this.width=width;this.height=height;this.random=random;this.reset();}
  reset(){this.x=this.width/2;this.target=this.x;this.bagWidth=Math.min(120,this.width*.19);this.lives=3;this.elapsed=0;this.spawnIn=.5;this.items=[];this.mode='ready';this.caught=0;}
  start(){this.reset();this.mode='playing';}
  resize(width,height){const ratio=width/this.width;this.x*=ratio;this.target*=ratio;for(const item of this.items)item.x*=ratio;this.width=width;this.height=height;this.bagWidth=Math.min(120,width*.19);}
  move(x){this.target=Math.max(this.bagWidth/2,Math.min(this.width-this.bagWidth/2,x));}
  step(dt,direction=0){
   if(this.mode!=='playing')return;
   dt=Math.max(0,Math.min(dt,.05));this.elapsed+=dt;
   if(direction)this.move(this.target+direction*Math.max(360,this.width*.8)*dt);
   this.x=this.target;
   this.spawnIn-=dt;
   if(this.spawnIn<=0){const r=this.random();this.items.push({x:22+this.random()*(this.width-44),y:-24,type:r<.22?'bomb':r>.88?'gold':'gift',turn:this.random()*6.28,speed:90+Math.min(210,this.elapsed*2.2)});this.spawnIn=Math.max(.32,.84-this.elapsed*.004);}
   const catchY=this.height-55;
   for(const item of this.items){
    const before=item.y;item.y+=item.speed*dt;item.turn+=dt*.8;
    if(before<catchY&&item.y>=catchY&&Math.abs(item.x-this.x)<this.bagWidth/2+12){item.done=true;if(item.type==='bomb')this.lives--;else{this.caught++;}}
    else if(item.y>this.height+22){item.done=true;if(item.type!=='bomb')this.lives--;}
    if(this.lives<=0){this.lives=0;this.mode='over';break;}
   }
   this.items=this.items.filter(item=>!item.done);
  }
 }
