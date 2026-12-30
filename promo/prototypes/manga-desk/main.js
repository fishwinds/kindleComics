import {cabinetSite, cabinetShot, shelfFov, frontHeight} from './cabinet-room.js';
import { deskPoint, deskRightEdge, elevation, explorationView } from './desk-geometry.js';
import {createCabinetPortal,preloadShelfFinishes} from './cabinet-portal.js';
import { Box3, Frustum, MathUtils, Matrix4, PerspectiveCamera, Scene, Sphere, Vector2, Vector3 } from 'three';
import { CSS3DObject, CSS3DRenderer } from 'three/addons/renderers/CSS3DRenderer.js';
import batchExport from './assets/batch-export.webp';
import { createSupport } from '../../../frontend/src/support/support.js';
import supportStyles from '../../../frontend/src/support/support.css?inline';
import { paintComic } from './comic.js';
import { createPaperStock } from './cards.js';
import { cardFall, dropDuration } from './desk-motion.js';
import { bindDesktopDownloads } from './desktop-downloads.js';
import { createMascotCycle } from './mascot.js';
import { createUpscaleComparison } from './upscale-comparison.js';
import { createEditorDeck, createTranslationComparison } from './translation-demo.js';
import { createShelfVideos } from './shelf-videos.js';
import { createSourcesDemo } from './sources-demo.js';
import { createMediaStatus, mobileDesk, previewAsset } from './preview-images.js';
import { createDeskLighting } from './lighting.js';
import { bindMusicPlayer } from './music-player.js';
import { buildWorld, coffeeForeground, dressStation } from './props.js';
import deskStyles from './style.css?inline';

// The initial HTML can paint the loading desk while the scene module downloads.
const styles = document.createElement('style');
styles.textContent = `${supportStyles}\n${deskStyles}`;
document.head.append(styles);

const features = {
  kindle: {
    tag: 'Kindle 转换',
    title: '把整套漫画装进 Kindle',
    description: '按机型批量转换漫画。保存预设，新书入库后自动处理。',
    tint: '#ffdb92',
    link: ['下载软件', '#download'],
    position: [1840, 130],
  },
  translation: {
    tag: '漫画翻译',
    title: '读原文，也能读中文',
    tint: '#c4b5ee',
    position: [-1430, 150],
  },
  sources: {
    tag: '在线下载',
    title: '从找漫画到自动入库',
    description: '用内置站点或 Mihon 扩展找漫画。选好卷话即可在线阅读、下载到书架，或订阅之后的更新。',
    tint: '#c1e4ad',
    position: [-1010, 1550],
    portrait: [-540, 1500],
  },
  shelves: {
    tag: '两种书架',
    title: '从书架到阅读器',
    description: '在简约书架按封面找书，或在拟物书架翻看书脊。选好一册，打开阅读器接着读。',
    tint: '#b0dded',
    // Leave room for the home turntable's raised lid in the shared scene.
    position: [1190, 1530],
    portrait: [419, 1285],
  },
  upscale: {
    tag: 'AI 高清化',
    title: '把模糊的线条放清楚',
    description: '拖动竖条看对比，滚轮或双指缩放。拖动画面或小图换位置。',
    tint: '#f9d397',
    link: ['查看下载状态', '#download'],
    position: [2710, 1560],
    portrait: [1450, 1550],
  },
};

const exportArt = import.meta.glob('./.local-art/kindle-export/*.webp', { eager: true, query: '?url', import: 'default' });
const exportShots = [
  ['导出设置', batchExport, '选择导出格式和目标机型，设置页面尺寸、显示方向、翻页方向与跨页处理。'],
  ['高级设置', previewAsset(exportArt, '.local-art/kindle-export/advanced'),
    '可调裁剪、白边、颜色、跨页识别比例和图片编码。'],
  ['导出预览', previewAsset(exportArt, '.local-art/kindle-export/preview'),
    '按所选机型的屏幕比例对照处理前后的页面，移动指针可同步放大两边细节。'],
].filter(([, image]) => image);

const desk = document.querySelector('#desk');
const turntableTrigger = document.querySelector('#turntable-trigger');
const explorationToggle = document.querySelector('#exploration-toggle');
const initialMascot = document.querySelector('.comic-mascot');
const back = document.querySelector('#back');
const template = document.querySelector('#detail-template');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const compact = mobileDesk.matches;
desk.classList.toggle('touch-desk', compact);
const mascots = createMascotCycle(initialMascot);
const scene = new Scene();
const paperScene = new Scene();
const lighting = createDeskLighting(document.querySelector('#lighting'), compact);
const webgl = buildWorld(scene, desk, compact, lighting);
const worldCanvas = webgl?.renderer.domElement;
const makePaperCard = webgl ? createPaperStock() : null;
const css = new CSS3DRenderer();
css.domElement.className = 'scene';
desk.append(css.domElement);

const camera = new PerspectiveCamera(19, 1, 10, 16000);
const deskHeightFactor = Math.sin(elevation);
const deskDepthFactor = Math.cos(elevation);
const center = new Vector2();
const stations = new Map();
const projectedFaces = [];
const paperFrustum = new Frustum();
const viewProjection = new Matrix4();
const paperBounds = new Sphere();
const faceBounds = new Box3();
const dragMin = new Vector2();
const dragMax = new Vector2();
const recordCenter = new Vector3();
const recordEdge = new Vector3();
const turntableArea = new Box3();
const turntableBoundsLocal = [
  [-280, -210, 0], [280, -210, 0], [280, 210, 0], [-280, 210, 0],
  [-280, -210, 460], [280, -210, 460], [280, 210, 460], [-280, 210, 460],
];
const turntableBounds = turntableBoundsLocal.map(([x, y, z]) => new Vector3(x, y, z));
const turntableLocalBox = new Box3().setFromPoints(turntableBounds);
const clipToScreen = new Matrix4();
const faceOrigin = new Matrix4();
const faceProjection = new Matrix4();
let cabinetAngle = 0;
let focusStation = 'desk';
let animation = 0;
let exploring = false;
let explorationPointer = null;
let suppressExplorationClick = false;
let redrawFrame = 0;
let resizeFrame = 0;
let layoutWidth = 0;
let layoutHeight = 0;
let layoutPixelRatio = 0;
let returnLink;
let cameraDistance = 0;
let viewHeight = 0;
let dragHeight = 0;
let paperLayoutDirty = true;
let introFrame = 0;
let introStarted = 0;
let liftFrame = 0;
let liftProgress = 0;
let liftedPiece = null;
const faceObserver = new ResizeObserver((entries) => {
  paperLayoutDirty = true;
  if (liftedPiece?.lift.centerShot && entries.some(({ target }) => target === liftedPiece.object.element)) {
    measureLift(liftedPiece);
    poseLift(liftedPiece, liftProgress);
  }
  scheduleRedraw();
});

