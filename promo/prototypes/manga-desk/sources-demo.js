import overview from '../../website/assets/online-sources.webp';
import { createFeatureDeck } from './feature-deck.js';
import { previewAsset } from './preview-images.js';

const images = import.meta.glob('./.local-art/sources/*.webp', { eager: true, query: '?url', import: 'default' });
const features = [
  ['builtin', '内置站点', '应用内置 Komiic、KXO、漫画狗等常用来源。按站点要求登录后，可下载有权限的卷或章节。'],
  ['mihon', 'Mihon 扩展', '添加自定义的 Mihon 扩展仓库，也可以导入扩展 APK，接入更多漫画来源。'],
  ['browse', '在线浏览', '按来源浏览热门和最新漫画，也可以打开收藏或订阅通知。', overview],
  ['search', '跨站搜索', '选择「全部来源」后输入书名，一次搜索已配置且可搜索的站点，结果按来源分组。'],
  ['subscribe', '订阅下载', '从卷话目录直接阅读或下载，也能订阅更新，选择自动下载新卷、新话或两者。'],
  ['read', '在线阅读', '在卷话目录点「在线阅读」即可打开漫画。示例展示了阅读器的双页画面。'],
  ['import', '自动入库', '下载完成后自动导入书库。可在任务页查看进度，完成后直接去书库整理。'],
];

export function createSourcesDemo() {
  const cards = features.map(([id, title, text, fallback]) =>
    [title, text, previewAsset(images, `.local-art/sources/${id}`, fallback)]);
  const deck = createFeatureDeck(cards, { navigation: '在线下载功能', screenshot: '在线下载截图' });
  deck.frame.classList.add('sources-deck');
  return deck;
}
