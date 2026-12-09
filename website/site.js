const screenshots = {
  library: { file: 'library', mobile: 'library-mobile', height: 655, title: '简约书架', description: '漫画管理界面显示分类、封面卡片、合集、卷数及阅读进度。' },
  export: { file: 'batch-export', height: 960, title: '批量导出', description: '应用的批量导出弹窗，显示 AZW3 格式、Kindle 机型、尺寸与翻页方向。' },
  translation: { file: 'translation-editor', height: 960, title: '中文翻译编辑器', description: '中文对白显示在画面上，右侧是应用的文字与排版面板。' },
  reading: { file: 'reading-original', height: 960, title: '日文原文', description: '应用阅读器显示《雨天的桥》的日文原文。' },
  real: { file: 'real-shelf', mobile: 'real-shelf-mobile', height: 811, title: '真实书架', description: '浅木色书架的交错层板摆着漫画书脊，海边手记正面朝外。' },
};

const screenshotDialog = document.querySelector('#screenshot-dialog');
const fullScreenshot = document.querySelector('#full-screenshot');
const screenshotTitle = document.querySelector('#screenshot-title');

document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const choices = [...gallery.querySelectorAll('[data-shot]')];
  const opener = gallery.querySelector('.open-shot');
  const picture = opener.querySelector('picture');
  const image = picture.querySelector('img');

  choices.forEach(choice => choice.addEventListener('click', () => {
    const key = choice.dataset.shot;
    const shot = screenshots[key];
    const previous = picture.querySelector('source');
    if (previous) previous.remove();
    if (shot.mobile) {
      const source = document.createElement('source');
      source.media = '(max-width: 540px)';
      source.srcset = `assets/${shot.mobile}.webp`;
      picture.prepend(source);
    }
    image.src = `assets/${shot.file}.webp`;
    image.height = shot.height;
    image.alt = shot.description;
    opener.setAttribute('aria-label', `放大${shot.title}截图`);
    gallery.dataset.current = key;
    choices.forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
  }));

  opener.addEventListener('click', () => {
    screenshotTitle.textContent = opener.getAttribute('aria-label').replace(/^放大/, '');
    fullScreenshot.src = image.currentSrc || image.src;
    fullScreenshot.alt = image.alt;
    screenshotDialog.showModal();
  });
});

document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

const demoLibrary = ['海边手记 · 第 4 卷', '雨天的桥 · 第 1 卷', '风物集 · 第 2 卷', '雪国来信 · 第 1 卷'];
const sourceSelect = document.querySelector('#source-chapter');
const sourceDownload = document.querySelector('#source-download');
const sourceStatus = document.querySelector('#source-status');

function showStatus(element, text, complete = false) {
  element.textContent = text;
  element.classList.toggle('is-success', complete);
}

function showDownloadStatus() {
  const present = demoLibrary.includes(sourceSelect.value);
  sourceDownload.disabled = present;
  showStatus(sourceStatus, present ? '已加入演示书库，可以和其他卷一起导出。' : '', present);
}

sourceSelect.addEventListener('change', showDownloadStatus);
sourceDownload.addEventListener('click', () => {
  if (!demoLibrary.includes(sourceSelect.value)) demoLibrary.push(sourceSelect.value);
  showDownloadStatus();
});

const demo = document.querySelector('#kindle-demo');
const demoBookList = document.querySelector('#demo-book-list');
const format = document.querySelector('#demo-format');
const exportButton = document.querySelector('#demo-export');
const transferButton = document.querySelector('#demo-transfer');
const demoStatus = document.querySelector('#demo-status');

function selectedCount() {
  return demoBookList.querySelectorAll('input:checked').length;
}

function resetExport() {
  const selected = selectedCount();
  exportButton.disabled = !selected;
  transferButton.disabled = true;
  showStatus(demoStatus, selected ? `已选 ${selected} 卷。` : '勾选至少一卷漫画。');
}

function openDemo() {
  demoBookList.replaceChildren(...demoLibrary.map((title, index) => {
    const row = document.createElement('label');
    row.className = 'volume';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = index < 3;
    row.append(input, title);
    return row;
  }));
  format.selectedIndex = 0;
  resetExport();
  demo.showModal();
}

document.querySelectorAll('[data-open-demo]').forEach(button => button.addEventListener('click', openDemo));
demoBookList.addEventListener('change', resetExport);
format.addEventListener('change', resetExport);

exportButton.addEventListener('click', () => {
  transferButton.disabled = false;
  showStatus(demoStatus, `模拟导出完成，已生成 ${selectedCount()} 卷 ${format.value} 电子书。`, true);
});

transferButton.addEventListener('click', () => {
  transferButton.disabled = true;
  showStatus(demoStatus, `模拟传输完成，${selectedCount()} 卷 ${format.value} 电子书已传到 Kindle Paperwhite。`, true);
});
