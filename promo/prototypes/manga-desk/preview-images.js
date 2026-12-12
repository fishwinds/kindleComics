export const mobileDesk = matchMedia('(pointer: coarse) and (max-width: 1100px)');

export function previewAsset(images, path, fallback) {
  const compact = mobileDesk.matches && images[`${path}.mobile.webp`];
  return compact || images[`${path}.webp`] || fallback;
}

export function createImageStatus(container) {
  const status = document.createElement('div');
  status.className = 'preview-status';
  status.hidden = true;
  const message = document.createElement('span');
  message.setAttribute('role', 'status');
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = '重试';
  status.append(message, retry);
  container.append(status);

  let images = [];
  let listeners;

  function update() {
    const pending = images.some((image) => !image.complete);
    const failed = images.some((image) => image.complete && !image.naturalWidth);
    status.hidden = !pending && !failed;
    message.textContent = pending ? '正在加载图片…' : failed ? '图片加载失败' : '';
    retry.hidden = pending || !failed;
  }

  retry.addEventListener('click', () => {
    for (const image of images) {
      if (image.naturalWidth) continue;
      const source = image.getAttribute('src');
      image.removeAttribute('src');
      image.src = source;
    }
    update();
  });

  return (current = []) => {
    listeners?.abort();
    listeners = new AbortController();
    images = [...current];
    for (const image of images) {
      image.addEventListener('load', update, { signal: listeners.signal });
      image.addEventListener('error', update, { signal: listeners.signal });
    }
    update();
  };
}
