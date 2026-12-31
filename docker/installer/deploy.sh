#!/bin/sh
# Run inside this unpacked distribution, never source contents of a user's .env.
set -eu
cd "$(dirname "$0")"
mode=${1:-main}
case "$mode" in
  main|ai|main-auto|ai-auto|check) ;;
  *) echo "Usage: sh deploy.sh [main|ai|main-auto|ai-auto|check]" >&2; exit 2 ;;
esac
test -f compose.yaml || { echo "Missing compose.yaml" >&2; exit 1; }
docker compose version >/dev/null
if [ ! -e .env ] && [ ! -L .env ]; then
  umask 077
  secret=$(od -An -N32 -tx1 /dev/urandom | tr -d ' \n')
  password=$(head -c 48 /dev/urandom | base64 | tr -d '\n' | cut -c1-8)
  [ "${#secret}" = 64 ] && [ "${#password}" = 8 ] || exit 1
  (set -C; printf 'MANGA_VNC_PASSWORD=%s\nMANGA_NAS_WORKER_TOKEN=%s\n' "$password" "$secret" > .env)
  echo "已生成本机 .env，请妥善保存。远程桌面初始密码在该文件中。"
fi
export COMPOSE_PROFILES="" KC_DIR="$(pwd -P)"
case "$mode" in ai*) KC_AI=1 ;; *) KC_AI=0 ;; esac
export KC_AI
if [ ! -e .kc-probe ] && [ ! -L .kc-probe ]; then
  (umask 077; set -C; od -An -N32 -tx1 /dev/urandom | tr -d ' \n' >.kc-probe)
fi
KC_PROBE_TOKEN=$(cat .kc-probe)
[ "${#KC_PROBE_TOKEN}" = 64 ] || exit 1
export KC_PROBE_TOKEN
base() { docker compose --env-file .env -f compose.yaml "$@"; }
auto() { docker compose --env-file .env -f compose.yaml -f automatic.yaml "$@"; }
if [ "$mode" = check ]; then
  auto exec -T guard sh /kit/guard.sh check
  exit
fi
case "$mode" in *-auto) automatic=true ;; *) automatic=false ;; esac
compose() { if "$automatic"; then auto "$@"; else base "$@"; fi; }
compose --profile ai config --quiet
if [ "$KC_AI" = 1 ]; then
  worker_token=${MANGA_NAS_WORKER_TOKEN-}
  if [ "${#worker_token}" -lt 32 ] && ! grep -Eq '^MANGA_NAS_WORKER_TOKEN=.{32,}$' .env; then
    echo "请在 .env 设置独立的 MANGA_NAS_WORKER_TOKEN，至少 32 个随机字符。" >&2
    exit 1
  fi
fi
# Keep the current immutable image when changing modes after a scheduled upgrade.
old=$(base ps -a -q manga)
if [ -n "$old" ]; then
  docker exec -i "$old" python - manual <guard.py || {
    echo "请等待任务结束并确认书库正常后再切换。" >&2; exit 1; }
  KC_MAIN_IMAGE=$(docker inspect -f '{{.Config.Image}}' "$old")
  export KC_MAIN_IMAGE
  current=$(docker inspect -f '{{index .Config.Labels "org.opencontainers.image.version"}}' "$old")
  if [ "$KC_AI" = 1 ]; then
    echo "$current" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+$' || exit 1
    if ! grep -Fq "fishwinds/kindlecomics-ai:$current@sha256:" compose.yaml; then
      KC_AI_IMAGE="fishwinds/kindlecomics-ai:$current"
      export KC_AI_IMAGE
    fi
  fi
fi
if [ -n "$(auto ps -q guard)" ]; then
  auto exec -T guard sh /kit/guard.sh disable || exit 1
  auto stop watchtower guard
fi
if [ -z "$old" ] && [ ! -e library ]; then mkdir -m 750 ./library; fi
if [ "$KC_AI" = 1 ]; then
  compose --profile ai up -d --wait manga nas-ai
else
  if [ -n "$(base --profile ai ps -q nas-ai)" ]; then base --profile ai stop nas-ai; fi
  compose up -d --wait manga
fi
if "$automatic"; then
  auto up -d --wait guard watchtower
  auto exec -T guard sh /kit/guard.sh enable
  auto exec -T guard sh /kit/guard.sh check || {
    if [ "$?" = 3 ]; then
      echo "应用已启动，暂时无法拉取 stable，保留当前版本。下次定时检查会重试。" >&2
    else
      echo "首次检查或升级未完成。请核对 guard 日志与服务状态。" >&2
      compose --profile ai ps
      exit 1
    fi
  }
fi
compose --profile ai ps
