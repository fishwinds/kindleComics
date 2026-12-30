# KindleComics 0.2.0 · NAS 部署

适用于 Linux x86-64 NAS 和 Docker Compose V2。使用脚本时需支持 `docker compose up --wait`。在 NAS 上将部署包解压到固定的独立目录，在该目录打开终端，选择一条命令。

| 模式 | 命令 | 运行内容 |
| --- | --- | --- |
| 仅书库（默认） | `sh deploy.sh main` | 书架、阅读、下载、导出，可连接外部 AI 工作站 |
| 书库和 NAS 本机 AI | `sh deploy.sh ai` | 书库和一个独立的 CPU 运算容器 |

首次运行脚本自动生成 `.env`，其中有独立的运算令牌和初始远程桌面密码。已有文件会保留。请备份此文件并限制读取权限。不要把它上传到公共仓库。

启动后打开 `http://NAS的局域网IP:4987`，按页面提示设置管理员。远程桌面端口默认 6080，仅供受信任的局域网使用。默认监听所有网卡，请在 NAS 防火墙里限制访问范围，不要直接映射到公网。已有相同端口的服务时，请先在 `.env` 修改 `MANGA_PORT` 和 `MANGA_VNC_PORT`。

## 选择或切换模式

- 安装 AI 时，在「系统设置 → AI 运算管理 → NAS 组件管理」选择需要的高清化、OCR 或翻译组件。模型按需下载。可把匹配组件清单的分卷放在 `offline-components/`，供容器只读访问。未安装模型时，运算容器可以在线，但不会接收模型任务。
- 从仅书库切换到双容器，在原目录运行 `sh deploy.sh ai`。需要切回时，等待运算任务完成并运行 `sh deploy.sh main`。脚本会停止 AI 容器并保留模型，重新启用时可以复用。
- 文字翻译使用的语言模型需另行配置。这个 CPU 镜像不含 CUDA 环境或大语言模型。
- 默认书库位于 `./library`，AI 模型位于项目的 `nas-ai-models` 数据卷。AI 服务通过容器网络连接书库，不发布主机端口，也不挂载书库目录。请保留项目名称、目录、`.env` 和模型卷，不要使用 `down -v`。迁移旧书库前请备份，避免两个书库服务同时写同一个目录。

## 手动使用 Compose 或 NAS 图形界面

将 `.env.example` 复制为 `.env`，设置 8 个可见 ASCII 字符的 `MANGA_VNC_PASSWORD`。启用 AI 时另填至少 32 个随机字符的 `MANGA_NAS_WORKER_TOKEN`。请勿使用管理员密码。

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
