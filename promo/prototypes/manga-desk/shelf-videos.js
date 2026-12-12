import library from '../../website/assets/library.webp';
import realShelf from '../../website/assets/real-shelf.webp';
import reader from '../../website/assets/reading-original.webp';
import { createImageStatus } from './preview-images.js';

const media = import.meta.glob('./.local-art/shelf-videos/*.{mp4,webp}', { eager: true, query: '?url', import: 'default' });
const asset = (filename) => media[`.local-art/shelf-videos/${filename}`];
const demos = [
  ['simple-shelf', '简约书架', '按封面浏览漫画，筛选书库、查看阅读进度，接着上次读。', library],
  ['real-shelf', '拟物书架', '像逛实体书架一样找书，看书脊、切换书柜，再从架上抽出一册。', realShelf],
  ['reader', '漫画阅读器', '可切换单页、双页和连续滚动，按需要调整阅读方向和翻页效果。', reader],
];

export function createShelfVideos() {
  const frame = document.querySelector('#shelf-video-template').content.firstElementChild.cloneNode(true);
  const tabs = frame.querySelector('nav');
  const poster = frame.querySelector('img');
  const trackPoster = createImageStatus(frame.querySelector('.shelf-screen'));
  const video = frame.querySelector('video');
  const play = frame.querySelector('.shelf-play');
  const zoom = frame.querySelector('.comparison-zoom');
  const title = frame.querySelector('figcaption strong');
  const description = frame.querySelector('figcaption span');
  const error = frame.querySelector('.shelf-video-error');
  let active;
  let source;
  const buttons = demos.map(([, label], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => select(index));
    tabs.append(button);
    return button;
  });

  function resetPlayer() {
    if (video.hasAttribute('src')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    video.hidden = true;
    poster.hidden = false;
    play.hidden = !source;
    error.hidden = true;
  }

  function select(index) {
    if (active === index) return;
    active = index;
    const [name, label, text, fallback] = demos[index];
    source = asset(`${name}.mp4`);
    resetPlayer();
    title.textContent = label;
    description.textContent = text;
    poster.src = asset(`${name}.webp`) ?? fallback;
    trackPoster([poster]);
    video.poster = poster.src;
    video.setAttribute('aria-label', `${label}演示`);
    play.setAttribute('aria-label', `播放${label}演示`);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  play.addEventListener('click', () => {
    error.hidden = true;
    video.src = source;
    video.hidden = false;
    poster.hidden = true;
    play.hidden = true;
    trackPoster();
    video.focus({ preventScroll: true });
    video.play().catch(() => {});
  });
  video.addEventListener('error', () => {
    if (!video.hasAttribute('src')) return;
    const hadFocus = document.activeElement === video;
    resetPlayer();
    trackPoster([poster]);
    error.hidden = false;
    if (hadFocus) play.focus({ preventScroll: true });
  });

  return { frame, zoom, prepare: () => { if (active === undefined) select(0); }, pause: () => video.pause() };
}
