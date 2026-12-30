import { DirectionalLight, Group, HemisphereLight, PointLight, SpotLight, Vector3 } from 'three';

import {lampPower} from './room-light.js';

const windowSun = new Vector3(-790, 1680, 1380);

export function createDeskLighting(parent, compact) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  parent.append(canvas);
  const context = canvas.getContext('2d');
  const point = new Vector3();
  const normal = new Vector3();
  const sunDirection = windowSun.clone().normalize();
  let narrow, width, height;

  function isNight() {
    return document.documentElement.dataset.light === 'night';
  }

  // Use the same light positions for the desk and the cup drawn above the HTML clipboard.
  function attach(scene, shadowSize) {
    const daylight = new Group();
    const sunlight = new DirectionalLight(0xffe3ae, 2.05);
    Object.assign(sunlight.shadow.camera, compact
      ? { left: -950, right: 950, top: 1250, bottom: -1250, near: 100, far: 4200 }
      : { left: -1560, right: 1560, top: 1560, bottom: -1560, near: .5, far: 4700 });
    const sky = new HemisphereLight(0xfff4e3, 0x936a86, 1.65);
    daylight.add(sunlight, sunlight.target, sky);

    const night = new Group();
    // A broad reading light. The soft cone controls falloff across the cards.
    const lamp = new SpotLight(0xffc18a, 2.12, 0, .63, .69, 0);
    Object.assign(lamp.shadow.camera, { near: 150, far: 3200 });
    const moon = new DirectionalLight(0x739eff, .58);
    const room = new HemisphereLight(0x6b84dc, 0x806499, .5);
    room.position.set(0, 0, 1);
    const practical=new PointLight(0xffce9f,0,0,2);
    night.add(lamp,lamp.target,moon,room,practical);
    scene.add(daylight, night);

    // Only the active group's key light renders a shadow map.
    for (const light of [sunlight, lamp]) {
      light.castShadow = true;
      light.shadow.mapSize.set(shadowSize, shadowSize);
      light.shadow.radius = compact ? 2.2 : 3.6;
      light.shadow.bias = compact ? -.00008 : -.00014;
      light.shadow.normalBias = compact ? .85 : 1.4;
      light.shadow.camera.updateProjectionMatrix();
    }

    return (center, rig) => {
      const mix = rig ? Math.max(0, Math.min(1,(center.x-6250)/2300)) : 0;
      night.visible = isNight();
      daylight.visible = !night.visible;
      if (daylight.visible) {
        sunlight.intensity=2.05-.80*mix;
        sky.intensity=1.65+.50*mix;
        sunlight.shadow.radius=(compact?2.2:3.6)+mix*(compact?3:6);
        sunlight.target.position.set(center.x, center.y, 0);
        sunlight.position.copy(sunlight.target.position).add(windowSun);
        sky.position.set(0,1-mix,mix);
        if (mix) {
          sunlight.target.position.lerp(rig.target,mix);
          sunlight.position.lerp(point.copy(rig.target).add(rig.sun),mix);
        }
        return;
      }
      // Keep a cool glint on the record rim in both camera compositions.
      moon.position.set(narrow ? .11 : .3, .83, .52);
      lamp.angle = narrow ? .52 : .63;
      lamp.position.set(center.x - (narrow ? 225 : 410), center.y + 230, 1120);
      lamp.target.position.set(center.x - (narrow ? 10 : 65), center.y + 35, 0);
      room.color.setHex(mix ? 0xc5cee1 : 0x6b84dc);
      room.groundColor.setHex(mix ? 0x9e8c80 : 0x806499);
      room.intensity = .5 + mix*.35;
      lamp.intensity=2.12*(1-mix);
      // Keep the shader's light list stable across the aisle. Compiling a new
      // variant when either source crossed zero used to stall the moving camera.
      lamp.shadow.autoUpdate=mix<1 || !lamp.shadow.map;
      practical.intensity=lampPower*mix;
      if(mix) practical.position.copy(rig.lamp);
      moon.intensity=.58-.42*mix;
    };
  }

  function resize(nextWidth, nextHeight, portrait) {
    width = canvas.width = Math.ceil(nextWidth / 2);
    height = canvas.height = Math.ceil(nextHeight / 2);
    narrow = portrait;
  }

  function render(camera, lifted, turn = 0) {
    canvas.style.opacity = String(Math.max(0,1-turn*2.4));
    if (turn >= .42) return;
    if (isNight()) {
      if (lifted) lifted.object.element.style.removeProperty('--shot-exposure');
      return;
    }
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
      context.filter = 'blur(9px)';
      context.fillStyle = '#fff3bd77';
      context.fill();

      context.beginPath();
      for (let pane = start; pane < end; pane += spacing) {
        windowBand(pane - 16, pane + 29, windowFront, windowBack, angle);
      }
      windowBand(start - spacing, end + spacing, 430, 472, angle);
      context.filter = 'blur(5px)';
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
  return { attach, resize, render, isNight };
}