function makeStation(name, desktop, portrait = desktop) {
  const station = { name, center: new Vector2(), desktop, portrait, objects: [] };
  station.props = webgl ? dressStation(scene, station.center, name, scheduleRedraw, reducedMotion) : null;
  stations.set(name, station);
  return station;
}

function place(station, element, desktop, portrait, { interactive = true, projected = false } = {}) {
  const object = new CSS3DObject(element);
  object.rotation.order = 'ZYX';
  const physical = element.matches('.brand, .card, .detail-sheet, .detail-frame') ? makePaperCard?.(element) : null;
  if (physical) {
    element.classList.add('paper-surface');
    scene.add(physical.group);
  }
  const piece = { station, object, desktop, portrait, interactive, physical, projected };
  station.objects.push(piece);
  if (projected) {
    projectedFaces.push(piece);
    element.classList.add('projected-face');
    css.domElement.append(element);
    faceObserver.observe(element);
  } else {
    paperScene.add(object);
  }
  return piece;
}

function syncPaper({ object, physical }) {
  if (!physical) return;
  const { group, height } = physical;
  group.quaternion.copy(object.quaternion);
  group.scale.copy(object.scale);
  group.position.set(0, 0, -(height + .1)).applyQuaternion(group.quaternion).add(object.position);
}

function directionIcon(parent) {
  const icon = document.createElement('i');
  icon.className = 'direction';
  icon.textContent = '➜';
  icon.setAttribute('aria-hidden', 'true');
  parent.append(icon);
  return icon;
}

function pointArrow(icon, piece, from, to) {
  // Invert the two projected card axes to align the printed arrow with the camera move.
  const ray = new Vector3(to.center.x - from.center.x, to.center.y - from.center.y, 0);
  const project = (point) => {
    point.project(camera);
    return new Vector2(point.x * camera.aspect, -point.y);
  };
  const at = piece ? piece.object.position : new Vector3(from.center.x, from.center.y, 0);
  const origin = project(at.clone());
  const target = project(at.clone().addScaledVector(ray, .04)).sub(origin);
  if (!piece) {
    icon.style.setProperty('--direction', `${Math.atan2(target.y, target.x)}rad`);
    return;
  }
  const { object } = piece;
  const axis = (x, y) => project(new Vector3(x, y, 0).multiply(object.scale).applyQuaternion(object.quaternion).add(at)).sub(origin);
  const right = axis(1, 0);
  const down = axis(0, -1);
  const angle = Math.atan2(right.cross(target), target.cross(down));
  icon.style.setProperty('--direction', `${angle}rad`);
}

function fillDetails(name, feature) {
  const article = template.content.firstElementChild.cloneNode(true);
  const sheet = article.querySelector('.detail-sheet');
  const heading = article.querySelector('h2');
  const frame = article.querySelector('.detail-frame');
  const tabs = article.querySelector('.detail-tabs');
  const link = article.querySelector('.detail-link');
  const station = makeStation(name, feature.position, feature.portrait);

  sheet.style.setProperty('--tint', feature.tint);
  sheet.querySelector('.detail-tag').textContent = feature.tag;
  const description = sheet.querySelector('.detail-description');
  description.textContent = feature.description ?? '';
  heading.textContent = feature.title;
  station.heading = heading;
  if (feature.link) {
    [link.textContent, link.href] = feature.link;
    link.hidden = false;
  }

  const largeDisplay = ['kindle', 'upscale', 'translation', 'sources'].includes(name);
  sheet.classList.toggle('comparison-note', largeDisplay);
  const portraitNote = name === 'kindle' ? 188 : name === 'translation' ? 163 : largeDisplay ? 188 : 126;
  const desktopNote = name === 'kindle' ? [-420, 31, 2.6] : largeDisplay ? [-418, 31, 3] : [-387, 10, 3];
  sheet.classList.toggle('kindle-note', name === 'kindle');
  const panel = place(station, sheet, desktopNote,
    [0, portraitNote, 2]);
  if (feature.link) {
    panel.arrow = directionIcon(link);
    panel.destination = link.hash.slice(1).split('/')[0];
  }
  if (name === 'translation') {
    description.replaceWith(document.querySelector('#translation-modes-template').content.cloneNode(true));
    fillTranslation(station, tabs);
    return;
  }
  if (name === 'sources') {
    const deck = createSourcesDemo();
    station.prepare = deck.prepare;
    const piece = place(station, deck.frame, [196, 8, -1.7], [0, -117, -.9], { projected: true });
    bindLift(piece, deck.zoom, '放大在线下载截图', '放下在线下载卡', true);
    return;
  }
  if (name === 'shelves') {
    const player = createShelfVideos(selected => portal.anticipate(selected));
    player.frame.querySelector('.visit-cabinet').addEventListener('click', () => goTo('#shelves/demo'));
    station.prepare = player.prepare;
    station.leave = () => { player.pause(); if (readRoute()!=='cabinet') portal.anticipate(false); };
    const piece = place(station, player.frame, [195, 8, -2.3], [0, -137, -1.5], { projected: true });
    bindLift(piece, player.zoom, '放大视频卡', '放下视频卡', true);
    return;
  }
  if (name === 'upscale') {
    const comparison = createUpscaleComparison();
    station.prepare = comparison.prepare;
    const piece = place(station, comparison.frame, [196, 8, -1.7], [0, -117, -.9], { projected: true });
    bindLift(piece, comparison.zoom, '放大对比', '放下对比卡', true);
    return;
  }

  fillKindleWorkflow(station, frame);
}

