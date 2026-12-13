import {
  Box3, BoxGeometry, CanvasTexture, DirectionalLight, ExtrudeGeometry, Frustum, Group, HemisphereLight,
  LatheGeometry, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshPhongMaterial, Path,
  Matrix4, PCFShadowMap, PlaneGeometry, Scene, Shape, SRGBColorSpace, Vector2, WebGLRenderer,
} from 'three';
import { coffeeCup, comicDrafts, eraser, mangaBook, pencil, plant, recordPlayer, setSquare, solid } from './desk-objects.js';
import { windowSun } from './lighting.js';

function makeTexture(width, height, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function woodTexture(compact) {
  let seed = 72;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const size = compact ? 1024 : 2048;
  return makeTexture(size, size, (ctx) => {
    const width = 2048;
    const height = 2048;
    ctx.scale(size / width, size / height);
    const colors = ['#eaba82', '#f0c38b', '#edbc85', '#f4c990', '#edbe86', '#edbc85', '#f0c38b'];
    const planks = 21;
    const boardHeight = height / planks;
    for (let board = 0; board < planks; board++) {
      ctx.fillStyle = colors[board % colors.length];
      ctx.fillRect(0, Math.floor(board * boardHeight), width, Math.ceil(boardHeight));
      ctx.fillStyle = '#af774b50';
      ctx.fillRect(0, Math.floor(board * boardHeight), width, 1);
    }
    for (let line = 0; line < 6800; line++) {
      const x = random() * width;
      const y = random() * height;
      const length = 4 + random() ** 2 * 280;
      ctx.strokeStyle = line % 3 === 0 ? '#fff1c42b' : '#90593722';
      ctx.lineWidth = 0.35 + random() * 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + length / 3, y - 1.2, x + length * .65, y + .78, x + length, y);
      ctx.stroke();
    }
    for (let knot = 0; knot < 38; knot++) {
      const x = random() * width;
      const y = random() * height;
      ctx.strokeStyle = '#a35e3733';
      ctx.lineWidth = 0.7;
      for (let ring = 2; ring < 9; ring++) {
        ctx.beginPath();
        ctx.ellipse(x, y, ring * 3.8, ring * .64, -.035, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  });
}

function inkPen() {
  const pen = new Group();
  const resin = new MeshPhongMaterial({ color: 0x253d57, shininess: 47, specular: 0xeedcc4 });
  const grip = new MeshPhongMaterial({ color: 0x232139, shininess: 32, specular: 0xafa5af });
  const gold = new MeshPhongMaterial({ color: 0xd6a159, shininess: 76, specular: 0xffe9ba });
  const brightMetal = new MeshPhongMaterial({ color: 0xf0cd85, shininess: 92, specular: 0xfff7dc });

  function add(geometry, material) {
    const part = new Mesh(geometry, material);
    part.castShadow = true;
    part.receiveShadow = true;
    pen.add(part);
    return part;
  }

  function turned(profile, material) {
    const geometry = new LatheGeometry(profile.map(([x, radius]) => new Vector2(radius, x)), 40);
    add(geometry, material).rotation.z = -Math.PI / 2;
  }

  turned([[-162, 0], [-162, 5], [-158, 8], [-152, 10], [-139, 11.3], [-110, 12.3],
    [-30, 12.2], [11, 11.6], [22, 10.6], [25, 9.8], [25, 0]], resin);
  turned([[15, 10.8], [15, 11.9], [21, 11.9], [22, 10.8]], gold);
  turned([[-140, 10.8], [-140, 11.5], [-136, 11.7], [-135, 11.1]], gold);
  turned([[23, 9.8], [27, 9.6], [38, 8.7], [53, 7.65], [67, 7.9], [72, 7.15], [72, 0]], grip);
  turned([[66, 7.6], [66, 8.15], [69, 8.05], [70, 7.55]], brightMetal);
  turned([[70, 5], [86, 4.6], [94, 2.5], [101, 0]], grip);

  const clip = new Shape();
  clip.moveTo(-150, -2.75);
  clip.quadraticCurveTo(-144, -4.6, -134, -3.6);
  clip.bezierCurveTo(-117, -3.0, -97, -2.5, -87, -.9);
  clip.quadraticCurveTo(-84, 0, -87, 1.1);
  clip.bezierCurveTo(-100, 2.6, -122, 3.1, -134, 3.8);
  clip.quadraticCurveTo(-146, 4.6, -150, 2.7);
  clip.closePath();
  const clipMesh = add(new ExtrudeGeometry(clip, { depth: 1.1, bevelSize: .7, bevelThickness: .5, bevelSegments: 2 }), gold);
  clipMesh.position.z = 12.3;

  const nib = new Shape();
  nib.moveTo(66, -5.3);
  nib.bezierCurveTo(76, -8.4, 83, -8.1, 91, -4.9);
  nib.quadraticCurveTo(98, -1.6, 110, -.55);
  nib.quadraticCurveTo(112, 0, 110, .55);
  nib.quadraticCurveTo(98, 1.6, 91, 4.9);
  nib.bezierCurveTo(83, 8.1, 76, 8.4, 66, 5.3);
  nib.closePath();
  const vent = new Path();
  vent.absellipse(87, 0, 1.55, 1.25, 0, Math.PI * 2, true);
  nib.holes.push(vent);
  const nibMesh = add(new ExtrudeGeometry(nib, { depth: 1.15, bevelSize: .45, bevelThickness: .45, bevelSegments: 2 }), brightMetal);
  nibMesh.position.z = 5.4;
  const slit = new Mesh(new PlaneGeometry(21, .52), new MeshBasicMaterial({ color: 0x574158 }));
  slit.position.set(99.5, 0, 7.04);
  pen.add(slit);
  return pen;
}

function makeRenderer(options) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, ...options });
  } catch {
    return null;
  }
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  return renderer;
}

