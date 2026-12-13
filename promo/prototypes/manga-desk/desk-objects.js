import {
  BoxGeometry, CanvasTexture, CatmullRomCurve3, CircleGeometry, CylinderGeometry, DoubleSide,
  ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshPhongMaterial, MeshPhysicalMaterial,
  Path, PlaneGeometry, RingGeometry, Shape, SRGBColorSpace, TextureLoader, TubeGeometry, Vector2, Vector3,
} from 'three';
import latteSurface from './assets/latte-surface.webp';
import coast from '../../website/assets/coast.jpg';
import bridge from '../../website/assets/bridge.jpg';
import wave from '../../website/assets/wave.jpg';
import mountain from '../../website/assets/mountain.jpg';

const deskPrints = import.meta.glob('./.local-art/{nausicaa,draft-64,draft-65}.webp', {
  eager: true, query: '?url', import: 'default',
});

// The fountain pen is 274 scene units long, or 140 mm at desk scale.
const unitsPerMm = 274 / 140;

function atDeskScale(piece, modelSpan, millimeters) {
  piece.scale.setScalar(millimeters * unitsPerMm / modelSpan);
  return piece;
}

export function solid(geometry, finish) {
  const material = finish.isMaterial ? finish : new MeshLambertMaterial({ color: finish });
  const mesh = new Mesh(geometry, material);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

function paintedTexture(size, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  paint(canvas.getContext('2d'), size);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function turned(points, finish) {
  const mesh = solid(new LatheGeometry(points.map(([r, z]) => new Vector2(r, z)), 52), finish);
  mesh.rotation.x = Math.PI / 2;
  return mesh;
}

function loadPrint(url) {
  return new Promise((resolve) => {
    const image = new Image();
    image.fetchPriority = 'low';
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = url;
  });
}

function printTexture(name, images, paint, redraw) {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 680;
  const context = canvas.getContext('2d');
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;

  function fallback(pictures = []) {
    context.fillStyle = '#fff5e0';
    context.fillRect(0, 0, 480, 680);
    paint(context, pictures);
    texture.needsUpdate = true;
    redraw();
  }
  fallback();

  async function applyPrint() {
    const url = deskPrints[`.local-art/${name}.webp`];
    const image = url && await loadPrint(url);
    if (!image) {
      fallback(await Promise.all(images.map(loadPrint)));
      return;
    }
    context.fillStyle = '#f9eddb';
    context.fillRect(0, 0, 480, 680);
    const ratio = Math.min(480 / image.width, 680 / image.height);
    const width = image.width * ratio;
    const height = image.height * ratio;
    context.drawImage(image, (480 - width) / 2, (680 - height) / 2, width, height);
    texture.needsUpdate = true;
    redraw();
  }
  void applyPrint();
  return texture;
}

function fillImage(context, image, x, y, width, height) {
  context.save();
  context.beginPath();
  context.rect(x, y, width, height);
  context.clip();
  if (image) {
    const ratio = Math.max(width / image.width, height / image.height);
    const w = image.width * ratio;
    const h = image.height * ratio;
    context.drawImage(image, x + (width - w) / 2, y + (height - h) / 2, w, h);
  } else {
    context.fillStyle = '#d8c5a3';
    context.fillRect(x, y, width, height);
  }
  context.restore();
}

export function mangaBook(redraw) {
  const book = new Group();
  const width = 135 * unitsPerMm;
  const height = 195 * unitsPerMm;
  const depth = 14 * unitsPerMm;
  const pages = solid(new BoxGeometry(width - 2.6, height - 3, depth - 2), 0xf2dfba);
  pages.position.set(-.2, 0, depth / 2);
  const jacket = solid(new BoxGeometry(width, height, 1), 0xeee2c9);
  jacket.position.z = .5;
  const cover = solid(new PlaneGeometry(width, height), new MeshPhongMaterial({
    map: printTexture('nausicaa', [coast], (ctx, [art]) => {
      ctx.strokeStyle = '#97674d';
      ctx.lineWidth = 2;
      ctx.strokeRect(13, 13, 454, 654);
      fillImage(ctx, art, 39, 155, 402, 435);
      ctx.fillStyle = '#8b372d';
      ctx.textAlign = 'center';
      ctx.font = 'bold 56px sans-serif';
      ctx.fillText('海边手记', 240, 112);
      ctx.font = 'bold 27px serif';
      ctx.fillText('VOL. 1', 240, 630);
    }, redraw),
    shininess: 27,
    specular: 0x39302a,
  }));
  cover.position.z = depth;
  const spine = solid(new BoxGeometry(2.5, height, depth), 0xa85841);
  spine.position.set(-width / 2 + 1.25, 0, depth / 2);
  book.add(jacket, pages, spine, cover);
  for (let z = 3; z < depth - 1; z += 1.6) {
    const line = new Mesh(new PlaneGeometry(.19, height - 3), new MeshBasicMaterial({ color: 0xb49674 }));
    line.rotation.y = Math.PI / 2;
    line.position.set(width / 2 - 1.48, 0, z);
    book.add(line);
  }
  return book;
}

export function comicDrafts(redraw) {
  const drafts = new Group();
  const prints = [
    ['draft-64', [bridge, wave, mountain], [[25, 30, 430, 207], [25, 249, 201, 393], [238, 249, 217, 393]]],
    ['draft-65', [mountain, bridge, wave], [[25, 30, 430, 225], [25, 267, 430, 182], [25, 463, 430, 181]]],
  ];
  prints.forEach(([name, images, panels], index) => {
    const texture = printTexture(name, images, (ctx, pictures) => {
      panels.forEach(([x, y, w, h], panel) => {
        ctx.filter = 'grayscale(1)';
        fillImage(ctx, pictures[panel], x, y, w, h);
        ctx.filter = 'none';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#433b34';
        ctx.strokeRect(x, y, w, h);
        ctx.beginPath();
        ctx.ellipse(x + w * .72, y + h * .28, 29, 21, -.24, 0, Math.PI * 2);
        ctx.fillStyle = '#fff5e0';
        ctx.fill();
        ctx.stroke();
      });
    }, redraw);
    const page = solid(new PlaneGeometry(148 * unitsPerMm, 210 * unitsPerMm, 14, 10), new MeshPhongMaterial({
      map: texture, side: DoubleSide, shininess: 12, specular: 0x2b2425,
    }));
    const positions = page.geometry.attributes.position;
    for (let vertex = 0; vertex < positions.count; vertex++) {
      const x = positions.getX(vertex) / (74 * unitsPerMm);
      const y = positions.getY(vertex) / (105 * unitsPerMm);
      positions.setZ(vertex, .32 + 5 * Math.max(0, Math.abs(x * y) - .52) ** 2);
    }
    page.geometry.computeVertexNormals();
    page.position.set(index ? 39 : -46, index ? -16 : 10, index * 1.65);
    page.rotation.z = index ? -.23 : .18;
    drafts.add(page);
  });
  return drafts;
}

let latteTop;
export function coffeeCup(redraw) {
  const cup = new Group();
  const glaze = new MeshPhysicalMaterial({
    color: 0xf1ede5, roughness: .35, clearcoat: .32, clearcoatRoughness: .32,
  });
  const saucer = turned([
    [0, 1], [33, 1], [44, 2], [56, 4], [66, 8], [69, 11], [69, 13], [67, 14], [64, 13],
    [52, 9], [40, 7], [32, 7], [30, 5.5], [0, 5.5],
  ], glaze);
  const body = turned([
    [0, 6], [23, 6], [25, 7], [26, 9], [31, 11], [36, 15], [41, 22], [45, 31],
    [47, 41], [47.5, 45], [46.5, 46.3], [44.3, 46.3], [43.7, 45],
    [43, 39], [40, 28], [35, 21], [29, 16], [22, 14], [0, 14],
  ], glaze);
  const handleCurve = new CatmullRomCurve3([
    [44, 0, 38], [53, 0, 40], [62, 0, 36], [65, 0, 29],
    [60, 0, 22], [49, 0, 19], [37, 0, 20],
  ].map((point) => new Vector3(...point)));
  const handle = solid(new TubeGeometry(handleCurve, 34, 4.1, 14, false), glaze);
  if (!latteTop) {
    latteTop = new TextureLoader().load(latteSurface, redraw);
    latteTop.colorSpace = SRGBColorSpace;
    latteTop.anisotropy = 4;
  }
  const coffee = solid(new CircleGeometry(43.2, 80), new MeshPhysicalMaterial({
    map: latteTop, roughness: .88, specularIntensity: .10,
  }));
  coffee.position.z = 41.3;
  coffee.rotation.z = -.37;
  coffee.castShadow = false;
  cup.add(saucer, body, handle, coffee);
  return atDeskScale(cup, 95, 84);
}

let leafVeins;
function foliageTexture() {
  return paintedTexture(256, (ctx, size) => {
    const midrib = size / 2;
    const tint = ctx.createLinearGradient(0, 0, size, size);
    tint.addColorStop(0, '#bdcc90');
    tint.addColorStop(.48, '#668951');
    tint.addColorStop(1, '#354f2c');
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, size, size);
    let seed = 149;
    for (let index = 0; index < 2300; index++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const x = seed & 255;
      const y = (seed >>> 8) & 255;
      ctx.fillStyle = (seed & 65536) ? '#c9d69a25' : '#35492d22';
      ctx.fillRect(x, y, 1 + ((seed >>> 19) & 1), 1);
    }
    for (const direction of [-1, 1]) {
      for (let index = 0; index < 9; index++) {
        const x = 17 + index * 22 + Math.sin(index * 3.2 + direction) * 7;
        const end = midrib + direction * (130 - index * 4);
        ctx.beginPath();
        ctx.moveTo(x, midrib);
        ctx.quadraticCurveTo(x + 9, midrib + direction * 46, x + 33, end);
        ctx.strokeStyle = '#dce3ac70';
        ctx.lineWidth = 2.5 - index * .12;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + 15, midrib + direction * 49);
        ctx.quadraticCurveTo(x + 30, midrib + direction * 68, x + 32, end);
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#bac98745';
        ctx.stroke();
      }
    }
    const rib = ctx.createLinearGradient(0, midrib - 2, 0, midrib + 3);
    rib.addColorStop(0, '#557748');
    rib.addColorStop(.55, '#d3df9b');
    rib.addColorStop(1, '#9bb471');
    ctx.fillStyle = rib;
    ctx.beginPath();
    ctx.moveTo(0, midrib - 3);
    ctx.lineTo(size, midrib);
    ctx.lineTo(0, midrib + 4);
    ctx.fill();
  });
}

