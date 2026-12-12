# KindleComics 下载分发

GitHub Release 保存 Windows 与 macOS 安装包、更新资料和 AI 组件。Cloudflare R2 保存当前安装器镜像。Cloudflare Worker 从 R2 提供安装器，并把 AI 组件分卷和翻译 ZIP 的请求代理到 GitHub Release。

桌面版依次访问官网、Cloudflare Pages、Vercel 和 GitHub Releases 检查新版本，并验证签名。Windows 组件分片通过 GitHub 或 Worker 下载，仍按签名清单中的 SHA-256 校验。

## 部署 Worker

下载 Worker 名称为 `kindlecomics-downloads`，部署地址为 `https://kindlecomics-downloads.fish1989612.workers.dev`。GitHub Actions 中手动运行 `Deploy download Worker` 工作流。该工作流会在必要时创建 `kindlecomics-downloads` R2 bucket，然后发布 Worker。

GitHub Actions 需要一个 Cloudflare API Token，配置 `Workers Scripts: Edit` 和 `R2 Storage: Edit` 权限，并保存为仓库 secret `CLOUDFLARE_API_TOKEN`。Account ID 已在 `wrangler.toml` 中设置。部署前先在 Cloudflare 创建新的最小权限令牌，并仅将它保存到 GitHub Actions Secrets。

## 发布与镜像

正式发布后手动运行 `Mirror desktop release installers to R2`。工作流下载当前的 Windows 单文件安装器与 macOS 归档，也兼容 Windows 旧分卷，核对 SHA-256 后以 8,000,000,000 字节为上限上传。索引写入历史路径 `kindlecomics/windows/active.json`，Worker 通过它允许下载当前 Windows 和 macOS 资产。新对象全部上传并通过尺寸核验后，工作流才切换索引。

镜像工作流使用 R2 S3 兼容凭据。将 Access Key ID 保存为 `R2_ACCESS_KEY_ID`，Secret Access Key 保存为 `R2_SECRET_ACCESS_KEY`。凭据建议只允许访问 `kindlecomics-downloads` bucket。R2 endpoint 使用 Cloudflare account ID 对应的 `r2.cloudflarestorage.com` 地址。

R2 在切换版本后清理旧安装包。AI 高清化分卷、漫画翻译 ZIP 和应用内更新组件分片保留在 GitHub Release，由 Worker 按 allowlist 代理。

Vercel Blob 是独立的可选镜像，有单独的 `Mirror desktop release installers to Vercel Blob` 工作流和 900,000,000 字节 Store 上限。首配和切换规则见 [三端增量更新与发布](../../docs/RELEASE_PROCESS.md#官网安装包与镜像)。

## 路径和验证

- `/health` 检查 Worker 是否运行。
- `/r2/v0.1.4/<安装文件名>` 从 R2 下载当前版本的 Windows 安装器或 BIN 分卷，并支持断点续传的 Range 请求。
- `/github/v0.1.4/<允许的资产名>` 代理应用更新组件分片、AI 高清化 ZIP 和翻译 ZIP 分卷。
- `npm test` 运行 Worker 路由、资产 allowlist、R2 Range 和版本索引测试。

发布站点前，验证 `/health`、R2 安装器 HEAD/Range 请求、GitHub Release 代理以及下载页的实际资产链接。8 GB 上限为 R2 中当前镜像资产总量预留余量，工作流在覆盖前会校验新版本的文件和 SHA256。
