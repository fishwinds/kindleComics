# kindleComics
A private manga library for e-reader such as kindle, kobo...
this is a promo website for kindleComics

## NAS 四种一键部署 · 0.2.0

[下载四模式安装包](https://raw.githubusercontent.com/fishwinds/kindleComics/main/docker/installer/KindleComics-Docker.zip) · [完整说明与更新保护](docker/installer/README.md) · [SHA-256 校验值](docker/installer/SHA256SUMS)

在 Linux x86-64 NAS 上使用 Docker Compose V2。将安装包解压到固定目录，在该目录执行一条命令。

| 功能 | 固定版本 | 启用自动更新 |
| --- | --- | --- |
| 仅书库 | `sh deploy.sh main` | `sh deploy.sh main-auto` |
| 书库和 CPU 运算 | `sh deploy.sh ai` | `sh deploy.sh ai-auto` |

自动模式另启用 Watchtower 和 guard，每天北京时间 04:00 检查正式版。任务繁忙时推迟，切换前备份 SQLite。辅助服务需访问 Docker 套接字，请先阅读权限和备份说明。首次运行后用浏览器打开 `http://NAS的局域网IP:4987` 设置管理员。

### 原版 0.2.0 部署包

[下载 Docker Compose 部署包](https://raw.githubusercontent.com/fishwinds/kindleComics/main/docker/0.2.0/KindleComics-Docker-0.2.0.zip) · [查看中文说明](docker/0.2.0/README.md)

在 Linux x86-64 NAS 上解压并进入部署目录。仅运行书库用 `sh deploy.sh main`。同时启用 CPU 运算服务用 `sh deploy.sh ai`。模型在应用内按需安装。