function plantLeaf(length, width, rise, droop, tint, variation) {
  const steps = 24;
  const bands = 10;
  const geometry = new PlaneGeometry(1, 1, steps, bands);
  const points = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let index = 0; index < points.count; index++) {
    const t = (index % (steps + 1)) / steps;
    const cross = 1 - 2 * Math.floor(index / (steps + 1)) / bands;
    const taper = Math.sin(Math.PI * t) ** .72 * (1.12 - t * .44);
    const curve = rise * Math.sin(t * 1.78) - droop * t ** 3;
    const rib = -8.5 * Math.abs(cross) ** 1.6 * taper;
    const ripple = Math.sin(t * 19 + cross * 2.4 + variation) * 2.1 * taper * cross ** 2;
    const lean = Math.sin(variation * 1.7) * 13 * t ** 1.7;
    const asymmetry = 1 + cross * Math.sin(t * 6.5 + variation) * .12;
    points.setXYZ(index, length * t + 9 * taper * (1 - cross ** 2), lean + width * cross * taper * asymmetry,
      curve + rib + ripple + 6 * cross * taper * Math.sin(t * 4 + variation));
    uv.setXY(index, t, (cross + 1) / 2);
  }
  geometry.computeVertexNormals();
  leafVeins ??= foliageTexture();
  const leaf = solid(geometry, new MeshPhysicalMaterial({
    color: tint, map: leafVeins, side: DoubleSide, roughness: .51, clearcoat: .19, clearcoatRoughness: .53,
    emissive: 0x829e62, emissiveMap: leafVeins, emissiveIntensity: .17,
  }));
  // The leaf is a thin surface. Prevent its own shadow from producing stripes at glancing angles.
  leaf.receiveShadow = false;
  return leaf;
}

