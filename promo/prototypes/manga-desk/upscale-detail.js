const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const maxScale = 12;

export function createDetailView(frame) {
  const mat = frame.querySelector('.comparison-mat');
  const spread = frame.querySelector('.comparison-spread');
  const slider = spread.querySelector('.comparison-split');
  const original = spread.querySelector('[data-layer="original"]');
  mat.append(document.querySelector('#upscale-detail-template').content.cloneNode(true));
  const map = mat.querySelector('.detail-map');
  const canvas = map.querySelector('canvas');
  const marker = map.querySelector('span');
  const zoomIn = mat.querySelector('[data-scale-in]');
  const zoomOut = mat.querySelector('[data-scale-out]');
  const fit = mat.querySelector('[data-scale-fit]');
  const readout = mat.querySelector('output');
  const pointers = new Map();
  let splitting = false;
  let savedCrop;
  let pages, ratio, scale;
  // Normalized center in the full spread. Both images and the map share this crop.
  let x, y;
  let width, height, viewWidth, viewHeight;

  function render() {
    if (!pages || !mat.clientWidth || !mat.clientHeight) return;
    height = Math.min(mat.clientHeight, mat.clientWidth / ratio) * scale;
    width = height * ratio;
    viewWidth = Math.min(mat.clientWidth, width);
    viewHeight = Math.min(mat.clientHeight, height);
    const halfX = viewWidth / width / 2;
    const halfY = viewHeight / height / 2;
    x = clamp(x, halfX, 1 - halfX);
    y = clamp(y, halfY, 1 - halfY);
    spread.style.width = `${viewWidth}px`;
    spread.style.height = `${viewHeight}px`;
    spread.style.setProperty('--page-width', `${width}px`);
    spread.style.setProperty('--page-height', `${height}px`);
    spread.style.setProperty('--page-left', `${viewWidth / 2 - x * width}px`);
    spread.style.setProperty('--page-top', `${viewHeight / 2 - y * height}px`);
    Object.assign(marker.style, {
      left: `${(x - halfX) * 100}%`, top: `${(y - halfY) * 100}%`,
      width: `${halfX * 200}%`, height: `${halfY * 200}%`,
    });
    map.hidden = scale === 1;
    zoomOut.disabled = scale === 1;
    zoomIn.disabled = scale === maxScale;
    const percent = `${Math.round(scale * 100)}%`;
    if (readout.value !== percent) readout.value = percent;
    const action = scale === 1 ? '局部' : '全图';
    if (fit.textContent !== action) fit.textContent = action;
  }

  function focusSample(page) {
    const start = pages.indexOf(page) === 0 ? 0 : pages[0].ratio;
    x = (start + (page.x ?? .5) * page.ratio) / ratio;
    y = page.y ?? .5;
    scale = mat.clientWidth < 400 ? 4 : 5;
    render();
  }

  function currentPage() {
    return pages.length === 1 || x * ratio < pages[0].ratio ? pages[0] : pages[1];
  }

  function select(next, page) {
    pointers.clear();
    savedCrop = null;
    pages = next;
    ratio = pages.reduce((sum, item) => sum + item.ratio, 0);
    canvas.height = 280;
    canvas.width = Math.round(canvas.height * ratio);
    map.style.setProperty('--map-ratio', ratio);
    focusSample(page);
    // Reuse the decoded originals for the overview, including successful retries.
    function drawMap() {
      const context = canvas.getContext('2d');
      let left = 0;
      for (const [index, image] of [...original.querySelectorAll('img')].entries()) {
        const pageWidth = canvas.width * pages[index].ratio / ratio;
        if (image.naturalWidth) context.drawImage(image, left, 0, pageWidth, canvas.height);
        left += pageWidth;
      }
    }
    original.querySelectorAll('img').forEach((image) => image.addEventListener('load', drawMap));
    drawMap();
  }

  function zoomTo(next, anchorX = viewWidth / 2, anchorY = viewHeight / 2) {
    const target = clamp(next, 1, maxScale);
    // Hold the point under the cursor or between the fingers still.
    x += (anchorX - viewWidth / 2) / width * (1 - scale / target);
    y += (anchorY - viewHeight / 2) / height * (1 - scale / target);
    scale = target;
    render();
  }

  zoomIn.addEventListener('click', () => zoomTo(scale + 1));
  zoomOut.addEventListener('click', () => zoomTo(scale - 1));
  mat.querySelector('.detail-scale').addEventListener('click', (event) => event.stopPropagation());
  fit.addEventListener('click', () => {
    if (scale > 1) {
      savedCrop = { x, y, scale };
      zoomTo(1);
    } else if (savedCrop) {
      ({ x, y, scale } = savedCrop);
      render();
    } else {
      focusSample(currentPage());
    }
  });
  new ResizeObserver(render).observe(mat);

  // Local pointer offsets account for the projected card's tilt and perspective.
  function locate(event) {
    x = event.offsetX / map.clientWidth;
    y = event.offsetY / map.clientHeight;
    render();
  }
  map.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary) return;
    event.stopPropagation();
    map.setPointerCapture(event.pointerId);
    locate(event);
  });
  map.addEventListener('pointermove', (event) => {
    if (map.hasPointerCapture(event.pointerId)) locate(event);
  });
  map.addEventListener('click', (event) => event.stopPropagation());
  map.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!step) return;
    event.preventDefault();
    x += step[0] * viewWidth / width / 5;
    y += step[1] * viewHeight / height / 5;
    render();
  });

  spread.addEventListener('wheel', (event) => {
    event.preventDefault();
    const delta = event.deltaMode === 0 ? event.deltaY : event.deltaY * 16;
    zoomTo(scale * Math.exp(-clamp(delta, -160, 160) * .002), event.offsetX, event.offsetY);
  }, { passive: false });

  function nearDivider(event) {
    const grip = clamp(slider.valueAsNumber / 100 * viewWidth, 20, viewWidth - 20);
    return Math.abs(event.offsetX - grip) < 23;
  }
  function separation() {
    const [a, b] = pointers.values();
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
  }

  spread.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || pointers.size >= 2) return;
    event.stopPropagation();
    spread.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.offsetX, y: event.offsetY });
    splitting = pointers.size === 1 && nearDivider(event);
    if (splitting) slider.focus({ preventScroll: true });
  });
  spread.addEventListener('pointermove', (event) => {
    const previous = pointers.get(event.pointerId);
    if (!previous) {
      spread.style.cursor = nearDivider(event) ? 'ew-resize' : 'grab';
      return;
    }
    const distance = pointers.size === 2 ? separation() : 0;
    pointers.set(event.pointerId, { x: event.offsetX, y: event.offsetY });
    if (distance) {
      const [a, b] = pointers.values();
      zoomTo(scale * separation() / distance, (a.x + b.x) / 2, (a.y + b.y) / 2);
    } else if (splitting) {
      slider.value = 100 * event.offsetX / viewWidth;
      slider.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
      spread.style.cursor = 'grabbing';
      x -= (event.offsetX - previous.x) / width;
      y -= (event.offsetY - previous.y) / height;
      render();
    }
  });
  spread.addEventListener('lostpointercapture', (event) => {
    pointers.delete(event.pointerId);
    spread.style.cursor = nearDivider(event) ? 'ew-resize' : 'grab';
  });
  spread.addEventListener('click', (event) => event.stopPropagation());

  return { select, currentPage };
}
