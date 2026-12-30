// Bake the fraction of the extended light visible from the plaster and oak.
// Each sample fills one union of projected solid silhouettes. Overlapping books
// cast one shadow, and the penumbra grows with distance from the receiving plane.
import {caseDepth,caseHeight,lampPosition,windowDirection} from './room-light.js';

export const left=-3000, span=6000, floorRun=1350, wallRise=1550;
export const texWidth=1024, texHeight=512;
function hull(points) {
  points.sort((a,b)=>a[0]-b[0] || a[1]-b[1]);
  const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
  const chain=[];
  for(const p of points) {while(chain.length>=2 && cross(chain.at(-2),chain.at(-1),p)<=0) chain.pop(); chain.push(p);}
  const lower=chain.length;
  for(let i=points.length-2;i>=0;i--) {
    const p=points[i]; while(chain.length>lower && cross(chain.at(-2),chain.at(-1),p)<=0) chain.pop(); chain.push(p);
  }
  chain.pop();return chain;
}

// Yield between area-light samples for browsers that must use the main thread.
export function* bakeShadowMap(layout,width,night,makeCanvas) {
  const canvas=makeCanvas(),sample=makeCanvas();
  const sum=canvas.getContext('2d',{willReadFrequently:true});
  const ctx=sample.getContext('2d',{willReadFrequently:true});
  const depth=caseDepth(width), wall=depth+46;
  const solids=layout.map(([cx,cz,w,h,f,b])=>{
    const vertices=[];
    for(const x of [(cx-w/2)*width,(cx+w/2)*width]) for(const y of [f*depth,b*depth]) for(const z of [(cz-h/2)*caseHeight,(cz+h/2)*caseHeight]) vertices.push([x,y,z]);
    return vertices;
  });
  const lamp=lampPosition(width),count=24;
  const seam=wallRise/(floorRun+wallRise)*texHeight;
  sum.globalAlpha=1;sum.fillStyle='#fff';sum.fillRect(0,0,texWidth,texHeight);
  for(let i=0;i<count;i++) {
    const a=i*2.399963, r=Math.sqrt((i+.5)/count), u=r*Math.cos(a),v=r*Math.sin(a);
    const source=night ? [lamp.x+104*u,lamp.y,lamp.z+80*v] : [windowDirection.x+.38*u,windowDirection.y,windowDirection.z+.32*v];
    ctx.fillStyle='#fff';ctx.fillRect(0,0,texWidth,texHeight);ctx.fillStyle='#000';
    for(const floor of [false,true]) {
      ctx.save();ctx.beginPath();ctx.rect(0,floor?seam:0,texWidth,floor?texHeight-seam:seam);ctx.clip();ctx.beginPath();
      for(const solid of solids) {
        const points=solid.map(([x,y,z])=>{
          const dx=night?x-source[0]:-source[0],dy=night?y-source[1]:-source[1],dz=night?z-source[2]:-source[2];
          const toWall=(wall-y)/dy;
          // A ray above the shade can rise. Stop at the wall/floor joint
          // instead of projecting it through the room to infinity.
          const t=floor && dz<0 ? Math.min(z/-dz,toWall) : toWall;
          return [(x+t*dx-left)/span*texWidth,seam-(floor?y+t*dy-wall:z+t*dz)/(floorRun+wallRise)*texHeight];
        });
        const outline=hull(points);ctx.moveTo(...outline[0]);for(let k=1;k<outline.length;k++) ctx.lineTo(...outline[k]);ctx.closePath();
      }
      ctx.fill();ctx.restore();
    }
    sum.globalAlpha=1/(i+1);sum.drawImage(sample,0,0);
    yield;
  }
  // Only timber within the bottom clearance contributes local floor occlusion.
  // A stile touches the oak; the raised half of the staggered base has a soft return.
  ctx.fillStyle='white';ctx.fillRect(0,0,texWidth,texHeight);
  for(const [cx,cz,w,h,front,back] of layout) {
    const gap=Math.max(0,(cz-h/2)*caseHeight);
    if(gap>48) continue;
    const x=((cx-w/2)*width-left)/span*texWidth;
    const y=seam+(wall-back*depth)/(floorRun+wallRise)*texHeight;
    ctx.filter=`blur(${1+gap*.078}px)`;ctx.fillStyle=`rgba(0,0,0,${.52*Math.exp(-gap/70)})`;
    ctx.fillRect(x,y,w*width/span*texWidth,(back-front)*depth/(floorRun+wallRise)*texHeight);
  }
  ctx.filter='none';
  const occlusion=ctx.getImageData(0,0,texWidth,texHeight);
  sum.globalAlpha=1;
  // Soften the last texel of the sampled finite source without grey steps.
  ctx.fillStyle='white';ctx.fillRect(0,0,texWidth,texHeight);ctx.filter='blur(1.2px)';ctx.drawImage(canvas,0,0);ctx.filter='none';
  const map=ctx.getImageData(0,0,texWidth,texHeight);
  for(let i=0;i<map.data.length;i+=4) {map.data[i+1]=occlusion.data[i];map.data[i+3]=255;}
  return map;
}
