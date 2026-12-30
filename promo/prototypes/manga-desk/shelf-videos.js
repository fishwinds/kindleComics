import library from './assets/library.webp';
import realShelf from './assets/real-shelf.webp';
import reader from './assets/reading-original.webp';
import { createMediaStatus } from './preview-images.js';

const media = import.meta.glob('./.local-art/shelf-videos/*.{mp4,webp}', { eager: true, query: '?url', import: 'default' });
const asset = (filename) => media[`.local-art/shelf-videos/${filename}`];
const demos = [
  ['simple-shelf', '简约书架', '按封面浏览漫画，筛选书库、查看阅读进度，接着上次读。', library],
  ['real-shelf', '拟物书架', '像逛实体书架一样找书，看书脊、切换书柜，再从架上抽出一册。', realShelf],
  ['reader', '漫画阅读器', '可切换单页、双页和连续滚动，按需要调整阅读方向和翻页效果。', reader],
];

export function createShelfVideos(onSelection) {
  const frame = document.querySelector('#shelf-video-template').content.firstElementChild.cloneNode(true);
  const tabs = frame.querySelector('nav');
  const poster = frame.querySelector('img');
  const status = createMediaStatus(frame.querySelector('.shelf-screen'));
  const video = frame.querySelector('video');
  const play = frame.querySelector('.shelf-play');
  const zoom = frame.querySelector('.comparison-zoom');
  const title = frame.querySelector('figcaption strong');
  const description = frame.querySelector('figcaption span');
  let playAttempt = 0;
  let resumeTime = 0;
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
    playAttempt++;
    if (video.hasAttribute('src')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    video.hidden = true;
    poster.hidden = false;
    play.hidden = !source;
    status.setMessage();
  }

  function select(index) {
    if (active === index) return;
    active = index;
    resumeTime = 0;
    const [name, label, text, fallback] = demos[index];
    onSelection(name === 'real-shelf');
    source = asset(`${name}.mp4`);
    resetPlayer();
    title.textContent = label;
    description.textContent = text;
    poster.src = asset(`${name}.webp`) ?? fallback;
    status.trackImages([poster]);
    video.poster = poster.src;
    video.setAttribute('aria-label', `${label}演示`);
    play.setAttribute('aria-label', `播放${label}演示`);
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  function showFailure() {
    const hadFocus = document.activeElement === video;
    resetPlayer();
    status.setMessage('视频加载失败', startPlayback);
    if (hadFocus) play.focus({ preventScroll: true });
  }

  function startPlayback() {
    const attempt = ++playAttempt;
    video.src = source;
    if (resumeTime) video.currentTime = resumeTime;
    video.hidden = false;
    poster.hidden = true;
    play.hidden = true;
    status.setMessage('正在加载视频…');
    video.focus({ preventScroll: true });
    video.play().catch(error => {
      if (attempt === playAttempt && error.name !== 'AbortError') showFailure();
    });
  }

  function updatePlaybackStatus() {
    if (!video.hasAttribute('src')) return;
    const waiting = !video.paused && !video.ended && (video.seeking || video.readyState < video.HAVE_FUTURE_DATA);
    status.setMessage(waiting ? (video.readyState ? '正在缓冲视频…' : '正在加载视频…') : '');
  }

  function pause() {
    if (!video.hasAttribute('src')) return;
    if (video.readyState === video.HAVE_NOTHING || video.networkState === video.NETWORK_LOADING) {
      resumeTime = video.ended ? 0 : video.currentTime;
      resetPlayer();
      status.trackImages([poster]);
    } else {
      video.pause();
      updatePlaybackStatus();
    }
  }

  play.addEventListener('click', startPlayback);
  for (const event of ['play', 'playing', 'waiting', 'stalled', 'seeking', 'seeked', 'canplay', 'pause', 'ended']) {
    video.addEventListener(event, updatePlaybackStatus);
  }
  video.addEventListener('error', () => {
    if (video.hasAttribute('src') && video.error) showFailure();
  });

  return { frame, zoom, prepare: () => { if (active === undefined) select(0); }, pause };
}
