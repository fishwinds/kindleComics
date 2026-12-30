import assert from 'node:assert/strict';
import test from 'node:test';
import { PerspectiveCamera, Plane, Raycaster, Vector3 } from 'three';
import { deskDepth, deskFront, deskRightEdge, elevation, explorationView } from './desk-geometry.js';

test('even the far corners of the oblique camera stay on the wood at every pan limit', () => {
  const table = new Plane(new Vector3(0, 0, 1), 0);
  const ray = new Raycaster();
  for (const aspect of [390 / 844, 844 / 390, 1, 1.01, 1.6, 32 / 9, 8, 18, .09]) {
    const portrait = aspect <= 1;
    const designHeight = portrait ? 710 : 846;
    const distance = designHeight / (2 * Math.tan((portrait ? 16 : 19) * Math.PI / 360));
    const height = Math.max(designHeight, (portrait ? 379 : 1375) / aspect);
    const view = explorationView(height, aspect, distance);
    assert.ok(view.minY <= view.maxY && view.xLimit >= 0);
    if (aspect >= .3 && aspect <= 8) assert.equal(view.height, height);
    const fov = 360 / Math.PI * Math.atan(view.height / (2 * distance));
    const camera = new PerspectiveCamera(fov, aspect, 10, 16000);
    camera.up.set(0, 0, 1);
    for (const x of [-view.xLimit, view.xLimit]) {
      for (const y of [view.minY, view.maxY]) {
        camera.position.set(x, y - distance * Math.cos(elevation), distance * Math.sin(elevation));
        camera.lookAt(x, y, 0);
        camera.updateMatrixWorld();
        for (const u of [-1, 1]) {
          for (const v of [-1, 1]) {
            ray.setFromCamera({ x: u, y: v }, camera);
            const hit = ray.ray.intersectPlane(table, new Vector3());
            assert.ok(hit && Math.abs(hit.x) < deskRightEdge, 'side edge at aspect ' + aspect);
            assert.ok(hit.y > deskFront && hit.y < deskFront + deskDepth, 'front/back at aspect ' + aspect);
          }
        }
      }
    }
  }
});