export function plant() {
  const plant = new Group();
  const ceramic = new MeshPhongMaterial({ color: 0xc8886b, shininess: 18, specular: 0x6c4b40 });
  const pot = turned([[0, 1], [29, 1], [33, 3], [34, 7], [39, 42], [40, 44], [43, 44],
    [43, 51], [41.5, 54], [38, 53.5], [36, 48], [32, 12], [0, 12]], ceramic);
  const soil = solid(new CircleGeometry(36.3, 44), 0x594434);
  soil.position.z = 45;
  plant.add(pot, soil);
  const foliage = [
    [.05, 42, 69, 27, 18, 31, 0xd9dfa7],
    [1.03, 67, 71, 24, 27, 24, 0xd8eac2],
    [1.86, 74, 59, 22, 27, 13, 0xe1e8c3],
    [2.88, 47, 78, 28, 18, 34, 0xb1d193],
    [3.7, 56, 70, 28, 25, 34, 0xc0dbad],
    [4.42, 36, 62, 23, 15, 22, 0xd0df96],
    [5.38, 61, 78, 29, 25, 31, 0xc9dea5],
    [.62, 31, 51, 18, 11, 16, 0xb6ca8d],
    [2.47, 37, 58, 22, 15, 19, 0xe1e7b2],
    [4.93, 48, 44, 17, 20, 14, 0xaac985],
  ];
  foliage.forEach(([angle, height, length, width, rise, droop, tint], index) => {
    const stalk = new Group();
    stalk.position.z = 44;
    stalk.rotation.z = angle;
    const stem = new CatmullRomCurve3([new Vector3(0, 0, 0), new Vector3(9, 1, height * .58),
      new Vector3(26, 0, height)]);
    const petiole = solid(new TubeGeometry(stem, 20, 1.35, 7), 0x879555);
    const leaf = plantLeaf(length, width, rise, droop, tint, index);
    leaf.position.set(26, 0, height);
    leaf.rotation.x = Math.sin(index * 2.5) * .51;
    stalk.add(petiole, leaf);
    plant.add(stalk);
  });
  return atDeskScale(plant, 86, 94);
}

