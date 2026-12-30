export const mobileDesk = matchMedia('(pointer: coarse) and (max-width: 1100px)');

export function previewAsset(images, path, fallback) {
  const compact = mobileDesk.matches && images[`${path}.mobile.webp`];
  return compact || images[`${path}.webp`] || fallback;
}

export function createMediaStatus(container) {
  const status = document.createElement('div');
  status.className = 'preview-status';
  status.hidden = true;
  const hourglass = document.createElement('i');
  hourglass.className = 'preview-hourglass';
  hourglass.setAttribute('aria-hidden', 'true');
  const message = document.createElement('span');
  message.setAttribute('role', 'status');
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = '重试';
  status.append(hourglass, message, retry);
  container.append(status);
  let listeners;

  function show(text = '', onRetry = null) {
    status.hidden = !text;
    hourglass.hidden = !text || Boolean(onRetry);
    if (message.textContent !== text) message.textContent = text;
    retry.hidden = !onRetry;
    retry.onclick = onRetry;
  }

  function setMessage(text, onRetry) {
    listeners?.abort();
    show(text, onRetry);
  }

  function trackImages(current) {
    listeners?.abort();
    listeners = new AbortController();
    const images = Array.from(current);
    function retryFailed() {
      for (const image of images) {
        if (image.naturalWidth) continue;
        const source = image.getAttribute('src');
        image.removeAttribute('src');
        image.src = source;
      }
      update();
    }
    function update() {
      if (images.some(image => !image.complete)) show('正在加载图片…');
      else if (images.some(image => !image.naturalWidth)) show('图片加载失败', retryFailed);
      else show();
    }
    for (const image of images) {
      image.addEventListener('load', update, { signal: listeners.signal });
      image.addEventListener('error', update, { signal: listeners.signal });
    }
    update();
  }

  return { trackImages, setMessage };
}
