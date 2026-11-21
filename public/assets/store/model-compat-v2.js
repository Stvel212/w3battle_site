// Some community HD models include attachments using classic matrix groups.
// Supply equivalent GPU skin weights and UV tangents in memory; keep source MDX intact.
export function prepareModel(model){
 model.Geosets.forEach((g,i)=>{
  if(!/portrait.*background/i.test(g.Name||''))return;
  const animation=model.GeosetAnims.find(a=>a.GeosetId===i);
  if(animation)animation.Alpha=0;
  else model.GeosetAnims.push({GeosetId:i,Alpha:0,Flags:0,Color:new Float32Array([1,1,1])});
 });
 for(const g of model.Geosets){
  // -1 is used by custom attachments to mean every LOD; this viewer draws LOD 0.
  if(g.LevelOfDetail===-1)g.LevelOfDetail=0;
  const material=model.Materials[g.MaterialID];
  if(!material?.Shader?.startsWith('Shader_HD')&&!material?.Layers.some(l=>l.ShaderTypeId===1))continue;
  const count=g.Vertices.length/3;
  if(!g.SkinWeights){
   g.SkinWeights=new Uint8Array(count*8);
   for(let v=0;v<count;v++){
    const bones=g.Groups[g.VertexGroup[v]];
    if(!bones?.length||bones.length>4||bones.some(b=>b<0||b>255))throw Error('Unsupported attachment weights');
    let remaining=255;
    bones.forEach((bone,i)=>{g.SkinWeights[v*8+i]=bone;const weight=Math.floor(remaining/(bones.length-i));g.SkinWeights[v*8+4+i]=weight;remaining-=weight;});
   }
  }
  if(g.Tangents)continue;
  const tangent=new Float32Array(count*3),bitangent=new Float32Array(count*3),uv=g.TVertices[0],p=g.Vertices;
  for(let f=0;f<g.Faces.length;f+=3){
   const [a,b,c]=g.Faces.subarray(f,f+3),du1=uv[b*2]-uv[a*2],dv1=uv[b*2+1]-uv[a*2+1],du2=uv[c*2]-uv[a*2],dv2=uv[c*2+1]-uv[a*2+1],det=du1*dv2-du2*dv1;
   if(Math.abs(det)<1e-8)continue;
   for(let k=0;k<3;k++){const e1=p[b*3+k]-p[a*3+k],e2=p[c*3+k]-p[a*3+k],t=(e1*dv2-e2*dv1)/det,bt=(e2*du1-e1*du2)/det;for(const v of [a,b,c]){tangent[v*3+k]+=t;bitangent[v*3+k]+=bt;}}
  }
  g.Tangents=new Float32Array(count*4);
  for(let v=0;v<count;v++){
   const n=Array.from(g.Normals.subarray(v*3,v*3+3)),t=Array.from(tangent.subarray(v*3,v*3+3));
   const dot=n.reduce((s,x,k)=>s+x*t[k],0);for(let k=0;k<3;k++)t[k]-=n[k]*dot;
   let length=Math.hypot(...t);
   if(length<1e-8){const axis=Math.abs(n[2])<.9?[0,0,1]:[0,1,0];t[0]=n[1]*axis[2]-n[2]*axis[1];t[1]=n[2]*axis[0]-n[0]*axis[2];t[2]=n[0]*axis[1]-n[1]*axis[0];length=Math.hypot(...t)||1;}
   for(let k=0;k<3;k++)t[k]/=length;
   const cross=[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];
   const sign=cross.reduce((s,x,k)=>s+x*bitangent[v*3+k],0)<0?-1:1;
   g.Tangents.set([...t,sign],v*4);
  }
 }
 return model;
}
