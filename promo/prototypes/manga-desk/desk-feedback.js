import foley from './assets/desk-foley.wav';

// One small mono clip with five 250 ms slots, each ending in silence.
const offsets = { card: 0, key: .25, back: .5, page: .75, switch: 1 };
const preference = 'kindlecomics.desk.effects';

function bindSounds(toggle) {
  let enabled = true;
  try { enabled = localStorage.getItem(preference) !== 'off'; } catch { /* private browsing */ }
  let context, output, clip;
  // Warm only the small effects file so the first tap needn't wait for a download.
  function load() {
    return fetch(foley, { priority: 'low' }).then(response => response.arrayBuffer()).catch(() => null);
  }
  let pending = enabled ? load() : null;
  function reflect() {
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.title = enabled ? '关闭操作音效' : '开启操作音效';
    if (output) output.gain.value = enabled ? .18 : 0;
  }
  reflect();
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    reflect();
    try { localStorage.setItem(preference, enabled ? 'on' : 'off'); } catch { /* session only */ }
    if (enabled) play('key');
  });

  // Decoding and playback are independent of the turntable's media element.
  // Resume in the activating gesture, before awaiting the network or decoder.
  function prepare() {
    if (!enabled || !window.AudioContext) return;
    try {
      if (!context) {
        context = new AudioContext();
        output = context.createGain();
        output.connect(context.destination);
        reflect();
      }
      if (context.state !== 'running') void context.resume().catch(() => {});
      if (!clip) {
        clip = (pending ?? load()).then(bytes => bytes && context.decodeAudioData(bytes))
          .catch(() => null);
        pending = null;
      }
    } catch { /* Visual feedback still works without audio. */ }
  }

  async function play(kind) {
    if (!enabled) return;
    const started = performance.now();
    prepare();
    const buffer = await clip;
    if (!buffer) { clip = null; return; }
    if (!enabled || performance.now() - started > 250) return;
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(output);
    source.start(0, offsets[kind], .25);
  }
  return { prepare, play };
}

function soundFor(control) {
  if (control.matches('.turntable-trigger, [data-music-toggle]')) return 'switch';
  if (control.matches('.back')) return 'back';
  if (control.matches('.card')) return 'card';
  if (control.closest('.detail-tabs, .comparison-pager')) return 'page';
  return 'key';
}

export function bindDeskFeedback(pieces, { reducedMotion, scheduleRedraw, syncPaper, dragging }) {
  const toggle = document.querySelector('#effects-toggle');
  const { prepare, play } = bindSounds(toggle);
  const cards = new Map();
  let pressed;

  function move(card, target, duration, delay = 0) {
    card.from = card.value;
    card.target = target;
    card.start = performance.now() + delay;
    card.duration = duration;
    scheduleRedraw();
  }

  for (const piece of pieces) {
    const element = piece.object.element;
    const card = { piece, value: 0, target: 0, duration: 0 };
    cards.set(element, card);
    element.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !event.buttons && !dragging()) move(card, 1, 160);
    });
    element.addEventListener('pointerleave', () => {
      if (card.target === 1) move(card, 0, 160);
    });
  }

  // Update the printed face and its solid backing in the existing camera frame.
  // Never replace the matrix written by CSS3DRenderer or defer navigation.
  function poseCards(now) {
    for (const card of cards.values()) {
      if (!card.duration && !card.value) continue;
      const { piece, from, target, start, duration } = card;
      const t = reducedMotion.matches || !duration ? 1 : Math.min(1, Math.max(0, (now - start) / duration));
      const rebound = from === -1 && target === 0;
      const ease = 1 - (1 - t) ** 3 + (rebound ? 3.4 * t * (1 - t) ** 2 : 0);
      const value = reducedMotion.matches ? 0 : from + (target - from) * ease;
      card.value = value;
      if (t < 1) scheduleRedraw();
      else card.duration = 0;
      const { object, restPosition, restScale } = piece;
      object.position.z = restPosition.z + value * 5;
      const scale = 1 + (value < 0 || rebound ? value * .02 : 0);
      object.scale.set(restScale.x * scale, restScale.y * scale, restScale.z);
      syncPaper(piece);
    }
  }

  function release() {
    if (pressed) move(pressed, 0, 180);
    pressed = null;
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  window.addEventListener('blur', release);
  document.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    const control = event.target.closest('button, a[href]');
    if (!control || control.matches(':disabled, [aria-disabled="true"]')) return;
    if (control !== toggle) prepare();
    pressed = cards.get(control);
    if (pressed) move(pressed, -1, 80);
  }, true);

  document.addEventListener('click', event => {
    const control = event.target.closest('button, a[href]');
    if (!event.isTrusted || !control || control.matches(':disabled, [aria-disabled="true"]') ||
        event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || dragging()) return;
    if (control !== toggle) play(soundFor(control));
    if (reducedMotion.matches) return;
    const card = cards.get(control);
    if (card) {
      // Very short taps and Enter can arrive between two rendered frames.
      const quick = card.value > -.8;
      card.value = -1;
      move(card, 0, 180, quick ? 60 : 0);
      control.querySelector('.card-arrow').animate(
        [{ scale: '.84' }, { scale: '1.05', offset: .65 }, { scale: '1' }], 180);
    } else if (control.matches('.turntable-trigger')) {
      control.querySelector('.record-rim').animate([
        { opacity: .3, stroke: '#ffd070' },
        { opacity: 1, stroke: '#ffdb82', strokeWidth: '4px', offset: .24 },
        {},
      ], 250);
    } else {
      control.animate([{ translate: '0 2px', scale: '.97' }, {}],
        { duration: 150, easing: 'cubic-bezier(.2, .8, .3, 1.3)' });
    }
  }, true);
  return { play, poseCards };
}
