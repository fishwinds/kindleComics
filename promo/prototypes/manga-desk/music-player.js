const dayTracks = [
  'gondola.mp3',
  'a-moment-when-tension-breaks.mp3',
  'barefoot-in-the-park.mp3',
  'waking-up-in-the-morning.mp3',
  'yoin-joryo.mp3',
  'seaside-street.mp3',
  'aqua.mp3',
];

const nightTracks = [
  'fly-me-to-the-moon.mp3',
  'em09a-new-piano-edit.mp3',
  'kk-a09-miyagi.mp3',
];

export function tracksForLight(light) {
  return light === 'night' ? nightTracks : dayTracks;
}

const interTrackPause = 7000;

export function shuffledTrackIndexes(trackCount, trackToAvoid, random = Math.random, avoidPosition = 'first') {
  const order = Array.from({ length: trackCount }, (_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  const boundaryIndex = avoidPosition === 'last' ? order.length - 1 : 0;
  if (order.length > 1 && order[boundaryIndex] === trackToAvoid) {
    const swapIndex = Math.floor(random() * (order.length - 1));
    const otherIndex = avoidPosition === 'last' ? swapIndex : swapIndex + 1;
    [order[boundaryIndex], order[otherIndex]] = [order[otherIndex], order[boundaryIndex]];
  }
  return order;
}

export function bindMusicPlayer(root, trigger, onStateChange) {
  const audio = root.querySelector('audio');
  const panel = root.querySelector('#music-panel');
  const disclosure = root.querySelector('[data-music-panel]');
  const toggleButton = root.querySelector('[data-music-toggle]');
  const previousButton = root.querySelector('[data-music-previous]');
  const nextButton = root.querySelector('[data-music-next]');
  const progress = root.querySelector('[data-music-progress]');
  const volume = root.querySelector('[data-music-volume]');
  const status = root.querySelector('[data-music-status]');
  let tracks = tracksForLight(document.documentElement.dataset.light);
  let order = [];
  let position = -1;
  let advanceTimer;
  let motionTimer;
  let volumeContext;
  let gain;
  // iOS can ignore HTMLMediaElement.volume. Use Web Audio for its gain control.
  audio.volume = .5;
  const nativeVolume = audio.volume === .5;
  audio.volume = 1;

  function setState(state) {
    root.dataset.state = state;
    const playing = state === 'playing' || state === 'opening' || state === 'waiting';
    toggleButton.setAttribute('aria-label', playing ? '暂停音乐' : '播放音乐');
    const action = playing ? '暂停黑胶唱片' : '播放黑胶唱片';
    trigger.setAttribute('aria-label', action);
    trigger.title = action;
    onStateChange(state);
  }

  function setPanel(open) {
    panel.hidden = !open;
    const label = open ? '收起播放控制' : '显示播放控制';
    disclosure.setAttribute('aria-expanded', String(open));
    disclosure.setAttribute('aria-label', label);
    disclosure.title = label;
  }

  function showError(message) {
    status.textContent = message;
    status.hidden = !message;
  }

  function appendRound() {
    const previousTrack = order.at(-1);
    order.push(...shuffledTrackIndexes(tracks.length, previousTrack));
  }

  function loadTrack(nextPosition) {
    clearTimeout(advanceTimer);
    clearTimeout(motionTimer);
    position = nextPosition;
    const file = tracks[order[position]];
    audio.src = `${import.meta.env.BASE_URL}music/${file}`;
    audio.preload = 'none';
    progress.value = 0;
    progress.disabled = true;
    previousButton.disabled = false;
    setState('paused');
  }

  async function play() {
    clearTimeout(advanceTimer);
    clearTimeout(motionTimer);
    if (position < 0) {
      if (order.length === 0) appendRound();
      loadTrack(0);
    }
    showError('');
    setState('opening');
    try {
      if (!nativeVolume) {
        if (!volumeContext) {
          volumeContext = new AudioContext();
          gain = volumeContext.createGain();
          gain.gain.value = Number(volume.value) / 100;
          volumeContext.createMediaElementSource(audio).connect(gain).connect(volumeContext.destination);
        }
        if (volumeContext.state !== 'running') void volumeContext.resume().catch(() => {});
      }
      await audio.play();
    } catch (error) {
      if (error.name === 'AbortError') return;
      setState('paused');
      showError('曲目暂时无法播放');
    }
  }

  function next(shouldPlay = !audio.paused) {
    clearTimeout(advanceTimer);
    let nextPosition = position + 1;
    if (nextPosition >= order.length) appendRound();
    loadTrack(nextPosition);
    if (shouldPlay) void play();
  }

  window.addEventListener('desklightchange', () => {
    const playlist = tracksForLight(document.documentElement.dataset.light);
    if (playlist === tracks) return;
    tracks = playlist;
    // History and shuffled indexes belong to the old playlist.
    order = [];
    if (position < 0) return;
    position = -1;
    showError('');
    if (root.dataset.state === 'waiting') {
      // The existing gap timer will start the new playlist at position zero.
      audio.removeAttribute('src');
      audio.load();
      progress.value = 0;
      progress.disabled = true;
      previousButton.disabled = true;
      return;
    }
    next(!audio.paused);
  });

  function previous() {
    if (position < 0) return;
    const shouldPlay = !audio.paused && !audio.ended;
    if (position === 0) {
      const previousRound = shuffledTrackIndexes(tracks.length, order[0], Math.random, 'last');
      order.unshift(...previousRound);
      position += previousRound.length;
    }
    loadTrack(position - 1);
    if (shouldPlay) void play();
  }

  function toggle() {
    if (root.dataset.state === 'waiting') {
      clearTimeout(advanceTimer);
      setState('paused');
    } else if (audio.paused) void play();
    else audio.pause();
  }

  trigger.addEventListener('click', () => {
    disclosure.hidden = false;
    toggle();
  });
  disclosure.addEventListener('click', () => setPanel(panel.hidden));
  toggleButton.addEventListener('click', toggle);
  previousButton.addEventListener('click', previous);
  nextButton.addEventListener('click', () => next());

  audio.addEventListener('loadedmetadata', () => {
    progress.disabled = !Number.isFinite(audio.duration) || audio.duration <= 0;
  });

  audio.addEventListener('timeupdate', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      progress.value = (audio.currentTime / audio.duration) * 100;
    }
  });

  progress.addEventListener('input', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
    }
  });

  volume.addEventListener('input', () => {
    const level = Number(volume.value) / 100;
    if (nativeVolume) audio.volume = level;
    else if (gain) gain.gain.value = level;
  });

  audio.addEventListener('playing', () => {
    clearTimeout(motionTimer);
    setState('opening');
    motionTimer = setTimeout(() => {
      if (!audio.paused) setState('playing');
    }, 680);
  });

  audio.addEventListener('pause', () => {
    if (!audio.paused || audio.ended || root.dataset.state === 'waiting') return;
    clearTimeout(motionTimer);
    setState('closing');
    motionTimer = setTimeout(() => setState('paused'), 560);
  });

  audio.addEventListener('ended', () => {
    clearTimeout(motionTimer);
    setState('waiting');
    advanceTimer = setTimeout(() => next(true), interTrackPause);
  });

  audio.addEventListener('error', () => {
    if (audio.currentSrc) {
      setState('paused');
      showError('曲目暂时无法播放');
    }
  });

  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hidden) return;
    event.stopPropagation();
    event.preventDefault();
    setPanel(false);
    disclosure.focus({ preventScroll: true });
  });
}