let turntableWoodTexture;
let vinylLabelTexture;

function turntableWood() {
  turntableWoodTexture ??= paintedTexture(256, (ctx, size) => {
    ctx.fillStyle = '#70452f';
    ctx.fillRect(0, 0, size, size);
    for (let line = -size; line < size * 2; line += 9) {
      ctx.strokeStyle = line % 27 ? '#d39a6830' : '#2b1c1e45';
      ctx.lineWidth = line % 27 ? 1 : 2;
      ctx.beginPath();
      ctx.moveTo(0, line);
      ctx.bezierCurveTo(size * .26, line + 13, size * .7, line - 8, size, line + 5);
      ctx.stroke();
    }
  });
  return turntableWoodTexture;
}

function vinylLabel() {
  vinylLabelTexture ??= paintedTexture(256, (ctx, size) => {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center * .76, center * .68, 3, center, center, center);
    gradient.addColorStop(0, '#d69357');
    gradient.addColorStop(.62, '#a4573c');
    gradient.addColorStop(1, '#743c36');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#f3d59d';
    ctx.font = '900 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KC', center, center + 2);
    ctx.strokeStyle = '#f4d9a077';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(center, center, 57, 0, Math.PI * 2);
    ctx.stroke();
  });
  return vinylLabelTexture;
}

