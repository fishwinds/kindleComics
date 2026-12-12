# KindleComics 宣传站源码

本分支提供漫画编辑桌的 Vite 源码和正式宣传站使用的演示素材。入口为 `promo/prototypes/manga-desk/index.html`，场景交互在 `main.js`，样式在 `style.css`。

## 本地运行

使用 Node.js 22，从仓库根目录运行以下命令。

```sh
npm ci --prefix promo/prototypes/manga-desk
npm run dev --prefix promo/prototypes/manga-desk
npm run build --prefix promo/prototypes/manga-desk
```

开发服务监听 <http://127.0.0.1:4177/>，静态构建输出位于 `promo/prototypes/manga-desk/dist/`。

## Vercel

将 Git 仓库 `fishwinds/kindleComics` 导入 Vercel，项目根目录使用仓库根目录。在 **Project Settings → Environments → Production** 选择 `promo-source` 作为生产分支。根目录的 `vercel.json` 定义依赖安装、构建命令和输出目录。配置生产分支后可在 **Deployments → Create Deployment** 选择 `promo-source` 开始部署。

`promo/website/assets/` 和 `frontend/src/support/` 提供站点引用的共享文件。此分支跟踪 `promo/prototypes/manga-desk/.local-art/` 中用于公开演示的 WebP 和 MP4，供干净检出构建使用。Cloudflare Pages 的现有部署来自 `promo-site` 分支。

## Cloudflare Pages

连接 GitHub 仓库后，将生产分支设为 `promo-source`，开启生产分支自动部署。构建配置如下。

| 设置 | 值 |
| --- | --- |
| 框架预设 | 无 |
| 根目录 | `promo/prototypes/manga-desk` |
| 构建命令 | `npm run build` |
| 构建输出目录 | `dist` |
| 生产环境变量 | `NODE_VERSION=22` |

保存构建配置和生产分支后，可从该分支发起一次部署。之后推送到 `promo-source` 的提交会触发 Pages 构建。
