import editorOverview from '../../website/assets/translation-editor.webp';
import { createFeatureDeck } from './feature-deck.js';
import { previewAsset } from './preview-images.js';
import { createPageComparison } from './upscale-comparison.js';

const localImages = import.meta.glob('./.local-art/translation/*.webp', { eager: true, query: '?url', import: 'default' });
const asset = (name) => previewAsset(localImages, `.local-art/translation/${name}`);
const features = [
  ['watermark', '批量去水印', '用画笔标记水印，选定页码范围后批量应用修复。'],
  ['shortcuts', '自定义快捷键', '给撤销、保存草稿和常用编辑工具录入自己习惯的按键。'],
  ['glossary', '术语表一键更名', '在术语表中修改统一译名，将改动应用到已绑定的对白，统一角色名称。'],
  ['typesetting', '拖拽排版', '拖拽排版框调整译文位置，拆分或合并对话框，再按需修改字体、字号和描边。'],
  ['analysis-layers', '分析图层与模型', '用右侧工具栏单独查看或叠加分析图层，并快速切换各类分析模型。'],
];

export function createTranslationComparison() {
  const spreads = [];
  for (let page = 14; page <= 20; page += 2) {
    const pair = [page, page + 1].map((number) => ({
      page: number,
      ratio: 987 / 1400,
      original: asset(`${number}-original`),
      translated: asset(`${number}-translated`),
    })).filter(({ original, translated }) => original && translated);
    if (pair.length) spreads.push(pair);
  }
  if (!spreads.length) return null;

  const comparison = createPageComparison({
    spreads,
    labels: { translated: '简体中文' },
    sourceLabel: '日文原图',
    reverseSpread: true,
  });
  comparison.frame.classList.add('translation-comparison');
  const title = document.createElement('span');
  title.className = 'translation-sample';
  title.textContent = '罗德岛厨房 TIDBITS · 卷 2';
  comparison.frame.querySelector('.comparison-toolbar').prepend(title);
  return comparison;
}

export function createEditorDeck() {
  const cards = features.map(([id, title, description]) => [title, description, asset(id)]);
  if (!asset('watermark')) {
    cards.unshift(['文字与排版', '校对译文，调整对话框位置、字体和排版。', editorOverview]);
  }
  return createFeatureDeck(cards, { navigation: '翻译编辑器功能', screenshot: '编辑器截图' });
}
