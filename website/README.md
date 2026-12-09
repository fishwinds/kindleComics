# KindleComics 宣传页原型

直接用浏览器打开 `index.html`，或者从仓库根目录启动静态预览。

```powershell
.\.venv\Scripts\python.exe -m http.server 4176 --bind 127.0.0.1 --directory promo/website
```

预览地址为 <http://127.0.0.1:4176/>。页面只使用本目录中的 HTML、CSS、JavaScript 和图片。模拟下载漫画会把卷册加入首页转换清单，刷新后恢复示例数据。

软件下载页位于 <http://127.0.0.1:4176/download.html>。Windows v0.1.4 安装包及 SHA256 文件从 Cloudflare Worker 的 R2 路由下载，AI 高清化和翻译插件分卷由 Worker 代理 GitHub Release。macOS 标为计划支持，Docker 提供源码入口。发布新版本时，更新页面中的版本和 Worker URL，并确认 Release / R2 镜像工作流已完成。

## 应用截图

在隔离书库运行仓库当前的应用，打开简约书架、真实书架、批量导出、在线漫画卷话目录、阅读器及漫画 OCR 翻译编辑器，用 Edge 截图。两种书架分别截取桌面和窄屏。在线作品及译文为预设数据。界面中的书名、卷册和对白用于展示。

## 插图来源

应用图标取自 `frontend/public/marcille-logo.png`。截图中的演示漫画使用纽约大都会艺术博物馆开放访问目录中标注为 Public Domain 的版画，原图文件保存在本目录的 `assets/`，供刷新截图时使用。

| 文件 | 大都会艺术博物馆作品 |
| --- | --- |
| `wave.jpg` | [Under the Wave off Kanagawa](https://www.metmuseum.org/art/collection/search/45434) |
| `bridge.jpg` | [Sudden Shower over Shin-Ōhashi Bridge and Atake](https://www.metmuseum.org/art/collection/search/55433) |
| `plum.jpg` | [Six Poetic Sages as Young Women at the Plum Garden at Kameido](https://www.metmuseum.org/art/collection/search/73613) |
| `mountain.jpg` | [Hodogaya on the Tōkaidō](https://www.metmuseum.org/art/collection/search/55369) |
| `coast.jpg` | [Hodogaya on the Tōkaidō](https://www.metmuseum.org/art/collection/search/56357) |
| `snow.jpg` | [Sparrow and Snow-covered Camellia](https://www.metmuseum.org/art/collection/search/56949) |

## 本地验证

- `node --check promo/website/site.js` 通过。
- `node --check promo/website/download.js` 通过。Windows Edge 验证下载页入口、安装器版本、扩展分卷与下载 URL 显示。实际文件下载需在 GitHub Release、Cloudflare Worker 与 R2 镜像部署后验证。Full 安装包含 MangaJaNai V1 模型，受非商业许可约束。
- 在 `frontend/` 运行 `node ./node_modules/vite/bin/vite.js build --outDir <预览目录>/production-shelf-build/frontend/dist` 成功，有既有资源体积提示。通过 `.venv/Scripts/python.exe -X utf8 -` 运行隔离书库和应用截图脚本。确认两种书架、实际批量导出弹窗、在线卷话目录、阅读器和编辑器正常渲染。
- 使用 `.venv/Scripts/python.exe -B -X utf8 -` 运行预览页的 Playwright 检查。Windows Edge 上验证了截图切换、放大、键盘关闭与焦点恢复，下载入库后可选中对应卷模拟导出与传输。
- 在 1440、1024、768、540、390、320 像素视口检查页面和弹窗无横向溢出。浏览器报告的脚本错误和失败资源请求均为零。检查桌面及窄屏截图，另以文件地址直接打开验证截图与弹窗。
- 未实测 Safari、实体手机和实体 Kindle。本原型独立于 NAS Docker 书库，Docker 待验范围为发布时的构建隔离。
