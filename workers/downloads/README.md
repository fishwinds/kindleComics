# KindleComics 下载分发

GitHub Release 保存 Windows 与 macOS 安装包、更新资料和 AI 组件。Cloudflare R2 保存当前安装器镜像。Cloudflare Worker 从 R2 提供安装器，并把 AI 组件分卷和翻译 ZIP 的请求代理到 GitHub Release。

桌面版依次访问官网、Cloudflare Pages、Vercel 和 GitHub Releases 检查新版本，并验证签名。Windows 组件分片通过 GitHub 或 Worker 下载，仍按签名清单中的 SHA-256 校验。

## 部署 Worker

下载 Worker 名称为 `kindlecomics-downloads`，部署地址为 `https://kindlecomics-downloads.fish1989612.workers.dev`。GitHub Actions 中手动运行 `Deploy download Worker` 工作流。该工作流会在必要时创建 `kindlecomics-downloads` R2 bucket，然后发布 Worker。

GitHub Actions 需要 Cloudflare API Token 的 Workers 脚本编辑、R2 编辑和 D1 编辑权限。仓库 Secrets 分别使用 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`。管理页登录密钥单独保存在 Worker Secrets。

## 官网三端下载统计

公开的 `GET /stats/totals` 只返回 Windows、macOS 和 Docker NAS 各自的累计次数。网站在下载按钮上异步发送 `POST /stats/event`，原链接直达对应下载源。测速、说明、换源、其他站点直链、应用升级和镜像拉取不发事件。Docker NAS 以部署 ZIP 为单位。服务不可用时显示破折号，下载仍可继续。统计从启用时开始，无法据此计算下载完成量、安装量或独立人数。

同一标签页、同一平台和版本在 15 秒内合并点击。浏览器禁止会话存储时仅在当前页面去重。D1 对相同事件的随机编号去重两分钟，后续写入会清理到期编号。按北京时间汇总到日期、平台、版本和实际下载源，库中不存 IP、设备标识或密钥。Worker 对来源、版本格式、大小和平台组合校验，用每日变更的地址摘要对写入和管理请求分别做边缘限流。客户端拦截上报、伪造请求和共享出口限流仍可能影响数字。

私人入口为官网的 `/download-admin/`。静态登录页可访问，数据只由 `GET /stats/report` 验证 Bearer 密钥后返回，并禁止缓存。登录态仅存于当前页面内存，刷新页面、退出或闲置 15 分钟后清空。日夜模式与官网使用相同的本地时段和 `?light=day`、`?light=night` 参数。顶部卡片按日期范围比较三端，平台筛选用于日周月趋势、版本分布、来源分布与 CSV 导出。周一为每周首日，CSV 按天列出汇总。

### 经授权上线

1. 在 Cloudflare 建立或复用独立的 `kindlecomics-download-stats` D1 库，将其 UUID 保存为发布仓库的 Actions **变量** `DOWNLOAD_STATS_DB_ID`。仓库中的全零 ID 仅用于本地。手动工作流在临时工作区替换 ID，先测试并执行 [D1 迁移](https://developers.cloudflare.com/workers/wrangler/commands/d1/#d1-migrations-apply)，再发布。缺少 ID 时会阻止部署。
2. 在密码管理器中生成独立的高强度随机密钥，建议 32 个随机字节编码为 64 位十六进制字符串。在已有下载 Worker 的 [Secrets](https://developers.cloudflare.com/workers/configuration/secrets/) 中设置 `DOWNLOAD_STATS_TOKEN`，轮换时覆盖同一项。不要用 Cloudflare API Token 登录，不要把密钥放进 URL、网站目录、前端构建变量或 Git。未配置或少于 32 字符时，明细接口拒绝访问。
3. 将 Worker、迁移和工作流发布到分发仓库，手动运行 `Deploy download Worker`。也可以用工作流完成前两步的首次配置。在分发仓库临时配置 Actions Secret `DOWNLOAD_STATS_BOOTSTRAP`（64 位小写十六进制），仅首次勾选 `initialize_stats`，缺少数据库 ID 时将按固定名称查找或创建 D1 库，并通过 Wrangler 将初始密钥和 Worker 一起部署。随后保存库 ID 到 `DOWNLOAD_STATS_DB_ID`，撤销临时 Secret。日常部署保持初始化选项关闭，沿用 Worker 现有密钥。
4. 确认健康检查、R2 Range、公开三项总数、匿名明细 401、带密钥读取及禁用缓存均正常。随后从官网 `promo-source` 发布前端，保留该分支的独立构建配置及 `public/download-admin/`。检查主站、Pages 和 Vercel 的实际落点与跨域授权预检。用本地环境做模拟点击，避免污染生产数字。
5. 后续桌面版本自动使用当前实际下载链接的版本和来源。更新 NAS 部署包时同步调整 `dockerVersion`、ZIP、测速大小、说明及相应测试。回退可先还原官网，再回退 Worker 代码，保留 D1 数据库。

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
