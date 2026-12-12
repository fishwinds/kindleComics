import {
  CanvasTexture, CylinderGeometry, EquirectangularReflectionMapping, ExtrudeGeometry, Group, Mesh, MeshPhysicalMaterial,
  ShapeGeometry, SRGBColorSpace,
} from 'three';

function windowReflection() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const context = canvas.getContext('2d');
  const image = context.createImageData(canvas.width, canvas.height);
  for (let y = 0; y < canvas.height; y++) {
    const latitude = (.5 - (y + .5) / canvas.height) * Math.PI;
    for (let x = 0; x < canvas.width; x++) {
      const longitude = ((x + .5) / canvas.width - .5) * 2 * Math.PI;
      const east = Math.cos(latitude) * Math.cos(longitude);
      const far = Math.sin(latitude);
      const up = Math.cos(latitude) * Math.sin(longitude);
      const window = Math.max(0, -.34 * east + .73 * far + .59 * up) ** 10;
      const room = Math.max(0, up) * .45 + Math.max(0, -.68 * far + .72 * up) ** 3 * .32;
      const light = 62 + 98 * room + 144 * window;
      const offset = (y * canvas.width + x) * 4;
      image.data.set([light + 5 * window, light, light - 9 * window, 255], offset);
    }
  }
  context.putImageData(image, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.mapping = EquirectangularReflectionMapping;
  return texture;
}

function notePaper(width, height, margin) {
  const canvas = document.createElement('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  const context = canvas.getContext('2d');
  context.scale(2, 2);
  context.fillStyle = '#fff6e4';
  context.fillRect(0, 0, width, height);
  context.fillStyle = '#d3dce2';
  for (let y = height - 25; y > 0; y -= 25) context.fillRect(0, y, width, .85);
  context.fillStyle = '#efc3b4';
  context.fillRect(margin, 0, 1.3, height);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export function createClipboardDetails(roundedRectangle) {
  const group = new Group();
  const brushedSteel = new MeshPhysicalMaterial({
    color: 0xc2bfc0, metalness: .67, roughness: .33,
    envMap: windowReflection(), envMapIntensity: 1.05,
  });
  const hingeSteel = new MeshPhysicalMaterial({ color: 0x5d6063, metalness: .39, roughness: .40 });
  const fastener = brushedSteel.clone();
  fastener.color.set(0xe0dcdb);
  const paper = new MeshPhysicalMaterial({
    color: 0xe3ded8, roughness: .91, emissive: 0xffffff, emissiveIntensity: .50,
  });

  function add(geometry, material, x, y, z) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  function resize(width, height, thickness) {
    for (const mesh of group.children) mesh.geometry.dispose();
    group.clear();
    paper.map?.dispose();
    const compact = width < 400;
    const inset = compact ? 12 : 23;
    const trim = compact ? 38 : 46;
    const paperWidth = width - 2 * inset;
    const paperHeight = height - trim;
    const sheet = new ShapeGeometry(roundedRectangle(paperWidth, paperHeight, 4));
    const uv = sheet.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / paperWidth + .5, uv.getY(i) / paperHeight + .5);
    paper.map = notePaper(paperWidth, paperHeight, compact ? 9 : 24);
    paper.emissiveMap = paper.map;
    paper.needsUpdate = true;
    const sheetMesh = add(sheet, paper, 0, compact ? -5 : -4, thickness + .35);
    sheetMesh.castShadow = false;

    const clipWidth = Math.round(width * .215);
    const clipHeight = compact ? 28 : 33;
    const endY = height / 2 - clipHeight / 2 - (compact ? 2 : 5);
    const plate = new ExtrudeGeometry(roundedRectangle(clipWidth, clipHeight, 6), {
      depth: 2.3, bevelSize: 1.5, bevelThickness: 1.1, bevelSegments: 3,
    });
    const plateMesh = add(plate, brushedSteel, 0, endY - 2, thickness + 4.8);
    plateMesh.rotation.x = .19;
    const hinge = add(new CylinderGeometry(3.9, 3.9, clipWidth * .94, 24), hingeSteel,
      0, endY + clipHeight / 2 - 2, thickness + 4.4);
    hinge.rotation.z = Math.PI / 2;
    const lip = add(new CylinderGeometry(1.45, 1.45, clipWidth * .91, 16), brushedSteel,
      0, endY - clipHeight / 2 - 1.5, thickness + 3.6);
    lip.rotation.z = Math.PI / 2;
    for (const side of [-1, 1]) {
      const rivet = add(new CylinderGeometry(2.8, 3.25, 1.45, 24), fastener,
        side * clipWidth * .36, endY + 3.2, thickness + 9);
      rivet.rotation.x = Math.PI / 2 + .19;
    }
  }

  return { group, resize };
}
