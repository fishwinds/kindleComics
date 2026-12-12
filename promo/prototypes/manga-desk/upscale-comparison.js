import demoOriginal from './assets/upscale-before.webp';
import demoManga from './assets/upscale-after.webp';
import { createImageStatus, previewAsset } from './preview-images.js';

const localImages = import.meta.glob('./.local-art/upscale/*.webp', { eager: true, query: '?url', import: 'default' });
const modelNames = { manga: 'MangaJaNai 2×', esrgan: 'Real-ESRGAN 4×' };

function sample(page, ratio) {
  const prefix = `.local-art/upscale/${String(page).padStart(2, '0')}`;
  return {
    page, ratio,
    original: previewAsset(localImages, `${prefix}-original`),
    manga: previewAsset(localImages, `${prefix}-manga`),
    esrgan: previewAsset(localImages, `${prefix}-esrgan`),
  };
}

const spreads = [
  [sample(2, 913 / 1500), sample(3, 938 / 1477)],
  [sample(47, 738 / 1200), sample(48, 789 / 1200)],
].map((pages) => pages.filter((page) => page.original && page.manga)).filter((pages) => pages.length);
if (!spreads.length) {
  spreads.push([{ ratio: 410 / 230, original: demoOriginal, manga: demoManga }]);
}

export function createUpscaleComparison() {
  const comparison = createPageComparison({
    spreads,
    labels: modelNames,
    fallbackTitle: '神奈川冲浪里',
    sourceLabel: '对照样张',
  });
  comparison.frame.classList.add('upscale-comparison');
  return comparison;
}

export function createPageComparison({ spreads, labels, fallbackTitle, sourceLabel = '原图', reverseSpread = false }) {
  const frame = document.querySelector('#comparison-template').content.firstElementChild.cloneNode(true);
  const zoom = frame.querySelector('.comparison-zoom');
  const spread = frame.querySelector('.comparison-spread');
  const slider = frame.querySelector('.comparison-split');
  const originals = frame.querySelector('[data-layer="original"]');
  const enhanced = frame.querySelector('[data-layer="enhanced"]');
  const trackImages = createImageStatus(frame.querySelector('.comparison-mat'));
  const modelLabel = frame.querySelector('[data-model-label]');
  const models = frame.querySelector('.comparison-models');
  const variants = Object.keys(labels);
  const modelButtons = variants.length > 1 ? variants.map((variant) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.model = variant;
    button.textContent = labels[variant];
    models.append(button);
    return button;
  }) : [];
  models.hidden = !modelButtons.length;
  frame.querySelector('[data-source-label]').textContent = sourceLabel;
  const pager = frame.querySelector('.comparison-pager');
  const pageLabel = pager.querySelector('span');
  const pageButtons = pager.querySelectorAll('button');
  const wide = matchMedia('(min-width: 1024px) and (min-aspect-ratio: 4/3)');
  const singlePages = spreads.flatMap((pages) => pages.map((page) => [page]));
  let selectedPage = spreads[0][0];
  let preferredModel = variants[0];
  let visiblePages;
  let visibleModel;
  let ready = false;

  function updateSplit() {
    spread.style.setProperty('--split', `${slider.value}%`);
    slider.setAttribute('aria-valuetext', `${sourceLabel}占 ${slider.value}%`);
  }

  function showImages(layer, pages, version) {
    const label = labels[version] ?? sourceLabel;
    const width = pages.reduce((sum, page) => sum + page.ratio, 0);
    const ordered = reverseSpread ? [...pages].reverse() : pages;
    layer.replaceChildren(...ordered.map((page) => {
      const image = new Image();
      image.alt = `${page.page ? `第 ${page.page} 页` : fallbackTitle} · ${label}`;
      image.decoding = 'async';
      image.draggable = false;
      image.style.width = `${page.ratio / width * 100}%`;
      image.src = page[version];
      return image;
    }));
  }

  function groups() {
    return wide.matches ? spreads : singlePages;
  }

  function paint() {
    const views = groups();
    const index = views.findIndex((pages) => pages.includes(selectedPage));
    const pages = views[index];
    const available = variants.filter((variant) => pages.every((page) => page[variant]));
    const model = available.includes(preferredModel) ? preferredModel : available[0];
    const ratio = pages.reduce((sum, page) => sum + page.ratio, 0);
    spread.style.setProperty('--spread-ratio', ratio);
    frame.dataset.pageCount = pages.length;
    modelLabel.textContent = labels[model];

    pager.hidden = views.length === 1;
    pageLabel.textContent = pages.length === 2 ? `第 ${pages[0].page}–${pages[1].page} 页` : `第 ${pages[0].page} 页`;
    for (const button of pageButtons) {
      button.setAttribute('aria-disabled', String(!views[index + Number(button.dataset.page)]));
    }
    for (const button of modelButtons) {
      const unavailable = !available.includes(button.dataset.model);
      button.disabled = unavailable;
      button.title = unavailable ? '这组样页未提供该模型的结果' : '';
      button.setAttribute('aria-pressed', String(button.dataset.model === model));
    }

    if (visiblePages !== pages) {
      const first = reverseSpread ? pages.at(-1) : pages[0];
      slider.value = Math.round(50 * first.ratio / ratio);
      updateSplit();
      if (ready) showImages(originals, pages, 'original');
    }
    if (ready && (visiblePages !== pages || visibleModel !== model)) showImages(enhanced, pages, model);
    if (ready) {
      trackImages(spread.querySelectorAll('img'));
      visiblePages = pages;
      visibleModel = model;
    }
  }

  slider.addEventListener('input', updateSplit);
  wide.addEventListener('change', paint);
  for (const button of modelButtons) {
    button.addEventListener('click', () => {
      preferredModel = button.dataset.model;
      paint();
    });
  }
  for (const button of pageButtons) {
    button.addEventListener('click', () => {
      const views = groups();
      const index = views.findIndex((pages) => pages.includes(selectedPage));
      const next = views[index + Number(button.dataset.page)];
      if (!next) return;
      [selectedPage] = next;
      paint();
    });
  }
  paint();

  return { frame, zoom, prepare() {
    if (ready) return;
    ready = true;
    paint();
  } };
}