function fillKindleWorkflow(station, frame) {
  const board = document.querySelector('#kindle-workflow-template').content.firstElementChild.cloneNode(true);
  const tabs = board.querySelector('.kindle-tabs');
  const chart = board.querySelector('.kindle-chart');
  const heading = board.querySelector('h3');
  const zoom = board.querySelector('.workflow-zoom');
  const image = frame.querySelector('img');
  const caption = frame.querySelector('figcaption');
  frame.className = 'kindle-export-shot';
  frame.querySelector('.detail-zoom').replaceWith(image);
  board.append(frame);
  const { trackImages } = createMediaStatus(frame);
  const piece = place(station, board, [206, 4, -1.4], [0, -125, -.7], { projected: true });
  bindLift(piece, zoom, '放大转换流程图', '放下转换流程图', true);

  const buttons = ['处理流程', ...exportShots.map(([title]) => title)].map((title, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    button.addEventListener('click', () => show(index));
    tabs.append(button);
    return button;
  });

  function show(index) {
    board.classList.toggle('show-export-shot', index !== 0);
    chart.hidden = index !== 0;
    frame.hidden = index === 0;
    const label = index ? '放大截图' : '放大转换流程图';
    const returnLabel = index ? '放下展示卡' : '放下转换流程图';
    Object.assign(piece.lift, { label, returnLabel });
    zoom.setAttribute('aria-label', liftedPiece === piece ? returnLabel : label);
    if (index) {
      const [title, url, summary] = exportShots[index - 1];
      heading.textContent = title;
      image.alt = title + ' · 应用截图';
      image.src = url;
      trackImages([image]);
      caption.textContent = summary;
    } else {
      heading.textContent = '漫画转换流程';
    }
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
    paperLayoutDirty = true;
    if (liftedPiece === piece) {
      measureLift(piece);
      poseLift(piece, liftProgress);
    }
    scheduleRedraw();
  }

  show(0);
}

function showPiece(piece, visible) {
  piece.object.visible = visible;
  if (piece.lift?.centerShot) piece.object.element.hidden = !visible;
  if (piece.physical) piece.physical.group.visible = visible;
}

function fillTranslation(station, tabs) {
  const comparison = createTranslationComparison();
  const editor = createEditorDeck();
  const displays = [[comparison, '原文与译文', '放大对比', '放下对比卡'],
    [editor, '编辑器功能', '放大编辑器截图', '放下编辑器卡']].filter(([display]) => display);
  tabs.hidden = displays.length === 1;
  tabs.setAttribute('aria-label', '漫画翻译演示');

  const views = displays.map(([display, title, zoom, close]) => {
    const piece = place(station, display.frame, [196, 8, -1.7], [0, -156, -.9], { projected: true });
    bindLift(piece, display.zoom, zoom, close, true);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    button.addEventListener('click', () => show(title));
    tabs.append(button);
    return { display, piece, title, button };
  });
  let selected;
  function show(title, prepare = true) {
    selected = views.find((view) => view.title === title);
    if (prepare) selected.display.prepare();
    for (const { piece, button } of views) {
      const visible = piece === selected.piece;
      showPiece(piece, visible);
      button.setAttribute('aria-pressed', String(visible));
    }
    paperLayoutDirty = true;
    if (prepare) {
      setActiveStation(focusStation);
      draw();
    }
  }
  show(views[0].title, false);
  station.prepare = () => selected.display.prepare();
}

const home = makeStation('desk', [0, 0]);
const turntable = home.props?.turntable;
bindMusicPlayer(document.querySelector('#music-player'), turntableTrigger, (state) => {
  turntable?.setState(state);
  if (turntable && cameraDistance && paperFrustum.intersectsBox(turntableArea)) scheduleRedraw();
});
place(home, document.querySelector('.brand'), [-422, 308, 4], [-50, 274, 3], { interactive: false });
place(home, document.querySelector('.cover'), [-310, -1, 3.2], [0, 136, 2.5]);
place(home, document.querySelector('.translation'), [269, 164, -5], [-86, -66, 4]);
place(home, document.querySelector('.upscale'), [252, 315, 3], [85, -67, -4]);
place(home, document.querySelector('.sources'), [134, -46, 4], [-88, -186, 4]);
place(home, document.querySelector('.shelves'), [388, -54, -5.5], [87, -190, -5.5]);
place(home, document.querySelector('.download'), [250, -231, 2.4], [-87, -293, 2]);
place(home, document.querySelector('.donate'), [296, -323, -3], [87, -292, -3]);
paintComic(document.querySelector('.comic'));

for (const [name, feature] of Object.entries(features)) fillDetails(name, feature);
const donate = makeStation('donate', [-2520, 1430], [-1525, 1450]);
const { letter, menu, payment } = createSupport();
letter.classList.add('detail-sheet');
menu.classList.add('detail-sheet');
donate.heading = letter.querySelector('h2');
const supportLetterZoom = document.createElement('button');
supportLetterZoom.type = 'button';
supportLetterZoom.className = 'lift-board support-letter-zoom';
supportLetterZoom.setAttribute('aria-label', '放大作者说明');
supportLetterZoom.setAttribute('aria-pressed', 'false');
supportLetterZoom.innerHTML = '<i class="magnifier" aria-hidden="true"></i>';
letter.append(supportLetterZoom);
const supportLetter = place(donate, letter, [-196, 27, 2.6], [0, 86, 1]);
bindLift(supportLetter, supportLetterZoom, '放大作者说明', '放下作者说明', true);
supportLetter.lift.lightenSurfaceWhenRaised = true;
const supportMenu = place(donate, menu, [326, -15, -3], [0, -249, -1.5]);
supportLetter.lift.hideWhileRaised = supportMenu;
document.body.append(payment);

