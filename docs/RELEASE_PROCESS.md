# 三端增量更新与发布

用户通知发布时，先确定唯一的源码 Git 提交和版本号。Windows、macOS、Docker 各自用这个提交构建、验收和上线。版本号写在 `desktop/version.py`，并用于 GitHub 的 `vX.Y.Z` 和 Docker Hub 的 `X.Y.Z` 标签。一旦公开，同一版本的资产和镜像保持不变，修订走新版本。

| 平台 | 原有方式 | 首包及后续差分 |
| --- | --- | --- |
| Windows x64 | 已支持签名清单、核心文件差分、安装时任务保护和健康检查回滚 | 每版交付独立安装器和完整核心；差分只面向上一个正式 Windows 核心版本，其他可应用内升级的版本经用户确认下载完整核心 |
| macOS Apple 芯片 | 手工替换应用 | 系统设置「桌面应用」用 Sparkle 查找并安装更新；首次发布签名应用和签名 appcast；之后同时打包差分和完整 ZIP，Sparkle 按来源版本选择 |
| Docker linux/amd64 | NAS 从源码重建 | Docker Hub 发布 OCI 镜像，拉取时复用旧层；系统设置「漫画书库路径」显示当前版本和源码提交，管理员在宿主机按 digest 更新，重建容器并检查健康 |

三个入口都保留各平台的数据目录。Windows 和 macOS 安装程序更新后重新启动应用，Docker 切换容器时会短暂停机。Docker 网页负责展示版本和发布入口，镜像操作由有 Docker 权限的主机管理员执行。

## 桌面更新检查

客户端按 `kindlecomics.cc` → `kindlecomics.pages.dev` → `kindlecomics.vercel.app` → GitHub Releases 的顺序读取版本资料。有可用的签名清单或 appcast 时结束查询。

首次上线时，将宣传站源码目录中的 `functions/`、`api/` 和 `update-feed.js` 与网站源码一同发布。Cloudflare Pages 从构建根目录读取 `functions/`，Vercel 读取 `api/`。网站仍运行 `npm run build` 并使用 `dist` 作为静态输出。部署后通过三个域名分别请求 `/api/updates/windows.json` 和 `/api/updates/appcast-macos.xml`，有正式 Release 后应得到 JSON 与签名 XML。Windows 清单及签名分别由 `/api/updates/manifest.json?tag=vX.Y.Z` 和 `/api/updates/manifest.sig?tag=vX.Y.Z` 返回，逐字节核对 Release 资产。根域跳转到 `www` 时应保留路径。使用安装包验收网站可用、逐站故障和 GitHub 回退。

接口从 GitHub 最新正式 Release 即时读取元数据，并允许边缘缓存至多 60 秒。后续将两个平台的安装包、更新资产及元数据放进同一正式 Release，再发布为 Latest。两个网站随下一次请求取得新版本，不需要为每次桌面发布重新部署网站。

## 官网安装包与镜像

- GitHub Releases 保存正式原件。Windows 单文件安装包为 `KindleComics-X.Y.Z-Windows-x64-Setup.exe`，发布时附 `Setup.SHA256.json`。macOS 归档为 `KindleComics-X.Y.Z-macOS-arm64.zip`，附同名 `.zip.sha256`。官网仅展示最新正式 Release 已上传的预期文件。旧 Windows 分卷在 GitHub 指向该版本的完整资产列表。
- 官网按平台确认同一版本的镜像文件可用。「自动」依次选择 Cloudflare R2、Vercel Blob、GitHub。访客也可以手动选择已上线的镜像，所选镜像缺少某个安装包时，该安装包仍可从 GitHub 下载。Docker 镜像的发布与拉取在 Docker Hub。
- Cloudflare R2 与 Vercel Blob 镜像均由对应的 GitHub Actions 手动触发。R2 使用现有下载 Worker，验证文件后在 8 GB 模式下保留当前镜像。完整说明及设置项见 [下载分发](../workers/downloads/README.md)。
- Vercel Blob 使用专用公开 Store。将写入令牌存为 GitHub Actions Secret `BLOB_READ_WRITE_TOKEN`，将 Store 的公开根地址设为两个网站构建的 `VITE_DOWNLOAD_BLOB_BASE`，重新部署后才会出现 Vercel 下载源。令牌不进入网站配置、源码或构建产物。
- Vercel 工作流将整个 Store 的当前对象与新包合计限制为 **900,000,000 字节**，保留约 100 MB 余量。它先验 GitHub 安装包，再预估空间。空间足够才会清理本项目的旧镜像并上传当前版。其他对象计入容量并保留。镜像轮换时 GitHub 和 R2 仍可下载。这个限制以该 Store 为范围，其他 Store 和传输用量在 Vercel Usage 单独查看。
- 镜像同步后逐平台、逐域名检查选择器、同版本下载地址和实际文件 SHA-256。Vercel 上传失败可用同一标签重新触发，已完整上传且尺寸匹配的当前版本文件复用。

## 构建和验收

