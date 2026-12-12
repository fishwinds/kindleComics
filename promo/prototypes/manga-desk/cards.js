import {
  CanvasTexture, ExtrudeGeometry, Group, Mesh, MeshLambertMaterial, MeshPhongMaterial, RepeatWrapping, Shape,
} from 'three';
import { createClipboardDetails } from './clipboard-model.js';

function paperGrain() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  const image = context.createImageData(canvas.width, canvas.height);
  let seed = 82;
  for (let index = 0; index < image.data.length; index += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const shade = 107 + (seed >>> 26);
    image.data.set([shade, shade, shade, 255], index);
  }
  context.putImageData(image, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}

function roundedPaper(width, height, radius) {
  const left = -width / 2;
  const right = width / 2;
  const bottom = -height / 2;
  const top = height / 2;
  const outline = new Shape();
  outline.moveTo(left + radius, bottom);
  outline.lineTo(right - radius, bottom);
  outline.quadraticCurveTo(right, bottom, right, bottom + radius);
  outline.lineTo(right, top - radius);
  outline.quadraticCurveTo(right, top, right - radius, top);
  outline.lineTo(left + radius, top);
  outline.quadraticCurveTo(left, top, left, top - radius);
  outline.lineTo(left, bottom + radius);
  outline.quadraticCurveTo(left, bottom, left + radius, bottom);
  return outline;
}

function createPaperCard(element, grain) {
  const group = new Group();
  const cover = element.classList.contains('cover');
  const details = element.classList.contains('clipboard') ? createClipboardDetails(roundedPaper) : null;
  const thickness = cover ? 16 : element.classList.contains('detail-frame') ? 13 : 11;
  const paper = new MeshPhongMaterial({
    emissiveIntensity: .18,
    shininess: 23,
    specular: 0x383635,
    bumpMap: grain,
    bumpScale: .22,
  });
  const board = new MeshLambertMaterial();
  const veneer = new MeshLambertMaterial();
  const stock = new MeshLambertMaterial();
  let lastWidth, lastHeight;
  let surface;

  function resize() {
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    if (!width || !height || (width === lastWidth && height === lastHeight)) return;
    const computed = getComputedStyle(element);
    const color = computed.getPropertyValue('--surface').trim();
    const edge = computed.getPropertyValue('--edge').trim();
    paper.color.set(color);
    paper.emissive.set(color);
    board.color.set(cover ? 0xe6c08b : edge);
    veneer.color.set(cover ? 0xffe8bb : color);
    stock.color.set(cover ? 0xf6ddb2 : color);
    lastWidth = width;
    lastHeight = height;
    for (const mesh of [...group.children]) {
      if (mesh === details?.group) continue;
      mesh.geometry.dispose();
      group.remove(mesh);
    }

    const radius = parseFloat(computed.borderTopRightRadius);
    function layer(inset, bevel, depth, z, materials) {
      const shape = roundedPaper(width - 2 * inset, height - 2 * inset, radius - inset);
      const geometry = new ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 3,
        curveSegments: 9,
      });
      const uv = geometry.getAttribute('uv');
      for (let index = 0; index < uv.count; index++) {
        uv.setXY(index, uv.getX(index) / 123, uv.getY(index) / 123);
      }
      const mesh = new Mesh(geometry, materials);
      mesh.position.z = z;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }

    layer(2.65, 1.45, thickness - 7, 1.5, [board, board]);
    layer(2, .5, 2.5, thickness - 5.1, [stock, stock]);
    surface = layer(1.6, 1.6, 1.5, thickness - 3.1, [paper, veneer]);
    if (details) {
      details.resize(width, height, thickness);
      group.add(details.group);
    }
  }

  return { group, height: thickness, resize, get surface() { return surface; } };
}

export function createPaperStock() {
  const grain = paperGrain();
  return (element) => createPaperCard(element, grain);
}