const portal = createCabinetPortal(scene, camera, webgl, goTo, scheduleRedraw);
const cabinet = makeStation('cabinet', [cabinetSite.x, cabinetSite.y]);
cabinet.prepare = portal.prepare;
cabinet.leave = portal.leave;

const download = makeStation('download', [3150, 110], [2870, 110]);
const board = document.querySelector('#download-template').content.firstElementChild.cloneNode(true);
const liftButton = board.querySelector('.lift-board');
download.heading = board.querySelector('h2');
download.prepare = bindDesktopDownloads(board);
const clipboard = place(download, board, [0, 15, -2], [0, 16, -1.5]);
bindLift(clipboard, liftButton, '拿起记事板', '放下记事板');
const foreground = webgl && coffeeForeground(desk, webgl.renderer, download.props.foregroundCup, clipboard.physical, compact, lighting);

for (const piece of home.objects) {
  const badge = piece.object.element.querySelector('.card-arrow');
  if (!badge) continue;
  piece.arrow = directionIcon(badge);
  piece.destination = piece.object.element.hash.slice(1);
}
const backArrow = directionIcon(back.querySelector('.back-direction'));

function resize(render = true) {
  const width = desk.clientWidth;
  const height = desk.clientHeight;
  const pixelRatio = Math.min(devicePixelRatio, compact ? 1.5 : 1.6);
  if (!width || !height || (width === layoutWidth && height === layoutHeight && pixelRatio === layoutPixelRatio)) return;
  const portrait = width <= height;
  if (animation && portrait !== (layoutWidth <= layoutHeight)) {
    cancelAnimationFrame(animation);
    animation = 0;
    setActiveStation(focusStation);
    if (focusStation === 'cabinet') { cabinetAngle = 1; desk.inert = true; portal.show(); }
    else cabinetAngle = 0;
  }
  layoutWidth = width;
  layoutHeight = height;
  layoutPixelRatio = pixelRatio;
  paperLayoutDirty = true;
  camera.aspect = width / height;
  const designHeight = portrait ? 710 : 846;
  const designFov = MathUtils.degToRad(portrait ? 16 : 19);
  viewHeight = Math.max(designHeight, (portrait ? 379 : 1375) / camera.aspect);
  cameraDistance = designHeight / (2 * Math.tan(designFov / 2));
  camera.fov = MathUtils.radToDeg(2 * Math.atan(viewHeight / (2 * cameraDistance)));
  camera.updateProjectionMatrix();
  webgl?.renderer.setDrawingBufferSize(width, height, pixelRatio);
  css.setSize(width, height);
  clipToScreen.set(
    width / 2, 0, 0, width / 2,
    0, -height / 2, 0, height / 2,
    0, 0, 1, 0,
    0, 0, 0, 1,
  );
  lighting.resize(width, height, portrait);
  portal.resize(width, height);
  turntableTrigger.classList.toggle('is-wide', compact);

  const deskPosition = (x, y) => deskPoint(x, y, cameraDistance);

  dragMin.set(Infinity, Infinity);
  dragMax.set(-Infinity, -Infinity);
  for (const station of stations.values()) {
    const [x, y] = portrait ? station.portrait : station.desktop;
    station.center.set(x, y);
    // The standing cabinet has its own camera path, outside the tabletop.
    if (station !== cabinet) {
      dragMin.min(station.center);
      dragMax.max(station.center);
    }
    station.props?.arrange(portrait, deskPosition);
    for (const piece of station.objects) {
      const { object, desktop, portrait: mobile, physical } = piece;
      const [x, y, angle] = portrait ? mobile : desktop;
      const point = deskPosition(x, y);
      object.position.set(station.center.x + point.x, station.center.y + point.y, (physical?.height ?? 3) + .1);
      object.rotation.set(0, 0, MathUtils.degToRad(angle));
      // Correct some of the vertical compression so the printed UI stays legible.
      object.scale.set(point.perspective, .83 * point.perspective ** 2 / deskHeightFactor, 1);
      piece.restPosition = object.position.clone();
      piece.restRotation = object.rotation.z;
      piece.restScale = object.scale.clone();
      syncPaper(piece);
    }
  }
  const bounds = explorationView(viewHeight, camera.aspect, cameraDistance);
  dragHeight = bounds.height;
  // On a narrow screen keep part of the outermost card in reach at its edge.
  const sideMargin = Math.min(550, dragHeight * camera.aspect / 2);
  dragMin.set(Math.max(dragMin.x - sideMargin, -bounds.xLimit), Math.max(dragMin.y - 650, bounds.minY));
  dragMax.set(Math.min(dragMax.x + sideMargin, bounds.xLimit), Math.min(dragMax.y + 650, bounds.maxY));
  if (exploring) center.clamp(dragMin, dragMax);
  foreground?.updateBounds();
  if (turntable) {
    turntable.model.updateWorldMatrix(true, false);
    turntableArea.copy(turntableLocalBox).applyMatrix4(turntable.model.matrixWorld);
    // Include the open lid and its shadow under either desk light.
    const reach = 2 * turntableArea.max.z;
    turntableArea.expandByVector(new Vector3(reach, reach, 0));
  }
  if (liftedPiece) {
    measureLift(liftedPiece);
    poseLift(liftedPiece, liftProgress);
  }
  if (!animation && !exploring) center.copy(stations.get(focusStation).center);
  // Direction hints use the camera at each card's own resting viewpoint.
  for (const station of stations.values()) {
    aimCamera(station.center, cameraDistance);
    for (const piece of station.objects) {
      if (piece.arrow) pointArrow(piece.arrow, piece, station, stations.get(piece.destination));
    }
  }
  if (render) draw(0, introFrame ? Math.min(performance.now() - introStarted, dropDuration) : null);
}

