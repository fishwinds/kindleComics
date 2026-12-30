import talkLeft from './assets/mascot-talk-left.webp';
import talkCenter from './assets/mascot-talk-center.webp';
import talkRight from './assets/mascot-talk-right.webp';
import joyRight from './assets/mascot-joy-right.webp';
import explainLeft from './assets/mascot-explain-left.webp';
import explainCenter from './assets/mascot-explain-center.webp';
import explainRight from './assets/mascot-explain-right.webp';

const sources = [talkLeft, explainRight, talkCenter, joyRight, talkRight, explainLeft, explainCenter];

export function createMascotCycle(initial) {
  let upcoming;
  let current = initial;
  let next = 0;
  let staged = null;

  function preload() {
    if (upcoming) return upcoming;
    const image = new Image(406, 368);
    image.alt = '';
    image.className = initial.className;
    image.fetchPriority = 'low';
    image.src = sources[next];
    const portrait = { image, ready: false };
    upcoming = portrait;
    image.decode().then(() => {
      portrait.ready = true;
    }, () => {
      upcoming = null;
    });
    return portrait;
  }

  function stage() {
    staged = preload();
  }

  function reveal() {
    if (!staged?.ready) return;
    current.replaceWith(staged.image);
    current = staged.image;
    upcoming = null;
    next = (next + 1) % sources.length;
    staged = null;
    preload();
  }

  return { preload, stage, reveal };
}