function roundedTurntableBody(width, depth, height, radius, material) {
  const shape = new Shape();
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  shape.moveTo(-halfWidth + radius, -halfDepth);
  shape.lineTo(halfWidth - radius, -halfDepth);
  shape.quadraticCurveTo(halfWidth, -halfDepth, halfWidth, -halfDepth + radius);
  shape.lineTo(halfWidth, halfDepth - radius);
  shape.quadraticCurveTo(halfWidth, halfDepth, halfWidth - radius, halfDepth);
  shape.lineTo(-halfWidth + radius, halfDepth);
  shape.quadraticCurveTo(-halfWidth, halfDepth, -halfWidth, halfDepth - radius);
  shape.lineTo(-halfWidth, -halfDepth + radius);
  shape.quadraticCurveTo(-halfWidth, -halfDepth, -halfWidth + radius, -halfDepth);
  const geometry = new ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelSize: 7,
    bevelThickness: 5,
    bevelSegments: 3,
    curveSegments: 8,
  });
  const uvs = geometry.attributes.uv;
  const [faces, edges] = geometry.groups;
  for (let i = faces.start; i < faces.start + faces.count; i++) {
    uvs.setXY(i, .5 + uvs.getX(i) / (width + 14), .5 + uvs.getY(i) / (depth + 14));
  }
  for (let i = edges.start; i < edges.start + edges.count; i++) {
    uvs.setXY(i, .5 + uvs.getX(i) / (width + 14), (6 - uvs.getY(i)) / (height + 10));
  }
  geometry.computeVertexNormals();
  const body = solid(geometry, material);
  body.position.z = 5;
  return body;
}