function scheduleResize() {
  if (resizeFrame) return;
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0;
    resize();
  });
}

function aimCamera(at, distance, turn = 0) {
  // Turn while the lens is still looking down at the desk. Reach the aisle facing
  // the shelves, then lift the gaze and advance along the normal to the cabinet.
  const align = MathUtils.smoothstep(turn, .06, .48);
  const yaw = Math.PI / 2 * align;
  const pitch = elevation * (1 - MathUtils.smoothstep(turn, .44, .79));
  const deskFov = MathUtils.radToDeg(2*Math.atan((exploring ? dragHeight : viewHeight)/(2*cameraDistance)));
  const fov = MathUtils.lerp(deskFov, shelfFov, MathUtils.smoothstep(turn, .65, 1));
  if (camera.fov !== fov) { camera.fov=fov; camera.updateProjectionMatrix(); }
  const shot = cabinetShot(portal.width, camera.aspect);
  const x = at.x - shot.distance * turn;
  const y = at.y + MathUtils.lerp(-Math.cos(elevation)*distance, 0, align);
  const deskEye = MathUtils.lerp(distance*Math.sin(elevation), 145, MathUtils.smoothstep(turn,.10,.61));
  const z = MathUtils.lerp(deskEye, frontHeight, MathUtils.smoothstep(x,deskRightEdge,deskRightEdge+600)*turn);
  camera.up.set(0,0,1);
  camera.position.set(x,y,z);
  camera.lookAt(x + Math.sin(yaw)*Math.cos(pitch), y + Math.cos(yaw)*Math.cos(pitch), z - Math.sin(pitch));
  camera.updateMatrixWorld();
}

function setExploration(active) {
  if (active && (focusStation === 'cabinet' || cabinetAngle > 0)) return;
  if (active && animation) {
    cancelAnimationFrame(animation);
    animation = 0;
    setActiveStation(focusStation);
  }
  exploring = active;
  if (active) center.clamp(dragMin, dragMax);
  explorationPointer = null;
  desk.classList.toggle('exploring', active);
  updateExplorationToggle(active);
  if (!animation) draw();
  return true;
}

function updateExplorationToggle(active) {
  const label = active ? '前往最近的介绍页' : '开启自由探索模式';
  explorationToggle.setAttribute('aria-pressed', String(active));
  explorationToggle.setAttribute('aria-label', label);
  explorationToggle.title = label;
}

function activateExploration() {
  setExploration(true);
}

function closestIntroduction() {
  return ['kindle', 'translation', 'sources', 'shelves', 'upscale']
    .map((name) => stations.get(name))
    .reduce((nearest, station) => center.distanceToSquared(station.center) < center.distanceToSquared(nearest.center)
      ? station : nearest);
}

function finishExploration() {
  const nearest = closestIntroduction();
  setExploration(false);
  goTo(`#${nearest.name}`);
}

function scheduleRedraw() {
  if (!cameraDistance || redrawFrame || animation || introFrame || liftFrame) return;
  redrawFrame = requestAnimationFrame(() => {
    redrawFrame = 0;
    if (!animation && !introFrame && !liftFrame) draw();
  });
}

function placeTurntableTrigger() {
  turntableTrigger.hidden = !turntable || worldCanvas.hidden || (focusStation !== 'desk' && !exploring) || Boolean(animation);
  if (turntableTrigger.hidden) return;
  if (compact) {
    const model = turntable.model;
    model.updateWorldMatrix(true, false);
    let left = Infinity;
    let right = -Infinity;
    let top = Infinity;
    let bottom = -Infinity;
    for (const [index, corner] of turntableBounds.entries()) {
      corner.applyMatrix4(model.matrixWorld).project(camera);
      const x = (corner.x + 1) * layoutWidth / 2;
      const y = (1 - corner.y) * layoutHeight / 2;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
      corner.set(...turntableBoundsLocal[index]);
    }
    const padding = 10;
    left = Math.max(0, left - padding);
    right = Math.min(layoutWidth, right + padding);
    top = Math.max(0, top - padding);
    bottom = Math.min(layoutHeight, bottom + padding);
    turntableTrigger.hidden = right - left < 24 || bottom - top < 24;
    if (!turntableTrigger.hidden) {
      Object.assign(turntableTrigger.style, {
        left: left + 'px', top: top + 'px', width: (right - left) + 'px', height: (bottom - top) + 'px',
      });
    }
    return;
  }
  // The desktop target follows the visible record as the viewport changes.
  const platter = turntable.platter;
  platter.updateWorldMatrix(true, false);
  platter.getWorldPosition(recordCenter);
  recordCenter.project(camera);
  platter.getWorldPosition(recordEdge);
  recordEdge.x -= 124 * platter.matrixWorld.getMaxScaleOnAxis();
  recordEdge.project(camera);
  const x = (recordCenter.x + 1) * layoutWidth / 2;
  const y = (1 - recordCenter.y) * layoutHeight / 2;
  const radius = Math.max(24, (recordCenter.x - recordEdge.x) * layoutWidth / 2);
  const left = Math.max(0, x - radius);
  const right = Math.min(layoutWidth, x + radius);
  const top = Math.max(0, y - radius * .62);
  const bottom = Math.min(layoutHeight, y + radius * .62);
  turntableTrigger.hidden = right - left < 24 || bottom - top < 24;
  if (!turntableTrigger.hidden) {
    Object.assign(turntableTrigger.style, {
      left: left + 'px', top: top + 'px', width: (right - left) + 'px', height: (bottom - top) + 'px',
    });
  }
}

