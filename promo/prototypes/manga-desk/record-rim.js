import { Box3, Matrix4, Vector3 } from 'three';

// Keep the entire contour in player coordinates. Rotation of the record itself
// does not change its outline, even during continuous playback.
function recordRim({ model, vinyl }) {
  vinyl.updateWorldMatrix(true, false);
  const local = model.matrixWorld.clone().invert().multiply(vinyl.matrixWorld);
  // CylinderGeometry starts with the top ring, followed by a duplicate seam.
  const { attributes, parameters } = vinyl.geometry;
  return Array.from({ length: parameters.radialSegments }, (_, i) =>
    new Vector3().fromBufferAttribute(attributes.position, i).applyMatrix4(local));
}

export function createRecordTarget(button, turntable, touchBounds) {
  const path = button.querySelector('.record-rim');
  const rim = recordRim(turntable);
  const points = rim.map(() => new Vector3());
  const bounds = new Box3();
  const matrix = new Matrix4();
  const last = new Matrix4();
  const corner = new Vector3();
  let visible = false;

  return (screen, view, width, height) => {
    matrix.multiplyMatrices(screen, view).multiply(turntable.model.matrixWorld);
    if (matrix.equals(last)) {
      if (visible && button.hidden) button.hidden = false;
      return;
    }
    last.copy(matrix);
    points.forEach((point, i) => point.copy(rim[i]).applyMatrix4(matrix));
    bounds.setFromPoints(points);
    // Touch screens keep the larger hit area around the whole machine.
    if (touchBounds) {
      for (const p of touchBounds) bounds.expandByPoint(corner.copy(p).applyMatrix4(matrix));
      bounds.expandByScalar(10);
    }
    const left = Math.max(0, bounds.min.x);
    const top = Math.max(0, bounds.min.y);
    const w = Math.min(width, bounds.max.x) - left;
    const h = Math.min(height, bounds.max.y) - top;
    visible = w >= 24 && h >= 24;
    button.hidden = !visible;
    if (!visible) return;
    Object.assign(button.style, {
      left: left + 'px', top: top + 'px', width: w + 'px', height: h + 'px',
    });
    // Clip only the hit box. Let the viewport clip the projected SVG path.
    const outline = points.map(p => `${(p.x - left).toFixed(2)},${(p.y - top).toFixed(2)}`);
    path.setAttribute('d', 'M' + outline.join('L') + 'Z');
    button.classList.toggle('has-rim', points.some(p => p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height));
  };
}
