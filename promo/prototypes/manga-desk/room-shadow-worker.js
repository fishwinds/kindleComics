import {bakeShadowMap,texWidth,texHeight} from './room-shadow-map.js';

self.onmessage = ({data:{layout,width,night,revision}}) => {
  const job=bakeShadowMap(layout,width,night,()=>new OffscreenCanvas(texWidth,texHeight));
  let step=job.next();
  while (!step.done) step=job.next();
  const pixels=step.value;
  self.postMessage({revision,pixels},[pixels.data.buffer]);
};