function cullPaper(active) {
  for (const station of stations.values()) {
    for (const { object, dimensions, projected } of station.objects) {
      if (projected) continue;
      let visibility = '';
      if (station !== active && dimensions) {
        paperBounds.center.copy(object.position);
        paperBounds.radius = Math.hypot(dimensions.x * object.scale.x, dimensions.y * object.scale.y) / 2 + 48;
        if (!paperFrustum.intersectsSphere(paperBounds)) visibility = 'hidden';
      }
      if (object.element.style.visibility !== visibility) object.element.style.visibility = visibility;
    }
  }
}

function projectFace(piece) {
  const { object, dimensions, station } = piece;
  // Use the same projection as the backing mesh and the window light.
  // A single matrix avoids flattening the nested CSS 3D transforms in WebKit.
  if (!dimensions || !object.visible) return;
  object.updateMatrixWorld();
  // Include a little margin for the card edges and shadows. Use the current pose,
  // so raised cards, landscape spreads and portrait layouts share the same test.
  faceBounds.max.set(dimensions.x / 2 + 12, dimensions.y / 2 + 12, 4);
  faceBounds.min.copy(faceBounds.max).negate();
  faceBounds.applyMatrix4(object.matrixWorld);
  const inView = paperFrustum.intersectsBox(faceBounds);
  if (piece.inView !== inView) {
    piece.inView = inView;
    object.element.classList.toggle('offscreen', !inView);
    if (exploring && !inView) station.leave?.();
  }
  if (!inView) return;
  if (exploring && !piece.explored) {
    station.prepare?.();
    piece.explored = true;
  }
  faceOrigin.makeScale(1, -1, 1).setPosition(-dimensions.x / 2, dimensions.y / 2, 0);
  const matrix = faceProjection.multiplyMatrices(clipToScreen, viewProjection)
    .multiply(object.matrixWorld).multiply(faceOrigin);
  const m = matrix.elements;
  const w = m[15];
  object.element.style.setProperty('--face-projection', `matrix3d(${[
    m[0] / w, m[1] / w, 0, m[3] / w,
    m[4] / w, m[5] / w, 0, m[7] / w,
    0, 0, 1, 0,
    m[12] / w, m[13] / w, 0, 1,
  ].join(',')})`);
}

function draw(lift = 0, elapsed = null) {
  if (focusStation === 'cabinet' && location.hash === '#shelves/demo/read' && !animation) return;
  if (elapsed !== null) poseFallingCards(elapsed);
  aimCamera(center, cameraDistance * (1 + lift), cabinetAngle);
  portal.nearby(center.x > 5650 || focusStation === 'cabinet');
  const active = stations.get(focusStation);
  if (active !== home) pointArrow(backArrow, null, active, home);
  css.render(paperScene, camera);
  if (paperLayoutDirty) {
    for (const station of stations.values()) {
      for (const piece of station.objects) {
        piece.physical?.resize();
        if ((compact || piece.lift?.centerShot) && piece.object.visible) {
          const { offsetWidth, offsetHeight } = piece.object.element;
          piece.dimensions ??= new Vector2();
          piece.dimensions.set(offsetWidth, offsetHeight);
        }
      }
    }
    paperLayoutDirty = false;
  }
  viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  paperFrustum.setFromProjectionMatrix(viewProjection);
  portal.project(clipToScreen,viewProjection,cabinetAngle,camera.position);
  if (compact) cullPaper(active);
  for (const piece of projectedFaces) projectFace(piece);
  if (worldCanvas && !worldCanvas.hidden) {
    const playing = turntable?.update(performance.now());
    webgl.draw(camera, center, Boolean(animation || playing || explorationPointer?.moved), Boolean(explorationPointer?.moved || (animation && (cabinetAngle > 0 || focusStation === 'cabinet'))), center.x > 6250 ? portal.rig : null);
    foreground.draw(camera, center, paperFrustum);
    if (playing && paperFrustum.intersectsBox(turntableArea)) scheduleRedraw();
  }
  placeTurntableTrigger();
  lighting.render(camera, liftProgress > 0 ? liftedPiece : null, cabinetAngle);
}

function poseFallingCards(elapsed) {
  home.objects.filter((piece) => piece.destination).forEach((piece, index) => {
    const { object, restPosition, restRotation } = piece;
    const { height, tilt, twist, drift } = cardFall(elapsed, index);
    const halfDepth = object.element.offsetHeight * object.scale.y / 2;
    const clearance = halfDepth * Math.abs(Math.sin(tilt));
    object.rotation.set(tilt, 0, restRotation + twist);
    object.position.copy(restPosition);
    object.position.z += height + clearance;
    object.position.x += drift;
    syncPaper(piece);
  });
}

function bindLift(piece, button, label, returnLabel, centerShot = false) {
  piece.lift = { button, label, returnLabel, centerShot };
  const { object } = piece;
  const element = object.element;
  element.classList.add('liftable');
  button.addEventListener('click', () => setLift(piece, button.getAttribute('aria-pressed') !== 'true'));
  element.addEventListener('click', (event) => {
    if (event.target.closest('a, button, input, video, select, label, option')) return;
    if (button.getAttribute('aria-pressed') === 'true') return;
    setLift(piece, true);
    button.focus({ preventScroll: true });
  });
}

function measureLift(piece) {
  const { object, restPosition, station, lift } = piece;
  const { offsetWidth: width, offsetHeight: height } = object.element;
  lift.width = width;
  lift.height = height;
  const z = restPosition.z + (lift.centerShot ? 395 : 300);
  const depth = 1 - z / (cameraDistance * deskHeightFactor);
  const size = Math.min(
    lift.centerShot ? 1.65 : 1.23,
    viewHeight * camera.aspect * depth * (lift.centerShot ? .96 : .91) / width,
    viewHeight * depth * (lift.centerShot ? .84 : .80) / height,
  );
  const riseTowardCamera = (lift.centerShot ? z : 300) * deskDepthFactor / deskHeightFactor;
  const x = lift.centerShot ? station.center.x : restPosition.x;
  const y = lift.centerShot ? station.center.y : restPosition.y;
  const screenOffset = lift.centerShot ? viewHeight * depth * .028 / deskHeightFactor : 0;
  lift.position = new Vector3(x, y - riseTowardCamera - screenOffset, z);
  lift.scale = new Vector3(size, size, 1);
}

