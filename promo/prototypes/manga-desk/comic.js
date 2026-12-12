const ink = '#332430';

export function paintComic(canvas) {
  const ctx = canvas.getContext('2d');
  const { width, height } = canvas;
  ctx.fillStyle = '#f6c56c';
  ctx.fillRect(0, 0, width, height);

  function path(outline, color, weight = 6) {
    const shape = new Path2D(outline);
    if (color) {
      ctx.fillStyle = color;
      ctx.fill(shape);
    }
    if (weight) {
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.lineWidth = weight;
      ctx.strokeStyle = ink;
      ctx.stroke(shape);
    }
  }

  function ellipse(x, y, rx, ry, color, angle = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  const bursts = ['#fce3a0', '#f6a65a', '#ffcf77', '#e47e49'];
  for (let index = 0; index < 48; index++) {
    const angle = (index * Math.PI * 2) / 48;
    const edge = angle + (index % 3 === 0 ? 0.035 : 0.087);
    const points = [angle, edge].map((ray) => [493 + 850 * Math.cos(ray), 405 + 850 * Math.sin(ray)]);
    path(`M493 405 L${points[0].join(' ')} L${points[1].join(' ')} Z`, bursts[index % 4], 0);
  }

  for (let y = 4; y < height; y += 8) {
    for (let x = 4; x < width; x += 8) {
      const radius = 0.35 + 1.6 * Math.min(1, Math.hypot(x - 405, y - 337) / 445);
      ellipse(x, y, radius, radius, '#7d40233f');
    }
  }

  path('M0 562 Q147 512 276 552 Q364 562 418 541 Q570 507 700 536 L700 625 H0Z', '#d46845', 0);
  path('M0 585 Q212 543 394 582 Q550 539 700 568 V625 H0Z', '#a94a42', 0);

  path('M212 322 Q227 355 255 357 Q227 362 212 390 Q207 367 175 357 Q207 352 212 322Z', '#fff5d8', 4);
  path('M193 508 Q201 528 218 530 Q202 532 193 552 Q186 535 169 530 Q186 526 193 508Z', '#ffe1a2', 3);
  path('M147 396 L170 402 M144 410 L159 412', null, 3);
}
