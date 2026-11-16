import {ModelRenderer,parseMDX,decodeBLP,getBLPImageData} from './vendor/war3-model.js';
import {OrthographicCamera} from './vendor/three.module.min.js';

// Projected silhouette bounds in model units relative to the idle camera:
// bottom, top, and maximum horizontal radius across eight orbit angles.
const silhouettes={
 human:[-56.8,92.4,76.8], dwarf:[-50.2,54.4,52.3], rogue:[-78.6,59.7,179],
 kul_tiras:[-54.7,38.8,53.7], orc:[-53.9,49.4,51.7], tauren:[-71.9,62.8,108.3],
 vulpera:[-107.9,104.8,84.6], goblin:[-49.2,62.7,79.7], troll:[-53.2,59.7,141.5],
 satyr:[-57.1,54.6,67.9], demon:[-102.3,66,73.6], fel_orc:[-62,58.5,77],
 undead:[-54.2,50.9,60.7], venthyr:[-71.2,101.5,80.5], night_elf:[-57.3,54.1,53.3],
 blood_elf:[-53.4,53.4,62.8], naga:[-115.1,96.3,104.1], murloc:[-72.5,84.2,73.4],
 pandaren:[-50.5,58.9,105.5], arakkoa:[-56.6,54.4,67.3], draconid:[-94.3,80.7,175.9],
 gnoll:[-84.9,36.4,63.3]
};
const base='/assets/chaos/units/';
async function fetchAsset(name){
 const response=await fetch(base+name);
 if(!response.ok) throw Error('Missing unit asset '+name);
 return response;
}
export async function mount(stage,unit,lang){
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true}) || canvas.getContext('webgl',{antialias:true,alpha:true});
 if(!gl)return;
 const [bytes,manifest]=await Promise.all([fetchAsset(unit+'.mdx').then(r=>r.arrayBuffer()),fetchAsset('textures.json').then(r=>r.json())]);
 if(!stage.isConnected)return;
 const model=parseMDX(bytes);
 const renderer=new ModelRenderer(model);
 renderer.initGL(gl); gl.depthFunc(gl.LEQUAL);
 try{
  await Promise.all(Object.entries(manifest[unit]).map(async ([path,file])=>{
   if(file.endsWith('.png')){
    const image=new Image();image.src=base+file;await image.decode();
    renderer.setTextureImage(path,image);return;
   }
   const blp=decodeBLP(await (await fetchAsset(file)).arrayBuffer());
   const levels=blp.mipmaps.slice(0,1+Math.floor(Math.log2(Math.min(blp.width,blp.height)))).map((_,i)=>{const mip=getBLPImageData(blp,i);return new ImageData(new Uint8ClampedArray(mip.data),mip.width,mip.height)});
   renderer.setTextureImageData(path,levels);
  }));
 }catch(error){renderer.destroy();throw error}
 if(!stage.isConnected){renderer.destroy();return}
 const index=Math.max(0,model.Sequences.findIndex(s=>/^stand/i.test(s.Name)));
 renderer.setSequence(index);
 renderer.setTeamColor([.75,.14,.08]);
 renderer.setLightColor([1,1,.94]);
 const seq=model.Sequences[index];
 const height=Math.max(40,seq.MaximumExtent[2]-seq.MinimumExtent[2]);
 const center=seq.MinimumExtent[2]+height*.5;
 const camera=new OrthographicCamera();
 camera.up.set(0,0,1);
 let angle=-.3,drag=null,last=performance.now();
 canvas.tabIndex=0;
 canvas.setAttribute('aria-label',lang==='ru'?'Модель расы. Тяните в сторону или используйте стрелки для вращения':'Race model. Drag or use the arrow keys to rotate');
 canvas.onpointerdown=e=>{if(e.button!==0||drag)return;drag={x:e.clientX,start:angle,id:e.pointerId};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag?.id===e.pointerId)angle=drag.start-(e.clientX-drag.x)*Math.PI*2/Math.max(160,canvas.clientWidth)};
 canvas.onlostpointercapture=()=>{drag=null};
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){angle+=(e.key==='ArrowLeft'?-1:1)*Math.PI/12;e.preventDefault()}};
 canvas.ondblclick=()=>{angle=-.3};
 stage.append(canvas);
 const hint=document.createElement('small');
 hint.className='unit-turn-hint';hint.textContent=lang==='ru'?'↔ Зажми и вращай · 360°':'↔ Drag to rotate · 360°';
 stage.append(hint);
 // The real bounding box of what is drawn: the silhouette read back from the canvas at eight
 // angles (a few moments of the idle animation), so the model is scaled to fill the stage.
 let fit=null,measured=false;
 function place(a,half,bottom,w,h){
  camera.left=-half*w/h;camera.right=-camera.left;camera.bottom=bottom;camera.top=bottom+2*half;camera.far=height*10;camera.updateProjectionMatrix();
  camera.position.set(Math.cos(a)*height*3,Math.sin(a)*height*3,center+height*.36);
  camera.lookAt(0,0,center);camera.updateMatrixWorld();
  renderer.setCamera(camera.position.toArray(),camera.quaternion.toArray());
  renderer.setLightPosition([height*2,-height,height*3]);
 }
 function measure(w,h){
  measured=true;
  try{
   const cw=canvas.width,ch=canvas.height,H=300,buf=new Uint8Array(cw*ch*4);
   let lo=Infinity,hi=-Infinity,rad=0;
   for(let k=0;k<24;k++){
    place(k%8*Math.PI/4,H,-H,w,h);
    gl.viewport(0,0,cw,ch);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    renderer.update(120);renderer.render(camera.matrixWorldInverse.elements,camera.projectionMatrix.elements,{});
    gl.readPixels(0,0,cw,ch,gl.RGBA,gl.UNSIGNED_BYTE,buf);
    let r0=ch,r1=-1,c0=cw,c1=-1;
    for(let r=0;r<ch;r++)for(let q=0;q<cw;q++)if(buf[(r*cw+q)*4+3]>16){if(r<r0)r0=r;if(r>r1)r1=r;if(q<c0)c0=q;if(q>c1)c1=q}
    if(r1<0)continue;
    const unit=2*H/ch;
    lo=Math.min(lo,-H+r0*unit);hi=Math.max(hi,-H+(r1+1)*unit);
    rad=Math.max(rad,Math.abs(-H*w/h+c0*unit),Math.abs(-H*w/h+(c1+1)*unit));
   }
   if(hi>lo&&rad>0)fit=[lo,hi,rad];
  }catch(e){fit=null}
 }
 function frame(time){
  if(!stage.isConnected){renderer.destroy();gl.getExtension('WEBGL_lose_context')?.loseContext();return}
  const w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(devicePixelRatio,2);
  if(w&&h){
   if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
   measured||measure(w,h);
   let half,bottom;
   if(fit){
    // Filled by the bounding box: the model's feet at the bottom edge, its top or its widest turn at the edges.
    half=Math.max((fit[1]-fit[0])/2/.98,fit[2]*h/(w*.98));bottom=fit[0]-half*.01;
   }else{
    const [low,high,radius]=silhouettes[unit];
    half=Math.max((high-low)/1.76,radius*h/(w*.96));bottom=low-half*.13;
   }
   place(angle,half,bottom,w,h);
   gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   renderer.update(Math.min(80,time-last));renderer.render(camera.matrixWorldInverse.elements,camera.projectionMatrix.elements,{});
   stage.classList.add('unit-ready');
  }
  last=time;requestAnimationFrame(frame);
 }
 frame(last);
}
