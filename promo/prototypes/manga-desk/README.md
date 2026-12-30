# KindleComics 漫画编辑桌

本目录是官网的 Vite 构建入口。从仓库根目录运行以下命令。

```sh
npm ci --prefix promo/prototypes/manga-desk
npm test --prefix promo/prototypes/manga-desk
npm run dev --prefix promo/prototypes/manga-desk
```

打开 <http://127.0.0.1:4177/> 查看桌面。左下角的手掌可以在木质桌面内拖动，点击卡片进入介绍区。按 Esc 返回。

- 用 `?light=day#desk` 或 `?light=night#desk` 指定日间或夜间。默认按访客本地时间在 06:00 和 19:00 切换。
- 点击黑胶唱机才开始播放。日间七首、夜间三首，按当前歌单随机播放，曲间间隔七秒。音频在 `public/music/`。
- `#shelves/demo` 进入拟物书架。打开第一卷可试读前十二页。书架和阅读器由 `public/shelf-demo/` 的预构建页面提供，只读取本站的 `public/shelf-sample/` 演示文件，书签保存在浏览器内。
- `#download` 提供 Windows、macOS 和 NAS 部署包，支持切换下载源及测速。桌面端默认使用腾讯 CNB，可选 Cloudflare R2。正式清单生效前会标明候选版。GitHub 正式版需同时提供两端安装包，旧清单不会覆盖已核验的新版链接。NAS 部署包位于 `public/downloads/`。
- 站点图片与演示视频位于 `assets/` 和 `.local-art/`。四张版画来自大都会艺术博物馆公共领域藏品，分别是 [wave.jpg](https://www.metmuseum.org/art/collection/search/45434)、[bridge.jpg](https://www.metmuseum.org/art/collection/search/55433)、[mountain.jpg](https://www.metmuseum.org/art/collection/search/55369) 和 [coast.jpg](https://www.metmuseum.org/art/collection/search/56357)。

使用 `npm run build --prefix promo/prototypes/manga-desk` 构建到 `dist/`。使用 `npm run preview --prefix promo/prototypes/manga-desk` 可在本地预览生产构建。部署配置见仓库根目录的 README。
