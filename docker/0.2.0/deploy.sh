#!/bin/sh
# Run inside this unpacked distribution, never source contents of a user's .env.
set -eu
cd "$(dirname "$0")"
mode=${1:-main}
case "$mode" in
  main|ai) ;;
  *) echo "Usage: sh deploy.sh [main|ai]" >&2; exit 2 ;;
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
# Explicit mode wins even when .env selects a profile for a graphical client.
export COMPOSE_PROFILES=""
compose() { docker compose --env-file .env -f compose.yaml "$@"; }
compose config --quiet
if [ "$mode" = ai ]; then
  worker_token=${MANGA_NAS_WORKER_TOKEN-}
  if [ "${#worker_token}" -lt 32 ] && ! grep -Eq '^MANGA_NAS_WORKER_TOKEN=.{32,}$' .env; then
    echo "请在 .env 设置独立的 MANGA_NAS_WORKER_TOKEN，至少 32 个随机字符。" >&2
    exit 1
  fi
  compose --profile ai up -d --wait
  compose --profile ai ps
else
  if [ -n "$(compose --profile ai ps -q nas-ai)" ]; then
    compose --profile ai stop nas-ai
  fi
  compose up -d --wait manga
  compose ps manga
fi