function lightWorld(scene, shadowSize, compact = false) {
  const sunlight = new DirectionalLight(0xffe3ae, 2.05);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(shadowSize, shadowSize);
  sunlight.shadow.radius = compact ? 2.2 : 3.6;
  sunlight.shadow.bias = compact ? -.00008 : -.00014;
  sunlight.shadow.normalBias = compact ? .85 : 1.4;
  Object.assign(sunlight.shadow.camera, compact
    ? { left: -950, right: 950, top: 1250, bottom: -1250, near: 100, far: 4200 }
    : { left: -1560, right: 1560, top: 1560, bottom: -1560, near: .5, far: 4700 });
  sunlight.shadow.camera.updateProjectionMatrix();
  scene.add(sunlight, sunlight.target, new HemisphereLight(0xfff4e3, 0x936a86, 1.65));
  return (center) => {
    sunlight.target.position.set(center.x, center.y, 0);
    sunlight.position.copy(sunlight.target.position).add(windowSun);
  };
}

export function buildWorld(scene, desk, compact) {
  const renderer = makeRenderer({ alpha: false });
  if (!renderer) {
    desk.classList.add('desk-fallback');
    return null;
  }
  renderer.domElement.className = 'world';
  renderer.setClearColor(0x634550);
  desk.prepend(renderer.domElement);

  const width = 13200;
  const depth = 10500;
  const front = -495;
  const surface = new Mesh(new PlaneGeometry(width, depth), new MeshLambertMaterial({ map: woodTexture(compact) }));
  surface.position.y = front + depth / 2;
  surface.receiveShadow = true;
  const apron = solid(new BoxGeometry(width, 26, 64), 0xbd8157);
  apron.position.set(0, front + 13, -32.15);
  const rim = solid(new BoxGeometry(width, 12, 8), 0xe3a26b);
  rim.position.set(0, front + 5, -3.7);
  scene.add(surface, apron, rim);
  const aimLight = lightWorld(scene, compact ? 1280 : 2048, compact);
  let lastShadow = -Infinity;

  function draw(camera, center, moving, explorationDragging = false) {
    const now = performance.now();
    const throttleShadows = compact || explorationDragging;
    renderer.shadowMap.autoUpdate = !throttleShadows;
    // Camera travel leaves the geometry still, so cap shadow-map refreshes
    // at 90 ms during exploration drags on both desktop and mobile.
    if (!throttleShadows || !moving || now - lastShadow >= 90) {
      aimLight(center);
      renderer.shadowMap.needsUpdate = true;
      lastShadow = now;
    }
    renderer.render(scene, camera);
  }
  return { renderer, draw };
}

