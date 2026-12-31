# KindleComics · NAS 一键部署

适用于 Linux x86-64 NAS 和 Docker Compose V2。使用脚本时需支持 `docker compose up --wait`。在 NAS 上将部署包解压到固定的独立目录，在该目录打开终端，选择一条命令。

| 模式 | 命令 | 运行内容 |
| --- | --- | --- |
| 仅书库（默认） | `sh deploy.sh main` | 书架、阅读、下载、导出，可连接外部 AI 工作站 |
| 书库和 NAS 本机 AI | `sh deploy.sh ai` | 书库和一个独立的 CPU 运算容器 |
| 书库和自动更新 | `sh deploy.sh main-auto` | 书库、Watchtower、更新检查服务 |
| 书库、NAS 本机 AI 和自动更新 | `sh deploy.sh ai-auto` | 书库、CPU 运算、Watchtower、更新检查服务 |

首次运行脚本自动生成 `.env`，其中有独立的运算令牌和初始远程桌面密码。已有文件会保留。请备份此文件并限制读取权限。不要把它上传到公共仓库。

启动后打开 `http://NAS的局域网IP:4987`，按页面提示设置管理员。远程桌面端口默认 6080，仅供受信任的局域网使用。默认监听所有网卡，请在 NAS 防火墙里限制访问范围，不要直接映射到公网。已有相同端口的服务时，请先在 `.env` 修改 `MANGA_PORT` 和 `MANGA_VNC_PORT`。

## 选择或切换模式

- 安装 AI 时，在「系统设置 → AI 运算管理 → NAS 组件管理」选择需要的高清化、OCR 或翻译组件。模型按需下载。可把匹配组件清单的分卷放在 `offline-components/`，供容器只读访问。未安装模型时，运算容器可以在线，但不会接收模型任务。
- 从仅书库切换到双容器，在原目录运行 `sh deploy.sh ai`。需要切回时，等待运算任务完成并运行 `sh deploy.sh main`。脚本会停止 AI 容器并保留模型，重新启用时可以复用。
- 文字翻译使用的语言模型需另行配置。这个 CPU 镜像不含 CUDA 环境或大语言模型。
- 默认书库位于 `./library`，AI 模型位于项目的 `nas-ai-models` 数据卷。AI 服务通过容器网络连接书库，不发布主机端口，也不挂载书库目录。请保留项目名称、目录、`.env` 和模型卷，不要使用 `down -v`。迁移旧书库前请备份，避免两个书库服务同时写同一个目录。

## 自动更新与保护

固定模式适合希望自行决定更新时间的用户。自动模式需使用脚本，要求本机 Docker Engine、Linux 套接字 `/var/run/docker.sock`、Compose V2 和可访问 Docker Hub 的网络。建议使用 Docker Engine 24 或更高版本。仅在信任项目文件与镜像时启用，任何能改写这些文件的人都可能获得宿主机管理权限。请限制安装目录的写入权限，并为书库和配置做独立备份。

- 首次安装使用本包固定的版本和摘要。自动模式启动时立即检查一次，以后由 Watchtower 每天北京时间 04:00 触发。修改 `.env` 中的 `KC_SCHEDULE` 后重新运行原命令即可改时间。可随时执行 `sh deploy.sh check`。检查期间可能短暂停服。
- Watchtower 仅监测本项目的 guard 服务，通过检查前钩子触发。它不直接替换应用。启动日志中同时使用 monitor-only 和 no-pull 的提示符合此配置。guard 调用本机 Docker 拉取 `stable`，确认版本递增、主容器与已启用的 AI 镜像版本及源码提交一致，按当次解析出的摘要切换。不会自动下载未启用的 AI 容器。两个辅助服务按摘要固定，更新它们需要新版部署包。
- 下载、导入上传、导出、高清化、翻译、原稿处理、Kindle 设备任务排队或执行时推迟至下次检查。检查失败时停止切换。检查与停服之间仍有短暂间隔，尽量避开任务高峰。请把端口、令牌和目录配置放入 `.env`，避免依赖临时终端变量。
- 替换前检查空间，在书库挂载根目录的 `.release-backups/` 生成 SQLite 快照并检查完整性。快照不包含漫画文件或模型。主容器先通过健康、版本、原数据库身份、快速完整性及扫描检查，再启动并检查 AI 容器。更新结果会尝试写入「通知」，服务不可用时请检查日志。
- 健康检查失败时，只有原库文件身份、版本及数据库结构指纹一致，才会尝试恢复旧镜像。不会用快照自动覆盖用户数据。旧镜像和快照需要管理员自行管理，请注意磁盘余量。

### 查看日志与手动处理

如果网络不通或 Docker Hub 暂时没有 `stable` 标签，自动模式保留当前服务，在下次定时检查时重试。手动执行 `sh deploy.sh check` 时，退出码 3 表示拉取失败。

```sh
docker ps -a --filter label=com.docker.compose.service=guard
# 将 myproject-guard-1 换成上一行列出的本项目容器名
docker logs --tail 80 myproject-guard-1
```

遇到 `pending` 时，停止再次部署。在安装目录执行 `docker ps -a`，查找该项目的 guard 容器，再用 `docker exec <guard容器名> cat /state/pending` 查看旧镜像、快照名、结构指纹和目标版本。先备份当前文件卷、数据库和配置。核对数据库迁移是否兼容，再选择与当前库匹配的版本，或在独立副本上验证快照恢复。确认书库可读、任务和 AI 正常后，为记录文件改用唯一的归档名称并保留它，随后执行 `sh deploy.sh check`。不要手工清空状态卷。

### 关闭自动更新或切换模式

在原目录执行 `sh deploy.sh main` 或 `sh deploy.sh ai` 会停止两项自动更新服务，保持当前应用版本。切换前让任务结束。已使用旧版一键包的用户可在原项目备份后更新部署文件，保留 `.env`、`.kc-probe`、书库与模型卷。源码构建、离线安装、自定义挂载或旧项目名不同的环境请先单独规划迁移，新建项目不得同时挂载旧库运行。

## 手动使用 Compose 或 NAS 图形界面

先创建书库目录（默认 `./library`），确认磁盘已挂载。将 `.env.example` 复制为 `.env`，设置 8 个可见 ASCII 字符的 `MANGA_VNC_PASSWORD`。启用 AI 时另填至少 32 个随机字符的 `MANGA_NAS_WORKER_TOKEN`。请勿使用管理员密码。

| 操作 | 命令 |
| --- | --- |
| 仅启动书库 | `docker compose up -d manga` |
| 启动书库与 AI | `docker compose --profile ai up -d` |
| 停止 AI 并保留模型 | `docker compose --profile ai stop nas-ai` |
| 查看服务状态 | `docker compose --profile ai ps` |

支持 Compose Profiles 的图形界面可导入 `compose.yaml` 和 `.env`。启用双容器时设置 `COMPOSE_PROFILES=ai`。切回单容器时请先停止已运行的 `nas-ai`，再取消该变量。若界面不支持 Profiles，使用上方终端命令。

## 镜像

- [fishwinds/kindlecomics:0.2.0](https://hub.docker.com/r/fishwinds/kindlecomics/tags?name=0.2.0)
- [fishwinds/kindlecomics-ai:0.2.0](https://hub.docker.com/r/fishwinds/kindlecomics-ai/tags?name=0.2.0)

两个镜像的应用源码提交均为 `914931537384ad5fd0b6766cedb3bbca2d295482`。Compose 按摘要固定镜像。只用书库时无需下载 AI 镜像。