1. **冻结源码。**确认所需改动均已提交，记录完整 Git SHA。Docker 和 macOS 用 `git archive` 导出构建所需文件；Windows 可在构建机现有目录构建，前后校验所有构建输入与同一提交一致。不得携带书库、文件浏览记录、运行数据库、网站登录资料、`.env` 或签名私钥。
2. **Windows。**运行 `scripts/build_desktop.ps1 -LiteOnly`。用 `python -m desktop.release_build --version X.Y.Z --core-version X.Y.Z --source-commit <SHA> --core <新核心目录> --key <私钥路径> --out <交付目录>` 生成 `manifest.json`、`manifest.sig` 和完整核心分卷。基线取上一个包含 Windows 核心的正式发布，以其签名清单的 `components.core.version` 和归档的原始核心目录为准。只传一次 `--delta-from 旧版号=该版归档核心目录`。首发、缺少该版原始核心、差分不小于完整核心时，省略这个参数并交付完整核心。核对最终清单的差分来源至多一个。
   - 用独立安装器在空目录验证首装和启动，核对安装器的哈希和依赖许可。独立安装器也用于手动修复。
   - 有差分时，用上一个正式 Windows 核心验证检查更新、差分替换、重启、书库保留和失败回滚。
   - 用能验证当前签名的更早版本和已修改过的基线核心分别验收完整核心回退。确认前应显示完整下载大小并等待用户确认，确认后沿用应用内安装流程。
   - 用装有插件和模型的测试书库分别验证安装器覆盖升级和应用内更新。新版应直接使用已有插件、设置和书库。核对原稿、成品书与数据库，并实际打开书和成品。
   - 在隔离安装中打开卸载器。已安装的插件默认勾选，移出书库默认不勾选。按默认选项卸载后核对原稿、成品书和数据库。手动勾选书库并二次确认后，检查同盘可恢复目录中的书库。
3. **macOS。**原生 arm64 构建时启用 `MANGA_MAC_SPARKLE=1`，将 `MANGA_MAC_RELEASE_COMMIT` 设为源码 SHA，指定 `MANGA_MAC_SIGN_IDENTITY` 为 Developer ID Application，`MANGA_MAC_NOTARY_PROFILE` 为 notarytool Keychain profile，再运行 `bash scripts/build_macos.sh <构建目录>`。把新旧公开版本 ZIP 留在同一 appcast 工作目录，用随构建固定版本的 Sparkle `generate_appcast --ed-key-file <私钥路径> --download-url-prefix https://github.com/fishwinds/kindleComics/releases/download/vX.Y.Z/ <目录>` 生成本版 `appcast-macos.xml`。发布本版 ZIP、差分和签名后的 appcast。验证 Gatekeeper、首次启动、旧版原生更新窗口、差分安装和数据保留，签名生成后避免手改 appcast。首次发布无法从已有公开 Sparkle 版升级，应先用隔离的两版本实测差分。macOS 未归档的开发版需要先安装首包。
4. **Docker。**从相同提交构建 `linux/amd64` 镜像，传入 `RELEASE_VERSION=X.Y.Z` 和 `RELEASE_COMMIT=<SHA>`，保留前一版构建缓存和镜像 digest。用隔离卷检查健康、`/api/status` 和版本显示，再用旧库的测试副本检查增量拉取、数据保留、升级失败及恢复。新用户用发布中随附的 Compose 配置和 digest 启动。

三端都用样书检查书架、封面加载、阅读和一个常用导出场景。macOS 替换 `.app` 和 Docker 重建容器后也要复用原书库、配置及已有的外部工作站，实际打开旧成品。验收记录区分应用构建、首次安装、差分升级、公共地址复核和 NAS 生产环境。补丁如果没有匹配或比完整包更小的差分，先记录原因和实际回退方式。

## 上线和追溯

- GitHub 的 `fishwinds/kindleComics` 是公开分发仓库。上传并核对同一草稿中的 Windows 和 macOS 资产、签名、哈希及变更说明。发布正文记完整源码 Git SHA、各端验收结论和 Docker 镜像引用。公开仓库的标签指向该仓库的分发记录，实际构建 SHA 来自本地源码仓库。
- Docker Hub 的 `fishwinds/kindlecomics` 发布版本标签。记录仓库返回的 `sha256` digest，再从仓库验证平台、版本和 OCI 源码提交标签。补丁继续使用版本标签供查找、固定 digest 供安装。
- 公开发布无须部署生产 NAS 或更新 Cloudflare。宣传站、R2 文件镜像和 NAS 都分别按用户通知执行。GitHub 的 R2 镜像工作流采用手动触发。
- 发布后将实际日期、Git SHA、各端链接、哈希或 digest、支持的差分来源和未完成的验收记进本文件，创建独立 Git 提交。发行前的开发签名与公证材料保存在构建机的私有凭据位置。

## Docker 宿主机更新

保留现有 `.env` 和书库挂载路径。在有 `compose.yaml`、`compose.release.yaml` 和 `docker/update-release.sh` 的项目目录，先等当前书库任务完成，再运行 `bash docker/update-release.sh fishwinds/kindlecomics@sha256:<发布页给出的摘要>`。已有部署沿用相同 Compose 项目名；新安装先从 `.env.example` 建立自己的 `.env`。脚本在替换前备份 SQLite，等待容器健康检查。同一 SQLite schema 下健康检查失败时尝试恢复旧镜像；schema 变化或无法确定时保留备份，等待管理员判断。该备份只覆盖 SQLite，发布前按既有 NAS 流程备份和验证文件卷。

## 发布记录

初始包发布后记录最终产物、平台和验收结果。
