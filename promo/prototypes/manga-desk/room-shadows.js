import {CanvasTexture, LinearFilter} from 'three';
import {caseDepth} from './room-light.js';
import {bakeShadowMap,left,span,floorRun,wallRise,texWidth,texHeight} from './room-shadow-map.js';

export function roomShadows(site,redraw) {
  function surface() {
    const el=document.createElement('canvas');el.width=texWidth;el.height=texHeight;return el;
  }
  const canvas=surface(),ctx=canvas.getContext('2d');
  ctx.fillStyle='white';ctx.fillRect(0,0,texWidth,texHeight);
  const texture=new CanvasTexture(canvas);texture.generateMipmaps=false;texture.minFilter=LinearFilter;
  const wallY={value:0};
  function receive(material,floor=false) {
    material.customProgramCacheKey=()=>floor?'shelf-floor-shadow':'shelf-wall-shadow';
    material.onBeforeCompile=shader=>{
      shader.uniforms.caseVisibility={value:texture}; shader.uniforms.caseWall=wallY;
      shader.vertexShader='varying vec3 casePoint;\n'+shader.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\ncasePoint=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader='varying vec3 casePoint; uniform sampler2D caseVisibility; uniform float caseWall;\n'+shader.fragmentShader.replace('#include <lights_fragment_end>',
        `#include <lights_fragment_end>
        float across=(${site.y.toFixed(1)}-casePoint.y-(${left.toFixed(1)}))/${span.toFixed(1)};
        float along=${floor?`casePoint.x-${site.x.toFixed(1)}-caseWall`:`casePoint.z-(${site.floor.toFixed(1)})`};
        vec2 shadowUV=vec2(across, (along+${floorRun.toFixed(1)})/${(floorRun+wallRise).toFixed(1)});
        vec2 visibility=vec2(1.);
        if (all(greaterThanEqual(shadowUV,vec2(0.))) && all(lessThanEqual(shadowUV,vec2(1.)))) {
          visibility=texture2D(caseVisibility,shadowUV).rg;
        }
        reflectedLight.directDiffuse*=visibility.r; reflectedLight.directSpecular*=visibility.r;
        reflectedLight.indirectDiffuse*=visibility.g;`);
    };
    return material;
  }

  let worker, pending, revision=0, busy=false;
  let useWorker=typeof Worker!=='undefined' && typeof OffscreenCanvas!=='undefined';
  function apply(pixels,id) {
    if (id===revision) {
      ctx.putImageData(pixels,0,0);
      texture.needsUpdate=true;
      redraw();
    }
  }
  function fallback() {
    const {layout,width,night,revision:id}=pending;
    const job=bakeShadowMap(layout,width,night,surface);
    function sample() {
      if (id!==revision) return;
      const step=job.next();
      if (step.done) apply(step.value,id);
      else setTimeout(sample,0);
    }
    setTimeout(sample,0);
  }
  function bake(layout,width,night) {
    wallY.value=caseDepth(width)+46;
    pending={layout,width,night,revision:++revision};
    if (useWorker && !worker) {
      try {
        worker=new Worker(new URL('./room-shadow-worker.js',import.meta.url),{type:'module'});
        worker.onmessage=({data})=>{
          apply(data.pixels,data.revision);
          if (revision!==data.revision) worker.postMessage(pending);
          else busy=false;
        };
        worker.onerror=()=>{worker.terminate();worker=null;busy=false;useWorker=false;fallback();};
      } catch {useWorker=false;}
    }
    if (!worker) fallback();
    else if (!busy) {busy=true;worker.postMessage(pending);}
  }
  return {receive,bake};
}