function poseLift(piece, progress) {
  const { object, restPosition, restRotation, restScale, lift } = piece;
  object.position.lerpVectors(restPosition, lift.position, progress);
  object.rotation.set((Math.PI / 2 - elevation) * progress, 0, restRotation * (1 - progress));
  object.scale.lerpVectors(restScale, lift.scale, progress);
  syncPaper(piece);
}

function setLift(piece, raised, immediate = false) {
  cancelAnimationFrame(liftFrame);
  const { button, label, returnLabel } = piece.lift;
  const element = piece.object.element;
  if (piece.lift.lightenSurfaceWhenRaised && piece.physical?.surface) {
    piece.physical.surface.material[0].emissiveIntensity = raised ? .38 : .18;
  }
  button.setAttribute('aria-pressed', String(raised));
  button.setAttribute('aria-label', raised ? returnLabel : label);
  if (raised) {
    element.classList.add('raised');
    liftedPiece = piece;
    if (piece.lift.hideWhileRaised) setPieceVisible(piece.lift.hideWhileRaised, false);
    measureLift(piece);
    setActiveStation(focusStation);
  }
  const start = liftProgress;
  const target = Number(raised);
  const started = performance.now();
  function move(now) {
    const time = immediate || reducedMotion.matches ? 1 : Math.min((now - started) / 510, 1);
    liftProgress = MathUtils.lerp(start, target, time ** 2 * (3 - 2 * time));
    poseLift(piece, liftProgress);
    if (time === 1 && !raised) {
      element.classList.remove('raised');
      element.style.removeProperty('--shot-exposure');
      liftedPiece = null;
      if (piece.lift.hideWhileRaised) setPieceVisible(piece.lift.hideWhileRaised, true);
      if (!animation) setActiveStation(focusStation);
    }
    if (!animation) draw();
    liftFrame = time === 1 ? 0 : requestAnimationFrame(move);
  }
  move(started);
}

function setPieceVisible(piece, visible) {
  piece.object.visible = visible;
  if (piece.physical) piece.physical.group.visible = visible;
}

function closeLift() {
  const { button } = liftedPiece.lift;
  setLift(liftedPiece, false);
  button.focus({ preventScroll: true });
}

function startIntro() {
  introStarted = performance.now();
  function fall(now) {
    const elapsed = Math.min(now - introStarted, dropDuration);
    draw(0, elapsed);
    introFrame = elapsed === dropDuration ? 0 : requestAnimationFrame(fall);
  }
  fall(introStarted);
}

function setActiveStation(name) {
  for (const [key, station] of stations) {
    for (const piece of station.objects) {
      const { object, interactive } = piece;
      const behindShot = liftedPiece?.lift.centerShot && liftedPiece.station === station && liftedPiece !== piece;
      const inert = !interactive || !object.visible || key !== name || behindShot;
      object.element.inert = inert;
      object.element.setAttribute('aria-hidden', String(inert));
    }
  }
}

function navigate(name, immediate = false) {
  const previous = focusStation;
  const station = stations.get(name);
  const start = center.clone();
  const initialAngle = cabinetAngle;
  const finalAngle = Number(station === cabinet);
  if (!immediate && name === previous && center.distanceToSquared(station.center) < 1) return;
  if (exploring) setExploration(false);
  if (introFrame) {
    cancelAnimationFrame(introFrame);
    introFrame = 0;
    poseFallingCards(dropDuration);
  }
  focusStation = name;
  cancelAnimationFrame(animation);
  if (liftedPiece) setLift(liftedPiece, false, immediate);
  setActiveStation(immediate || reducedMotion.matches ? name : null);
  back.hidden = name === 'desk' || name === 'cabinet' || previous === 'cabinet';
  desk.classList.toggle('visiting-cabinet',name === 'cabinet');
  desk.classList.remove('cabinet-loading');

  function arrive() {
    animation = 0;
    cabinetAngle = finalAngle;
    center.copy(station.center);
    back.hidden = name === 'desk' || name === 'cabinet';
    setActiveStation(name);
    draw();
    if (station === cabinet) { desk.inert = true; portal.show(); return; }
    portal.dispose();
    if (previous === 'cabinet' && name === 'shelves') {
      document.querySelector('.visit-cabinet').focus({preventScroll:true});
      return;
    }
    if (immediate) return;
    if (name === 'desk') returnLink?.focus({ preventScroll: true });
    else station.heading.focus({ preventScroll: true });
  }

  if (immediate || reducedMotion.matches) {
    arrive();
    return;
  }
  const started = performance.now();
  const waitUntil = started + 3600;
  const cabinetMove = station === cabinet || previous === 'cabinet';
  const duration = cabinetMove ? (compact ? 1250 : 1450) : compact ? 550 : 850;
  let previousFrame, travel = 0;
  function move(now) {
    // Hold the introductory card during a cold load instead of braking halfway through the shot.
    if (station === cabinet && !portal.painted && now < waitUntil) {
      desk.classList.add('cabinet-loading');
      animation=requestAnimationFrame(move);
      return;
    }
    desk.classList.remove('cabinet-loading');
    // Start on the first drawable frame. A cold texture upload or a tab switch
    // can delay a callback; avoid skipping the whole turn when it resumes.
    if (cabinetMove && previousFrame !== undefined) travel += Math.min(now - previousFrame, 64);
    previousFrame = now;
    const time = Math.min((cabinetMove ? travel : now - started) / duration, 1);
    const eased = time * time * (3 - 2 * time);
    if (time === 1) {
      arrive();
      return;
    }
    center.lerpVectors(start, station.center, eased);
    cabinetAngle = MathUtils.lerp(initialAngle, finalAngle, eased);
    draw(cabinetMove ? 0 : Math.sin(time * Math.PI) * .105);
    animation = requestAnimationFrame(move);
  }
  animation = requestAnimationFrame(move);
}

