import { Vector3 } from 'three';

export const windowSun = new Vector3(-790, 1680, 1380);

export function createWindowLight(parent) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  parent.append(canvas);
  const context = canvas.getContext('2d');
  const point = new Vector3();
  const normal = new Vector3();
  const sunDirection = windowSun.clone().normalize();
  let narrow, width, height;

  function resize(nextWidth, nextHeight, portrait) {
    width = canvas.width = Math.ceil(nextWidth / 2);
    height = canvas.height = Math.ceil(nextHeight / 2);
    narrow = portrait;
  }

  function render(camera, lifted) {
    context.clearRect(0, 0, width, height);
    function vertex(index) {
      point.project(camera);
      const x = (point.x + 1) * width / 2;
      const y = (1 - point.y) * height / 2;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }

    function raisedOutline() {
      const { object, lift } = lifted;
      const x = lift.width / 2;
      const y = lift.height / 2;
      [[-x, -y], [x, -y], [x, y], [-x, y]].forEach(([u, v], index) => {
        point.set(u, v, 0).applyMatrix4(object.matrixWorld);
        vertex(index);
      });
      context.closePath();
    }

    let incidence = 0;
    if (lifted) {
      normal.set(0, 0, 1).applyQuaternion(lifted.object.quaternion);
      incidence = normal.dot(sunDirection);
      const exposure = .93 + .07 * Math.max(0, incidence / sunDirection.z);
      lifted.object.element.style.setProperty('--shot-exposure', exposure);
    }
    let onRaisedSurface = false;
    function windowBand(start, end, near, far, slant) {
      const corners = [[start, near], [end, near], [end, far], [start, far]];
      corners.forEach(([x, y], index) => {
        point.set(x - y * slant, y, 5);
        if (onRaisedSurface) {
          const distance = (normal.dot(lifted.object.position) - normal.dot(point)) / incidence;
          point.addScaledVector(sunDirection, distance);
        }
        vertex(index);
      });
      context.closePath();
    }

    // Draw the footprint of the window in desk coordinates so it stays
    // anchored while the camera travels and continues over the paper UI.
    const spacing = narrow ? 650 : 1200;
    const offset = narrow ? 90 : 260;
    const start = Math.floor((camera.position.x - 3300) / spacing) * spacing + offset;
    const end = camera.position.x + 3600;
    const angle = .62;
    const windowFront = -430;
    const windowBack = 3100;
    function paintWindow() {
      context.beginPath();
      for (let pane = start; pane < end; pane += spacing) {
        windowBand(pane + 42, pane + spacing - 26, windowFront, windowBack, angle);
      }
      context.filter = narrow ? 'blur(5.5px)' : 'blur(9px)';
      context.fillStyle = '#fff3bd77';
      context.fill();

      context.beginPath();
      for (let pane = start; pane < end; pane += spacing) {
        windowBand(pane - 16, pane + 29, windowFront, windowBack, angle);
      }
      windowBand(start - spacing, end + spacing, 430, 472, angle);
      context.filter = narrow ? 'blur(3px)' : 'blur(5px)';
      context.fillStyle = '#492b5462';
      context.fill();
      context.filter = 'none';
    }

    if (!lifted) {
      paintWindow();
      return;
    }
    // A lifted card occludes the desk's shadow pattern. Only light arriving
    // on the printed side can project that pattern onto the card itself.
    context.save();
    context.beginPath();
    context.rect(0, 0, width, height);
    raisedOutline();
    context.clip('evenodd');
    paintWindow();
    context.restore();
    if (incidence > .18) {
      context.save();
      context.beginPath();
      raisedOutline();
      context.clip();
      onRaisedSurface = true;
      context.globalAlpha = Math.min(1, (incidence - .18) / .26);
      paintWindow();
      context.restore();
    }
  }
  return { resize, render };
}
