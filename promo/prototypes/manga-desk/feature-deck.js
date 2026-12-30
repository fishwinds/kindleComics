import { createMediaStatus } from './preview-images.js';

export function createFeatureDeck(cards, { navigation, screenshot }) {
  const frame = document.querySelector('#feature-deck-template').content.firstElementChild.cloneNode(true);
  const index = frame.querySelector('.feature-index');
  const card = frame.querySelector('.feature-card');
  const plate = frame.querySelector('.feature-image');
  const { trackImages } = createMediaStatus(plate);
  const heading = frame.querySelector('.feature-caption strong');
  const description = frame.querySelector('.feature-caption span');
  const zoom = frame.querySelector('.comparison-zoom');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  index.setAttribute('aria-label', navigation);
  let active;
  let motion;
  const buttons = cards.map(([title], i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title;
    button.addEventListener('click', () => showCard(i, true));
    index.append(button);
    return button;
  });

  function showCard(i, animate = false) {
    if (active === i) return;
    active = i;
    const [title, text, source] = cards[i];
    heading.textContent = title;
    description.textContent = text;
    buttons.forEach((button, at) => button.setAttribute('aria-pressed', String(at === i)));
    plate.querySelector('img')?.remove();
    if (source) {
      const image = new Image();
      image.decoding = 'async';
      image.alt = `${title} · ${screenshot}`;
      image.src = source;
      plate.append(image);
      trackImages([image]);
    } else {
      trackImages([]);
    }
    plate.hidden = !source;
    if (animate && !reducedMotion.matches) {
      motion?.cancel();
      motion = card.animate([{ transform: 'translateX(14px) rotate(1.4deg)' }, { transform: 'none' }], {
        duration: 230, easing: 'ease-out',
      });
    }
  }

  return { frame, zoom, prepare: () => {
    if (active === undefined) showCard(Math.max(0, cards.findIndex(([, , source]) => source)));
  } };
}