function readRoute() {
  if (/^#shelves\/demo(?:\/read)?$/.test(location.hash)) return 'cabinet';
  const [name] = location.hash.slice(1).split('/');
  return stations.has(name) ? name : 'desk';
}

let lastHash;
function syncRoute(immediate = false) {
  lastHash = location.hash;
  const route = readRoute();
  if (focusStation === 'cabinet' && route !== focusStation) desk.inert = false;
  if (route !== focusStation) stations.get(focusStation).leave?.();
  if (!immediate && route === 'desk' && focusStation !== 'desk') {
    mascots.reveal();
  }
  if (!immediate && route !== 'desk' && focusStation === 'desk') mascots.stage();
  stations.get(route).prepare?.();
  navigate(route, immediate);
}

function goTo(hash) {
  if (location.hash !== hash) {
    const returning = (location.hash === '#shelves/demo/read' && hash === '#shelves/demo') ||
      (location.hash === '#shelves/demo' && hash === '#shelves');
    if (returning && history.state?.deskFrom === hash) { history.back(); return; }
    const state = {deskFrom: location.hash};
    if (returning) history.replaceState(state, '', hash);
    else history.pushState(state, '', hash);
  }
  syncRoute();
}

// Consume the click generated at the end of a drag before a card can lift.
desk.addEventListener('click', (event) => {
  if (suppressExplorationClick) {
    event.preventDefault();
    event.stopPropagation();
    suppressExplorationClick = false;
  }
}, true);

desk.addEventListener('click', (event) => {
  if (liftedPiece && !liftedPiece.object.element.contains(event.target) && !back.contains(event.target)) {
    event.preventDefault();
    closeLift();
    return;
  }
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link || !stations.has(link.hash.slice(1))) return;
  event.preventDefault();
  if (link.classList.contains('card')) returnLink = link;
  goTo(link.hash);
});

explorationToggle.addEventListener('click', () => {
  if (exploring) {
    finishExploration();
    return;
  }
  activateExploration();
});

desk.addEventListener('pointerdown', (event) => {
  if (!exploring || !event.isPrimary || event.button !== 0 ||
      event.target.closest('button, input, select, textarea, video, audio, [role="slider"]')) return;
  explorationPointer = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    lastX: event.clientX,
    lastY: event.clientY,
    moved: false,
  };
});

window.addEventListener('pointermove', (event) => {
  if (!explorationPointer || event.pointerId !== explorationPointer.id) return;
  const deltaX = event.clientX - explorationPointer.lastX;
  const deltaY = event.clientY - explorationPointer.lastY;
  if (!explorationPointer.moved && Math.hypot(event.clientX - explorationPointer.x, event.clientY - explorationPointer.y) < 6) return;
  explorationPointer.moved = true;
  explorationPointer.lastX = event.clientX;
  explorationPointer.lastY = event.clientY;
  const worldPerPixel = dragHeight / layoutHeight;
  center.x = MathUtils.clamp(center.x - deltaX * worldPerPixel, dragMin.x, dragMax.x);
  center.y = MathUtils.clamp(center.y + deltaY * worldPerPixel, dragMin.y, dragMax.y);
  scheduleRedraw();
  event.preventDefault();
}, { passive: false });

function finishExplorationPointer(event) {
  if (!explorationPointer || event.pointerId !== explorationPointer.id) return;
  const moved = explorationPointer.moved;
  explorationPointer = null;
  if (moved) {
    scheduleRedraw();
    suppressExplorationClick = true;
    setTimeout(() => { suppressExplorationClick = false; }, 0);
  }
}

window.addEventListener('pointerup', finishExplorationPointer);
window.addEventListener('pointercancel', finishExplorationPointer);

function followHistory() {
  if (desk.getAttribute('aria-busy') !== 'true' && location.hash !== lastHash) syncRoute();
}

window.addEventListener('popstate', followHistory);
window.addEventListener('hashchange', followHistory);
new ResizeObserver(scheduleResize).observe(desk);
window.addEventListener('resize', scheduleResize);
window.addEventListener('desklightchange', scheduleRedraw);
worldCanvas?.addEventListener('webglcontextlost', () => {
  worldCanvas.hidden = true;
  portal.sync();
  turntableTrigger.hidden = true;
  desk.classList.replace('rendered-paper', 'desk-fallback');
});
reducedMotion.addEventListener('change', scheduleRedraw);
worldCanvas?.addEventListener('webglcontextrestored', () => {
  worldCanvas.hidden = false;
  portal.sync();
  desk.classList.replace('desk-fallback', 'rendered-paper');
  scheduleRedraw();
});
window.addEventListener('keydown', (event) => {
  if (desk.inert || document.querySelector('dialog[open]') || payment.open || document.fullscreenElement || event.key !== 'Escape') return;
  if (exploring) {
    finishExploration();
  } else if (liftedPiece) {
    closeLift();
  } else if (focusStation !== 'desk') {
    goTo('#desk');
  }
});

async function openDesk() {
  const progress = document.querySelector('#desk-progress');
  if (webgl) desk.classList.add('rendered-paper');
  resize(false);
  if (readRoute() === 'desk') {
    progress.max = 2;
    progress.value = 1;
    let timeout;
    await Promise.race([
      initialMascot.decode().catch(() => {}),
      new Promise((resolve) => { timeout = setTimeout(resolve, 900); }),
    ]);
    clearTimeout(timeout);
    progress.value = 2;
  }
  syncRoute(true);
  if (focusStation === 'desk' && !reducedMotion.matches) startIntro();
  desk.inert = focusStation === 'cabinet';
  desk.setAttribute('aria-busy', 'false');
  document.querySelector('#desk-loader').hidden = true;
  setTimeout(mascots.preload, introFrame ? dropDuration : 0);
  if (focusStation === 'desk') setTimeout(preloadShelfFinishes, introFrame ? dropDuration + 150 : 150);
}

openDesk();
