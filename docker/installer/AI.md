# KindleComics · NAS AI 运算服务

这是 CPU 运算容器，需要配合[书库主容器](https://hub.docker.com/r/fishwinds/kindlecomics)使用。请选择下方的 `ai` 或 `ai-auto`。

**[下载四模式一键部署包](https://raw.githubusercontent.com/fishwinds/kindleComics/main/docker/installer/KindleComics-Docker.zip)** · [中文说明与校验值](https://github.com/fishwinds/kindleComics/tree/main/docker/installer) · [原版 0.2.0 部署包](https://github.com/fishwinds/kindleComics/tree/main/docker/0.2.0)

## 选择一种方式

适用于 Linux x86-64 NAS 和 Docker Compose V2。将部署包解压到固定独立目录，进入该目录，执行一条命令。

| 需要的功能 | 一键部署 |
| --- | --- |
| 仅书库 | `sh deploy.sh main` |
| 书库和本机 CPU 运算 | `sh deploy.sh ai` |
| 书库和自动更新 | `sh deploy.sh main-auto` |
| 书库、本机 CPU 运算和自动更新 | `sh deploy.sh ai-auto` |

首次运行会自动生成 `.env`。用浏览器打开 `http://NAS的局域网IP:4987` 设置管理员。远程桌面默认端口 6080，初始密码在 `.env` 中。请仅向受信任的局域网开放。端口冲突时可在 `.env` 修改 `MANGA_PORT`、`MANGA_VNC_PORT`。

书库默认保存在 `./library`，模型保存在 `nas-ai-models` 数据卷。切换模式前等待现有任务结束，在原目录执行相应命令，保持项目名、挂载、`.env` 和 `.kc-probe` 不变。请先备份，不要使用 `down -v`。已使用源码或离线部署的用户，迁移前请核对挂载和数据库，避免重复启动书库。

## 自动更新与回退

- 固定版按镜像摘要安装。自动版会额外启动 Watchtower 和 guard，首次运行和每天北京时间 04:00 检查 `stable`。也可运行 `sh deploy.sh check`。正式版本使用版本号标签，`stable` 和 `latest` 同步指向验收过的正式版。
- 下载、导入、导出、AI 处理或 Kindle 设备任务繁忙时推迟。升级前备份 SQLite，先检查书库健康、版本及扫描结果，再检查已启用的 AI。可在应用通知中查看结果。
- 新版本异常时，仅在数据库身份与结构兼容时尝试回退旧镜像，否则停止并保留现场。快照在书库挂载根目录的 `.release-backups/`。快照不包含漫画文件。请另做文件备份，并定期检查磁盘空间。
- 自动模式的两个辅助服务需要访问 Docker 套接字，权限很高。仅在信任部署文件并限制安装目录写入权限时启用。请勿再用其他自动更新工具直接替换这两个应用容器。

## AI 模型

首次启用 NAS 运算后，在书库设置中按需安装组件。可把匹配的离线分卷放入 `offline-components/`。仅书库模式无需拉取 AI 镜像。CPU 镜像不含 CUDA 和大语言模型，文字翻译需自行配置语言模型。