export function coffeeForeground(desk, worldRenderer, cup, board, compact) {
  const foreground = new Scene();
  const aimLight = lightWorld(foreground, compact ? 768 : 2048, compact);
  const cupCopy = cup.clone();
  const boardDepth = new Group();
  cupCopy.matrixAutoUpdate = boardDepth.matrixAutoUpdate = false;
  foreground.add(cupCopy, boardDepth);
  const depthOnly = new MeshBasicMaterial({ colorWrite: false });
  const view = new Frustum();
  const projection = new Matrix4();
  const cupBounds = new Box3();
  const size = new Vector2();
  let depthGeometry;
  let renderer;
  let unavailable = false;

  function draw(camera, center) {
    // The clipboard's printed face is HTML, so render nearby cup pixels in
    // front of it only where the cup passes a depth test against the board.
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    view.setFromProjectionMatrix(projection);
    cupBounds.setFromObject(cup);
    if (!view.intersectsBox(cupBounds)) {
      if (renderer) renderer.domElement.hidden = true;
      return;
    }
    if (unavailable) return;
    if (!renderer) {
      renderer = makeRenderer({ alpha: true });
      if (!renderer) {
        unavailable = true;
        return;
      }
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.className = 'foreground';
      desk.append(renderer.domElement);
    }
    renderer.domElement.hidden = false;
    const pixels = worldRenderer.getPixelRatio();
    worldRenderer.getSize(size);
    if (renderer.domElement.width !== Math.floor(size.x * pixels)
      || renderer.domElement.height !== Math.floor(size.y * pixels)) {
      renderer.setDrawingBufferSize(size.x, size.y, pixels);
    }
    const top = board.surface;
    if (top && top.geometry !== depthGeometry) {
      depthGeometry = top.geometry;
      boardDepth.clear();
      const mask = new Mesh(depthGeometry, depthOnly);
      mask.position.copy(top.position);
      mask.renderOrder = -1;
      boardDepth.add(mask);
    }
    cupCopy.matrix.copy(cup.matrixWorld);
    boardDepth.matrix.copy(board.group.matrixWorld);
    cupCopy.matrixWorldNeedsUpdate = boardDepth.matrixWorldNeedsUpdate = true;
    aimLight(center);
    renderer.render(foreground, camera);
  }
  return { draw };
}

export function dressStation(scene, station, name, redraw, reducedMotion) {
  const group = new Group();
  group.name = `${name} props`;
  const props = [];
  function add(piece, angle, desktop, portrait) {
    const holder = new Group();
    holder.rotation.z = angle;
    holder.add(piece);
    props.push({ holder, desktop, portrait });
    group.add(holder);
    return holder;
  }

  let foregroundCup;
  let turntable;
  switch (name) {
    case 'desk': {
      const pen = inkPen();
      pen.position.z = 12.4;
      add(pen, -.24, [-500, -309], [-86, -365]);
      turntable = recordPlayer(reducedMotion);
      add(turntable.model, -.12, [711, 335], [267, 330]);
      add(mangaBook(redraw), -.22, [-591, 444], [-195, 430]);
      break;
    }
    case 'kindle':
      add(coffeeCup(redraw), -.45, [-556, -326], [144, 315]);
      add(pencil(), -.23, [407, -316], [-64, -303]);
      break;
    case 'translation':
      add(comicDrafts(redraw), .05, [268, -416], [79, -393]);
      add(setSquare(), -.17, [-410, -302], [-124, 284]);
      break;
    case 'sources':
      add(setSquare(), .42, [345, -357], [107, 285]);
      add(pencil(), .27, [-472, -316], [-64, -304]);
      add(eraser(), -.15, [-229, -291], [115, -325]);
      break;
    case 'shelves':
      add(plant(), .19, [565, 255], [165, 309]);
      break;
    case 'download':
      add(plant(), -.31, [555, 207], [159, 224]);
      foregroundCup = add(coffeeCup(redraw), .49, [-490, -277], [-133, -254]);
      add(eraser(), -.28, [249, -263], [116, -280]);
      break;
  }

  scene.add(group);
  function arrange(isPortrait, deskPosition) {
    group.position.set(station.x, station.y, 0);
    for (const { holder, desktop, portrait } of props) {
      const [x, y] = isPortrait ? portrait : desktop;
      const point = deskPosition(x, y);
      holder.position.set(point.x, point.y, 0);
      holder.scale.setScalar(isPortrait ? .66 : 1);
    }
  }
  return { arrange, foregroundCup, turntable };
}
