import {CanvasTexture, CatmullRomCurve3, CylinderGeometry, DoubleSide, Group, LatheGeometry, Mesh, MeshStandardMaterial,
  RepeatWrapping, SphereGeometry, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector2, Vector3} from 'three';
import {lampPosition} from './room-light.js';

function linen() {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 128;
  const ctx = tile.getContext('2d');
  ctx.fillStyle = '#f6efdc'; ctx.fillRect(0,0,128,128);
  for (let i=0; i<128; i+=3) {
    ctx.fillStyle = i%2 ? '#b49f7b59' : '#aa997444'; ctx.fillRect(i,0,1,128);
    ctx.fillStyle = i%2 ? '#b09a792e' : '#fffaf1b3'; ctx.fillRect(0,i,128,1);
  }
  const map = new CanvasTexture(tile);
  map.colorSpace=SRGBColorSpace; map.wrapS=map.wrapT=RepeatWrapping; map.repeat.set(12,2.8);
  return map;
}

export function floorLamp() {
  const group=new Group();
  group.scale.z=lampPosition(0).z/1060;
  const brass=new MeshStandardMaterial({color:0xb09065,metalness:.66,roughness:.28});
  const stem=new MeshStandardMaterial({color:0x64503a,metalness:.54,roughness:.29});
  const rim=new MeshStandardMaterial({color:0xc7a67a,metalness:.55,roughness:.34});
  const fabricMap=linen();
  const fabric=new MeshStandardMaterial({map:fabricMap,bumpMap:fabricMap,bumpScale:.25,roughness:.91,side:DoubleSide});
  const lining=new MeshStandardMaterial({color:0xe9d9b6,roughness:.85,side:DoubleSide});
  const opal=new MeshStandardMaterial({color:0xfaf2dd,roughness:.23});
  function mesh(geometry, material, cast=true) {
    const part=new Mesh(geometry,material); part.castShadow=cast; part.receiveShadow=true; group.add(part); return part;
  }
  function lathe(profile,material) {
    const part=mesh(new LatheGeometry(profile.map(([r,h])=>new Vector2(r,h)),64),material);
    part.rotation.x=Math.PI/2; return part;
  }
  function ring(radius, height, tube, material) {
    const part=mesh(new TorusGeometry(radius,tube,8,80),material); part.position.z=height; return part;
  }
  // The rolled lip, weighted foot and collars catch narrow highlights under the shade.
  lathe([[0,2],[84,2],[92,5],[94,8],[94,13],[91,17],[79,18],[77,21],[56,24],[32,30],[21,38],[17,48],[0,48]],stem);
  ring(91.5,14,1.8,rim);
  lathe([[16,38],[18,42],[18,48],[13,51],[12,63],[8,66],[7,865],[11,872],[11,884],[8,886],[8,967],[0,967]],brass);
  ring(12,58,1.7,rim);
  lathe([[6,955],[17,958],[18,965],[18,991],[16,1004],[0,1004]],stem);
  const lampBulb=mesh(new SphereGeometry(29,24,16),opal,false);
  lampBulb.scale.z=1.33; lampBulb.position.z=1023;

  const lower=959, upper=1157, pleats=54;
  const clothGeometry=new CylinderGeometry(94,142,upper-lower,pleats*4,4,true);
  clothGeometry.rotateX(Math.PI/2);
  const points=clothGeometry.attributes.position;
  for(let i=0;i<points.count;i++) {
    const x=points.getX(i), y=points.getY(i), r=Math.hypot(x,y);
    const ridge=(1+Math.cos(Math.atan2(y,x)*pleats)) * 1.2;
    points.setXY(i,x*(r+ridge)/r,y*(r+ridge)/r);
  }
  clothGeometry.computeVertexNormals();
  const shade=mesh(clothGeometry,fabric); shade.position.z=(lower+upper)/2;
  const inner=mesh(new CylinderGeometry(91.5,139.5,upper-lower-2,80,1,true),lining,false);
  inner.rotation.x=Math.PI/2; inner.position.z=shade.position.z;
  const hems=[ring(143,lower,2.8,rim),ring(95,upper,2.3,rim)];
  function wire(coords, radius, material) {
    const curve=new CatmullRomCurve3(coords.map(p=>new Vector3(...p)));
    return mesh(new TubeGeometry(curve,28,radius,6,false),material);
  }
  wire([[-13,0,958],[-45,0,1007],[-43,0,1109],[0,0,1142],[43,0,1109],[45,0,1007],[13,0,958]],2.5,brass);
  for(let i=0;i<3;i++) {
    const a=i*Math.PI*2/3; wire([[0,0,1140],[49*Math.cos(a),49*Math.sin(a),1147],[94*Math.cos(a),94*Math.sin(a),upper]],1.8,stem);
  }
  lathe([[0,1137],[5,1139],[6,1147],[3,1152],[0,1153]],rim);
  wire([[-49,54,7],[-102,82,3],[-141,110,2.8],[-167,173,2.8],[-164,260,2.8],[-207,407,2.8],[-235,535,2.8]],2.3,
    new MeshStandardMaterial({color:0x3c322a,roughness:.88}));
  return {
    group,
    resize(width) { const p=lampPosition(width); group.position.set(p.x,p.y,0); },
    light(night) {
      // Transmitted light makes the fabric luminous. The emitter must not shadow itself.
      shade.castShadow=!night; hems.forEach(part=>{part.castShadow=!night;});
      fabric.emissive.setHex(night?0xffcb83:0); fabric.emissiveIntensity=.83;
      lining.emissive.setHex(night?0xffdea3:0); lining.emissiveIntensity=1.1;
      opal.emissive.setHex(night?0xffefc7:0); opal.emissiveIntensity=1.5;
      shade.receiveShadow=inner.receiveShadow=!night;
    },
  };
}