export function recordPlayer(reducedMotion) {
  const player = new Group();
  const wood = new MeshPhysicalMaterial({
    color: 0xffffff,
    map: turntableWood(),
    roughness: .72,
    clearcoat: .14,
    clearcoatRoughness: .58,
  });
  const darkWood = new MeshPhysicalMaterial({
    color: 0x38252a,
    roughness: .5,
    clearcoat: .22,
    clearcoatRoughness: .34,
  });
  const metal = new MeshPhysicalMaterial({
    color: 0xd1b27b,
    metalness: .72,
    roughness: .25,
    clearcoat: .32,
    clearcoatRoughness: .2,
  });
  const blackMetal = new MeshPhysicalMaterial({
    color: 0x17161a,
    metalness: .2,
    roughness: .31,
    clearcoat: .3,
    clearcoatRoughness: .2,
  });
  const smokedGlass = new MeshPhysicalMaterial({
    color: 0xd7c6ad,
    metalness: .05,
    roughness: .18,
    transparent: true,
    opacity: .2,
    clearcoat: .55,
    clearcoatRoughness: .16,
    depthWrite: false,
    side: DoubleSide,
  });
  const amber = new MeshPhysicalMaterial({
    color: 0xe6ae55,
    emissive: 0x9a4a24,
    emissiveIntensity: .12,
    roughness: .28,
    metalness: .15,
  });

  const chassis = roundedTurntableBody(570, 405, 46, 24, wood);
  chassis.position.z += 8;
  player.add(chassis);
  for (const x of [-224, 224]) {
    for (const y of [-150, 150]) {
      const foot = solid(new CylinderGeometry(21, 24, 8, 20), blackMetal);
      foot.rotation.x = Math.PI / 2;
      foot.position.set(x, y, 4);
      player.add(foot);
    }
  }
  const top = solid(new BoxGeometry(548, 383, 12), darkWood);
  top.position.z = 61;
  player.add(top);

  const platter = new Group();
  platter.position.set(-68, -9, 74);
  const platterPlate = solid(new CylinderGeometry(150, 150, 9, 80), metal);
  platterPlate.rotation.x = Math.PI / 2;
  platter.add(platterPlate);
  const vinylFinish = new MeshPhongMaterial({ color: 0x17171c, shininess: 53, specular: 0x5b5550 });
  const vinyl = solid(new CylinderGeometry(143, 143, 3.8, 96), vinylFinish);
  vinyl.rotation.x = Math.PI / 2;
  vinyl.position.z = 6.2;
  platter.add(vinyl);
  const groove = new Mesh(new RingGeometry(44, 141, 96), new MeshPhongMaterial({
    map: paintedTexture(512, (ctx, size) => {
      const mid = size / 2;
      ctx.fillStyle = '#222125';
      ctx.fillRect(0, 0, size, size);
      for (let r = 80; r < mid; r += 2.25) {
        ctx.strokeStyle = r % 13 < 3 ? '#4a474b' : '#343239';
        ctx.lineWidth = r % 13 < 3 ? .78 : .48;
        ctx.beginPath();
        ctx.arc(mid, mid, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }),
    shininess: 36,
    specular: 0x595452,
  }));
  groove.position.z = 8.25;
  groove.receiveShadow = true;
  platter.add(groove);
  const label = solid(new CircleGeometry(40, 64), new MeshPhysicalMaterial({
    map: vinylLabel(),
    roughness: .48,
    clearcoat: .18,
  }));
  label.castShadow = false;
  label.position.z = 8.31;
  platter.add(label);
  const spindle = solid(new CylinderGeometry(5.3, 5.3, 12, 24), metal);
  spindle.rotation.x = Math.PI / 2;
  spindle.position.z = 10.5;
  platter.add(spindle);
  player.add(platter);

  const knob = solid(new CylinderGeometry(18, 20, 12, 40), metal);
  knob.rotation.x = Math.PI / 2;
  knob.position.set(205, -118, 72);
  player.add(knob);
  const powerLight = solid(new CylinderGeometry(5, 5, 1.5, 24), amber);
  powerLight.rotation.x = Math.PI / 2;
  powerLight.position.set(236, -118, 69);
  player.add(powerLight);
  const speedMark = solid(new BoxGeometry(58, 3, 2), metal);
  speedMark.position.set(128, -117, 68);
  player.add(speedMark);

  const armPivot = new Group();
  armPivot.position.set(190, 104, 95);
  const arm = new Group();
  const armPath = new CatmullRomCurve3([
    new Vector3(0, 0, 0),
    new Vector3(0, -24, 0),
    new Vector3(-54, -68, 0),
    new Vector3(-190, -104, 0),
  ]);
  arm.add(solid(new TubeGeometry(armPath, 24, 6.2, 12), metal));
  const cartridge = solid(new BoxGeometry(27, 20, 12), blackMetal);
  cartridge.position.set(-188, -105, -5);
  arm.add(cartridge);
  const stylus = solid(new BoxGeometry(3, 10, 3), metal);
  stylus.position.set(-186, -114, -12);
  arm.add(stylus);
  arm.rotation.z = 1.07;
  armPivot.add(arm);
  const pivotCap = solid(new CylinderGeometry(23, 23, 14, 40), metal);
  pivotCap.rotation.x = Math.PI / 2;
  armPivot.add(pivotCap);
  player.add(armPivot);

  const lidPivot = new Group();
  lidPivot.position.set(0, 185, 112);
  const lid = solid(new BoxGeometry(550, 350, 4), smokedGlass);
  lid.position.set(0, -175, 0);
  lid.castShadow = false;
  lidPivot.add(lid);
  const frameTop = solid(new BoxGeometry(554, 6, 4), metal);
  frameTop.position.set(0, -3, -2);
  const frameBottom = solid(new BoxGeometry(554, 6, 4), metal);
  frameBottom.position.set(0, -347, -2);
  const frameLeft = solid(new BoxGeometry(6, 350, 4), metal);
  frameLeft.position.set(-274, -175, -2);
  const frameRight = solid(new BoxGeometry(6, 350, 4), metal);
  frameRight.position.set(274, -175, -2);
  lidPivot.add(frameTop, frameBottom, frameLeft, frameRight);
  lidPivot.rotation.x = 0;
  player.add(lidPivot);

  const playAngle = .3;
  const restAngle = arm.rotation.z;
  const recordSpeed = 2 * Math.PI / 1.8;
  let running = false;
  let startedAt = 0;
  let lastFrame = 0;
  let speed = 0;
  let fromLid = 0;
  let fromArm = restAngle;
  let fromPitch = 0;

  function setState(state) {
    const playing = state === 'opening' || state === 'playing';
    if (running === playing) return;
    running = playing;
    startedAt = performance.now();
    lastFrame = startedAt;
    fromLid = lidPivot.rotation.x;
    fromArm = arm.rotation.z;
    fromPitch = arm.rotation.y;
    amber.emissiveIntensity = running ? 1.1 : .12;
  }

  function update(now) {
    const elapsed = reducedMotion.matches ? Infinity : now - startedAt;
    const fraction = (delay, duration) => {
      const t = Math.max(0, Math.min(1, (elapsed - delay) / duration));
      return t * t * (3 - 2 * t);
    };
    const blend = (start, end, ratio) => start + (end - start) * ratio;
    lidPivot.rotation.x = blend(fromLid, running ? -1.28 : 0, fraction(running ? 0 : 390, 470));
    arm.rotation.z = blend(fromArm, running ? playAngle : restAngle, fraction(running ? 150 : 115, 340));
    const raised = blend(fromPitch, .072, fraction(running ? 125 : 0, 140));
    arm.rotation.y = blend(raised, 0, fraction(running ? 410 : 390, 160));
    const delta = Math.max(0, Math.min(.1, (now - lastFrame) / 1000));
    lastFrame = now;
    speed = reducedMotion.matches ? 0 : blend(speed, running ? recordSpeed : 0, 1 - Math.exp(-7 * delta));
    platter.rotation.z = (platter.rotation.z - speed * delta) % (Math.PI * 2);
    return !reducedMotion.matches && (running || elapsed < 860 || speed > .015) && startedAt > 0;
  }

  return { model: atDeskScale(player, 584, 300), platter, setState, update };
}

export function setSquare() {
  const ruler = new Group();
  const outline = new Shape();
  outline.moveTo(-96, -56);
  outline.lineTo(96, -56);
  outline.lineTo(-96, 69);
  outline.closePath();
  const opening = new Path();
  opening.moveTo(-73, -34);
  opening.lineTo(-73, 28);
  opening.lineTo(24, -34);
  opening.closePath();
  outline.holes.push(opening);
  const acrylic = new MeshPhongMaterial({
    color: 0x64bcbc, opacity: .29, transparent: true, shininess: 85, specular: 0xffffff, depthWrite: false,
  });
  const plastic = solid(new ExtrudeGeometry(outline, {
    depth: 2, bevelSize: .65, bevelThickness: .55, bevelSegments: 2,
  }), acrylic);
  plastic.position.z = .55;
  plastic.castShadow = false;
  ruler.add(plastic);
  const mark = new MeshBasicMaterial({ color: 0x46676c });
  for (let index = 0; index < 30; index++) {
    const size = index % 5 === 0 ? 9 : 4.8;
    const tick = new Mesh(new PlaneGeometry(.75, size), mark);
    tick.position.set(-83 + index * 5.65, -53 + size / 2, 3.2);
    ruler.add(tick);
  }
  return atDeskScale(ruler, 192, 145);
}

let cedarTexture;
let pencilStamp;
export function pencil() {
  const group = new Group();
  const shaft = new Group();
  group.add(shaft);
  const lacquer = new MeshPhysicalMaterial({ color: 0xe3a13d, roughness: .44, clearcoat: .4, clearcoatRoughness: .42 });
  const aluminum = new MeshPhysicalMaterial({ color: 0xc6cdbe, metalness: .42, roughness: .37 });
  const groove = new MeshPhysicalMaterial({ color: 0x707f7b, metalness: .34, roughness: .50 });
  cedarTexture ??= paintedTexture(128, (ctx, size) => {
    ctx.fillStyle = '#e3b48a';
    ctx.fillRect(0, 0, size, size);
    for (let line = 1; line < size; line += 3) {
      const bend = 1.2 + Math.sin(line * 1.7) * 2;
      ctx.strokeStyle = line % 2 ? '#8f573332' : '#fff3c650';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(line, 0);
      ctx.bezierCurveTo(line - bend, size * .34, line + bend, size * .78, line - 1, size);
      ctx.stroke();
    }
  });
  const cedar = new MeshPhysicalMaterial({ color: 0xffffff, map: cedarTexture, roughness: .85 });
  function barrel(x, length, left, right, finish, sides = 32) {
    const geometry = new CylinderGeometry(right, left, length, sides);
    if (sides === 6) geometry.rotateY(Math.PI / 6);
    const part = solid(geometry, finish);
    part.rotation.z = -Math.PI / 2;
    part.position.x = x;
    shaft.add(part);
  }
  barrel(-12, 153, 5.6, 5.6, lacquer, 6);
  barrel(73.8, 20.6, 5.56, 1.25, cedar, 6);
  barrel(86.4, 4.8, 1.26, .23, 0x3d3940);
  barrel(-93.2, 11.4, 5.8, 5.8, aluminum);
  for (const edge of [-98, -95.7, -92.1, -89.7]) barrel(edge, .62, 5.84, 5.84, groove);
  barrel(-102.4, 7.6, 4.9, 5.49, 0xbe7e80);
  barrel(-106.3, 1.5, 4.45, 4.92, 0xd59694);

  pencilStamp ??= paintedTexture(128, (ctx, size) => {
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#6e421d';
    ctx.font = '700 29px serif';
    ctx.fillText('CEDAR   HB', 5, size / 2 + 9);
  });
  const stamp = new Mesh(new PlaneGeometry(41, 8), new MeshBasicMaterial({
    map: pencilStamp, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
  }));
  stamp.position.set(-17, 0, 4.88);
  shaft.add(stamp);
  shaft.position.z = 5.86;
  return atDeskScale(group, 197, 170);
}

export function eraser() {
  const shape = new Shape();
  shape.moveTo(-23, -12);
  shape.lineTo(18, -12);
  shape.quadraticCurveTo(22, -11, 22, -7);
  shape.lineTo(21, 9);
  shape.quadraticCurveTo(20, 12, 16, 12);
  shape.lineTo(-23, 12);
  shape.closePath();
  const rubber = solid(new ExtrudeGeometry(shape, {
    depth: 8, bevelSize: 1.55, bevelThickness: 1.55, bevelSegments: 4,
  }), new MeshPhysicalMaterial({ color: 0xf1dbca, roughness: .92 }));
  const sleeveShape = new Shape();
  sleeveShape.moveTo(-14, -12.4);
  sleeveShape.lineTo(13, -12.4);
  sleeveShape.lineTo(13, 12.4);
  sleeveShape.lineTo(-14, 12.4);
  sleeveShape.closePath();
  const sleeve = solid(new ExtrudeGeometry(sleeveShape, {
    depth: 8.1, bevelSize: 1.61, bevelThickness: 1.62, bevelSegments: 3,
  }), new MeshPhysicalMaterial({ color: 0x428681, roughness: .77 }));
  sleeve.position.x = -5;
  const print = paintedTexture(128, (ctx, size) => {
    ctx.fillStyle = '#488b85';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#eadfc2';
    ctx.fillRect(0, 13, size, 40);
    ctx.fillStyle = '#39665e';
    ctx.font = 'bold 23px sans-serif';
    ctx.fillText('ERASER', 13, 43);
    ctx.fillStyle = '#e1d6b3';
    ctx.fillRect(13, 81, size - 26, 3);
    ctx.fillRect(13, 92, size - 47, 2);
    ctx.fillRect(13, 102, size - 56, 2);
  });
  const label = solid(new PlaneGeometry(26.9, 24.6), new MeshLambertMaterial({ map: print }));
  label.position.set(-5.45, 0, 9.75);
  label.castShadow = false;
  const core = new Group();
  core.add(rubber, sleeve, label);
  core.position.z = 1.75;
  const holder = new Group();
  holder.add(core);
  return atDeskScale(holder, 48, 42);
}
