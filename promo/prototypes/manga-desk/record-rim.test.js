import test from 'node:test';
import assert from 'node:assert/strict';
import { CylinderGeometry, Group, Matrix4, Mesh, PerspectiveCamera, Vector3 } from 'three';
import { createRecordTarget } from './record-rim.js';

test('clipping and touch padding never distort the projected vinyl rim', () => {
  const model = new Group();
  const platter = new Group();
  const vinyl = new Mesh(new CylinderGeometry(143, 143, 3.8, 96));
  vinyl.rotation.x = Math.PI / 2;
  vinyl.position.z = 6.2;
  platter.position.set(-68, -9, 74);
  model.add(platter);
  platter.add(vinyl);
  model.rotation.z = -.12;
  const camera = new PerspectiveCamera(32, 1.5, 10, 5000);
  camera.position.set(0, -900, 810);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const view = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  const screen = new Matrix4().makeScale(600, -400, 1).setPosition(600, 400, 0);
  const touch = [new Vector3(-280, -210, 0), new Vector3(280, 210, 460)];
  for (const padding of [null, touch]) {
    let path;
    const button = {
      style: {}, classList: { toggle() {} },
      querySelector: () => ({ setAttribute: (_, d) => { path = d; } }),
    };
    const place = createRecordTarget(button, { model, vinyl }, padding);
    for (const [x, y] of [[0, 0], [650, 600]]) {
      model.position.set(x, y, 0);
      model.updateMatrixWorld();
      place(screen, view, 1200, 800);
      assert.equal(button.hidden, false);
      const points = path.slice(1, -1).split('L').map(s => s.split(',').map(Number));
      assert.equal(points.length, 96);
      if (y) assert.ok(points.some(([, dy]) => dy < 0), 'the path must extend past the viewport');
      for (const [i, [dx, dy]] of points.entries()) {
        const v = new Vector3().fromBufferAttribute(vinyl.geometry.attributes.position, i)
          .applyMatrix4(vinyl.matrixWorld).project(camera);
        assert.ok(Math.abs(dx + parseFloat(button.style.left) - 600 * (1 + v.x)) < .01);
        assert.ok(Math.abs(dy + parseFloat(button.style.top) - 400 * (1 - v.y)) < .01);
      }
    }
  }
});
