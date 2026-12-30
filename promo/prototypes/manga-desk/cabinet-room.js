import {BoxGeometry, Group, Mesh, MeshLambertMaterial,
  MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, TextureLoader, Vector3} from 'three';
import floorColor from './assets/room/wood-floor-diff.webp';
import floorNormals from './assets/room/wood-floor-nor_gl.webp';
import floorRoughness from './assets/room/wood-floor-rough.webp';
import {caseDepth, caseHeight, lampPosition, windowDirection} from './room-light.js';
import {roomShadows} from './room-shadows.js';
import {floorLamp} from './floor-lamp.js';

export const cabinetSite = {x:9650, y:1510, floor:-670, height:caseHeight};
// Fit both dimensions of the cabinet at the end of the approach. Keep the
// sightline level and reserve a little floor around the feet on short screens.
export const shelfFov = 53;
export function cabinetShot(width, aspect) {
  const height = Math.max(caseHeight * 1.105, width * 1.055 / aspect);
  return {height, distance: height / (2 * Math.tan(shelfFov * Math.PI / 360))};
}
export const frontHeight = cabinetSite.floor + caseHeight/2;

function plankFloor(renderer,redraw) {
  const loads=[];
  const loader=new TextureLoader();
  function timber(url, color=false) {
    let finish;
    loads.push(new Promise(resolve=>{finish=resolve;}));
    const map=loader.load(url,texture=>{
      renderer.initTexture(texture);
      finish();redraw();
    },undefined,()=>finish());
    if (color) map.colorSpace=SRGBColorSpace;
    map.wrapS=map.wrapT=RepeatWrapping;
    map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    return map;
  }
  const material=new MeshStandardMaterial({map:timber(floorColor,true),normalMap:timber(floorNormals),
    roughnessMap:timber(floorRoughness),roughness:.81,metalness:0});
  material.normalScale.set(.85,.85);
  const geometry=new PlaneGeometry(30000,21000);
  const pos=geometry.attributes.position, uv=geometry.attributes.uv;
  const angle=.28, c=Math.cos(angle), s=Math.sin(angle);
  for(let i=0;i<pos.count;i++) {
    const x=pos.getX(i),y=pos.getY(i);
    uv.setXY(i,(x*c-y*s)/1230,(x*s+y*c)/1230);
  }
  const floor=new Mesh(geometry,material);
  floor.name='oak floor'; floor.position.y=-9100; floor.receiveShadow=true;
  return {floor,loaded:Promise.all(loads)};
}

export function buildCabinetRoom(scene, renderer, redraw) {
  const room=new Group();
  room.rotation.z=-Math.PI/2;
  room.position.set(cabinetSite.x,cabinetSite.y,cabinetSite.floor);
  scene.add(room);
  const shadows=roomShadows(cabinetSite,redraw);
  const plaster=shadows.receive(new MeshLambertMaterial({color:0xe9dfcb}));
  const trim=shadows.receive(new MeshStandardMaterial({color:0xc2b39c,roughness:.72}));
  function box(name,dims,pos,material) {
    const mesh=new Mesh(new BoxGeometry(...dims),material);
    mesh.name=name; mesh.position.set(...pos); mesh.receiveShadow=true; room.add(mesh); return mesh;
  }
  const wall=box('back wall',[30000,30,7600],[0,0,3790],plaster);
  const skirting=box('skirting',[30000,17,65],[0,0,32.5],trim);
  const bead=box('skirting cap',[30000,23,7],[0,0,68],trim);
  box('side wall',[40,18000,7600],[-3300,-8140,3790],new MeshLambertMaterial({color:0xe9dfcb}));
  const {floor,loaded}=plankFloor(renderer,redraw);
  shadows.receive(floor.material,true);room.add(floor);
  const lamp=floorLamp(); room.add(lamp.group);
  const facade=new MeshLambertMaterial();
  const distantFront=new Mesh(new PlaneGeometry(1,caseHeight),facade);
  distantFront.rotation.x=Math.PI/2; distantFront.position.z=caseHeight/2; room.add(distantFront);
  let layout=[], poster, width=1, lastNight, dirty=true;
  const rig={lamp:new Vector3(),target:new Vector3(cabinetSite.x+80,cabinetSite.y,frontHeight-65),
    sun:new Vector3(windowDirection.y,-windowDirection.x,windowDirection.z).multiplyScalar(1500)};
  function cropPoster() {
    if(!facade.map) return;
    const im=facade.map.image, ratio=(width/caseHeight)/(im.width/im.height);
    facade.map.repeat.set(Math.min(1,ratio),Math.min(1,1/ratio));
    facade.map.offset.set((1-facade.map.repeat.x)/2,(1-facade.map.repeat.y)/2);
  }
  const programs=new Map();
  renderer.domElement.addEventListener('webglcontextrestored',()=>programs.clear());
  return {
    rig,
    warm(camera,night) {
      if (!programs.has(night)) programs.set(night,renderer.compileAsync(room,camera,scene));
      return Promise.all([loaded,programs.get(night)]);
    },
    setLayout(boxes) {
      layout=boxes;
      if (lastNight!==undefined) {shadows.bake(layout,width,lastNight);dirty=false;}
      else dirty=true;
      redraw();
    },
    resize(nextWidth) {
      width=nextWidth; distantFront.scale.x=width; cropPoster();
      const depth=caseDepth(width), wallFace=depth+46;
      wall.position.y=wallFace+15; skirting.position.y=wallFace-8.5; bead.position.y=wallFace-11.5;
      lamp.resize(width);
      const p=lampPosition(width);
      rig.lamp.set(cabinetSite.x+p.y,cabinetSite.y-p.x,cabinetSite.floor+p.z);
      dirty=true;
    },
    update(night,showPoster) {
      distantFront.visible=showPoster && Boolean(facade.map);
      if(lastNight!==night) {lamp.light(night); lastNight=night; dirty=true;}
      if(dirty && layout.length) {shadows.bake(layout,width,night);dirty=false;}
      if(showPoster && !poster) {
        poster=new TextureLoader().load('./shelf-sample/cabinet.webp',tex=>{
          tex.colorSpace=SRGBColorSpace; facade.map=tex; cropPoster(); facade.needsUpdate=true; redraw();
        });
      }
    },
    set visible(value) {room.visible=value;},
  };
}
