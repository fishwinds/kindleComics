import {Matrix4,Vector4} from 'three';
import crossGrain from '../../../frontend/src/bookshelf/assets/cabinet-grain-horizontal.webp';
import uprightGrain from '../../../frontend/src/bookshelf/assets/cabinet-grain-vertical.webp';
import backGrain from '../../../frontend/src/bookshelf/assets/cabinet-grain-back.webp';
import {buildCabinetRoom, cabinetSite, cabinetShot, frontHeight} from './cabinet-room.js';
import {deskRightEdge} from './desk-geometry.js';

function canPreload() {
  const connection=navigator.connection;
  return !document.hidden && !connection?.saveData && !['slow-2g','2g','3g'].includes(connection?.effectiveType);
}
function whenIdle(task,options) {
  if (window.requestIdleCallback) window.requestIdleCallback(task,options);
  else setTimeout(task,100);
}
export function preloadShelfFinishes() {
  whenIdle(()=>{
    if (!canPreload()) return;
    for (const href of [crossGrain,uprightGrain,backGrain]) {
      const link=document.createElement('link');
      link.rel='prefetch';link.as='image';link.fetchPriority='low';link.href=href;
      document.head.append(link);
    }
  });
}

export function createCabinetPortal(scene, camera, webgl, navigate, redraw) {
  const host = document.createElement('div');
  host.className = 'cabinet-visit';
  host.hidden = true;
  document.body.append(host);
  const controls = document.querySelector('.cabinet-controls');
  const guide = controls.querySelector('.cabinet-guide');
  controls.querySelector('.cabinet-return').addEventListener('click', () => navigate('#shelves'));
  const face = new Matrix4();
  const projection = new Matrix4();
  let preloadTicket=0, preloaded=false;
  const corners=Array.from({length:4},()=>new Vector4());
  let frame, room, warming, active=false, painted=false, settled=false;
  let width=1800, logicalWidth=1440, logicalHeight=832;

  function resize(w,h) {
    // The wide cabinet follows the App reference. A portrait viewport gets a narrower case
    // whose contents are repacked by RealBookshelf at the same book proportions.
    const aspect = w/h;
    width = cabinetSite.height * Math.min(1.97, aspect*(aspect < 1 ? 1.035 : 1.13));
    const shot = cabinetShot(width, aspect);
    logicalHeight = Math.max(520,Math.round(h * cabinetSite.height/shot.height * shot.distance/(shot.distance-3)));
    logicalWidth = Math.round(logicalHeight * width / cabinetSite.height);
    host.style.setProperty('--panel-width', logicalWidth+'px');
    host.style.setProperty('--panel-height', logicalHeight+'px');
    face.set(0,0,-1,cabinetSite.x-3, -width/logicalWidth,0,0,cabinetSite.y+width/2,
      0,-cabinetSite.height/logicalHeight,0,frontHeight+cabinetSite.height/2, 0,0,0,1);
    room?.resize(width);
  }
  function nearby(near) {
    if (near && !room && webgl) {
      room = buildCabinetRoom(scene,webgl.renderer,redraw);
      room.resize(width);
    }
    if (room) {
      room.visible=near;
      if (near) room.update(document.documentElement.dataset.light==='night', !frame);
    }
  }
  function project(clip,view,turn,eye) {
    if (!frame) return;
    projection.multiplyMatrices(clip,view).multiply(face);
    const m=projection.elements, w=m[15];
    // Reject the whole plane before asking the browser to composite a live
    // iframe offscreen or across the camera's near plane during the turn.
    for (let i=0;i<4;i++) corners[i].set(i&1 ? logicalWidth : 0,i&2 ? logicalHeight : 0,0,1).applyMatrix4(projection);
    host.hidden = turn < .08 || corners.some(p=>p.w<10) ||
      corners.every(p=>p.x<0) || corners.every(p=>p.x>innerWidth*p.w) ||
      corners.every(p=>p.y<0) || corners.every(p=>p.y>innerHeight*p.w);
    if (host.hidden) return;
    // The live DOM sits over WebGL. Clip the portion a sightline through the
    // tabletop would conceal until the camera actually clears the desk edge.
    let occluded = 0;
    if (eye.x < deskRightEdge) {
      const horizon = eye.z * (deskRightEdge - (cabinetSite.x-3)) / (deskRightEdge-eye.x);
      occluded = Math.min(1, Math.max(0, (horizon-cabinetSite.floor)/cabinetSite.height));
    }
    if (occluded >= 1) {host.hidden=true;return;}
    host.classList.remove('warming-shelf');
    host.style.clipPath = occluded ? `inset(0 0 ${occluded*100}% 0)` : '';
    if (turn === 1) {
      host.style.setProperty('--projection',`translate(${m[12]/w}px,${m[13]/w}px) scale(${m[0]/w})`);
      return;
    }
    host.style.setProperty('--projection',`matrix3d(${[m[0]/w,m[1]/w,0,m[3]/w,m[4]/w,m[5]/w,0,m[7]/w,0,0,1,0,m[12]/w,m[13]/w,0,1]})`);
  }
  function sync() {
    const read = active && location.hash === '#shelves/demo/read';
    controls.hidden = !active || !settled || read;
    host.classList.toggle('is-reading', read);
    if (read) host.hidden=false;
    frame?.contentWindow?.postMessage({type:'manga-desk-view',read,roomWall:Boolean(webgl && !webgl.renderer.domElement.hidden),light:document.documentElement.dataset.light},location.origin);
  }
  function prepare(speculative=false) {
    preloaded=speculative;
    if (!speculative) active=true;
    if (!frame) host.inert=true;
    if (!frame) {
      guide.hidden=true;
      frame=document.createElement('iframe');
      frame.title='拟物书架与漫画试读'; frame.allowFullscreen=true;
      frame.src='./shelf-demo/index.html'+(location.hash.endsWith('/read')?'#read':'');
      // Let the compositor raster the real, full-size iframe during preparation.
      // display:none and visibility:hidden postpone that work to the first turn frame.
      if (!location.hash.endsWith('/read')) host.classList.add('warming-shelf');
      host.append(frame);
    }
    if (!location.hash.endsWith('/read')) {
      nearby(true);
      if (room) {
        const ready=room.warm(camera,document.documentElement.dataset.light==='night');
        warming=ready;
        ready.catch(()=>{}).finally(()=>{if (warming===ready) warming=null;});
      }
    }
    sync();
    redraw();
  }
  function anticipate(selected) {
    const ticket=++preloadTicket;
    if (!selected) {if (preloaded) dispose();return;}
    whenIdle(()=>{
      if (ticket===preloadTicket && !frame && canPreload() && location.hash==='#shelves') prepare(true);
    },{timeout:500});
  }
  function show() {
    settled=true;
    host.inert=false;
    frame?.focus({preventScroll:true});
    sync();
  }
  function leave() {settled=false; active=false; host.inert=true; sync();}
  function dispose() {
    if (active) return;
    preloaded=false;preloadTicket++;
    host.classList.remove('warming-shelf');
    frame?.remove(); frame=null; painted=false; host.hidden=true; host.inert=true;
  }
  window.addEventListener('desklightchange',sync);
  window.addEventListener('message', event=>{
    if (!frame || event.origin!==location.origin || event.source!==frame.contentWindow || event.data?.type!=='manga-desk-shelf') return;
    if (event.data.action==='geometry') {room?.setLayout(event.data.boxes); return;}
    if (event.data.action==='guide') {guide.hidden=!event.data.visible; return;}
    if (event.data.action==='painted') {
      const source=frame;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{if (frame===source) painted=true;}));
      return;
    }
    if (event.data.action==='ready') {sync();return;}
    if (!active) return;
    switch(event.data.action) {
      case 'read': navigate('#shelves/demo/read'); break;
      case 'shelf': navigate('#shelves/demo'); break;
      case 'exit': navigate('#shelves'); break;
    }
  });
  return {resize,nearby,project,prepare,anticipate,show,leave,dispose,sync,get width(){return width;},get rig(){return room?.rig;},get painted(){return painted && !warming;}};
}
