import talkLeft from './assets/mascot-talk-left.webp';
import talkCenter from './assets/mascot-talk-center.webp';
import talkRight from './assets/mascot-talk-right.webp';
import joyRight from './assets/mascot-joy-right.webp';
import explainLeft from './assets/mascot-explain-left.webp';
import explainCenter from './assets/mascot-explain-center.webp';
import explainRight from './assets/mascot-explain-right.webp';

const sources = [talkLeft, explainRight, talkCenter, joyRight, talkRight, explainLeft, explainCenter];

export function createMascotCycle(initial, compact) {
  const portraits = new Map();
  let current = initial;
  let next = 0;
  let staged = null;

  function prepare(index) {
    if (portraits.has(index)) return portraits.get(index);
    const image = new Image(406, 368);
    image.alt = '';
    image.className = initial.className;
    image.fetchPriority = 'low';
    image.src = sources[index];
    const portrait = { image, ready: false, decoded: null };
    portrait.decoded = image.decode().then(() => {
      portrait.ready = true;
    }, () => {
      portraits.delete(index);
    });
    portraits.set(index, portrait);
    return portrait;
  }

  async function preload() {
    const count = compact ? 1 : sources.length;
    const start = next;
    for (let offset = 0; offset < count; offset++) {
      const index = (start + offset) % sources.length;
      await prepare(index).decoded;
    }
  }

  function stage() {
    staged = prepare(next);
  }

  function reveal() {
    if (!staged?.ready) return;
    current.replaceWith(staged.image);
    current = staged.image;
    if (compact) portraits.delete(next);
    next = (next + 1) % sources.length;
    staged = null;
  }

  return { preload, stage, reveal };
}
