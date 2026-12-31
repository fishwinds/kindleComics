#!/bin/sh
# Watchtower invokes "check" through a pre-check hook. No automatic replacement by Watchtower.
set -eu
umask 077
cd /kit
export COMPOSE_PROFILES="" COMPOSE_DISABLE_ENV_FILE=1
dc() {
  docker compose --env-file /kit/.env --project-directory "$KC_DIR" -p "$KC_PROJECT" \
    -f /kit/compose.yaml -f /kit/automatic.yaml --profile ai "$@"
}
service_id() { dc ps --all -q "$1"; }
probe() { docker exec -i "$1" python - "$2" "${3-}" "${4-}" "${5-}" </kit/guard.py; }
log() {
  line="$(date -u +%FT%TZ) $*"
  echo "$line"
  echo "$line" >/proc/1/fd/1 || :
}
healthy() { [ "$(docker inspect -f '{{.State.Status}} {{.State.Health.Status}}' "$1")" = "running healthy" ]; }
metadata() {
  docker image inspect --format '{{index .Config.Labels "org.opencontainers.image.version"}} {{index .Config.Labels "org.opencontainers.image.revision"}}' "$1"
}
image_id() { docker inspect -f '{{.Image}}' "$1"; }
notify() {
  log "$1 ${version:-}"
  id=$(service_id manga) || return 1
  probe "$id" notify "$1" "${version:-}" || log 'Notification unavailable. See /state/pending for recovery data.'
}
case ${1-} in
  serve)
    # A crash in the middle of a replacement leaves a journal. Never start a second update.
    if [ -s /state/pending ]; then
      log 'Unfinished update. Check /state/pending and the snapshots before resuming.'
    fi
    exec tail -f /dev/null ;;
  check|disable|enable) ;;
  *) exit 2 ;;
esac
exec 9>/state/lock
flock -n 9 || { log 'Update already running'; exit 1; }
if [ -s /state/pending ]; then
  log 'Incomplete update, manual review required.'
  notify manual || :
  exit 1
fi
case $1 in
  disable) echo 1 >/state/disabled; exit 0 ;;
  enable) echo 0 >/state/disabled; exit 0 ;;
esac
if [ -e /state/disabled ] && [ "$(cat /state/disabled)" = 1 ]; then exit 0; fi
[ "$KC_AI" = 0 ] || [ "$KC_AI" = 1 ] || exit 1
main=$(service_id manga)
healthy "$main" || { log 'Library is stopped or unhealthy. Skipping.'; exit 1; }
old=$(image_id "$main")
old_meta=$(metadata "$old")
old_ai=none
if [ "$KC_AI" = 1 ]; then
  ai=$(service_id nas-ai)
  healthy "$ai" || { notify failed; exit 1; }
  old_ai=$(image_id "$ai")
  [ "$(metadata "$old_ai")" = "$old_meta" ] || { notify failed; exit 1; }
elif [ -n "$(dc ps -q nas-ai)" ]; then
  log 'Unexpected running AI service. Skipping.'
  exit 1
fi
# Protect the current local content before a pull can move its last named tag.
rollback="kc-local-rollback:${old#sha256:}"
docker tag "$old" "$rollback" || { notify failed; exit 1; }
if [ "$KC_AI" = 1 ]; then
  ai_rollback="kc-local-rollback:${old_ai#sha256:}"
  docker tag "$old_ai" "$ai_rollback" || { notify failed; exit 1; }
fi

candidate() {
  repo=$1
  docker pull --quiet "$repo:stable" >&2 || return 3
  # Freeze the exact digest before stopping anything, even if another pull changes stable.
  ref=$(docker image inspect -f '{{range .RepoDigests}}{{println .}}{{end}}' "$repo:stable" |
    grep -E "^$repo@sha256:[0-9a-f]{64}$" | head -1)
  [ -n "$ref" ] && [ "$(docker image inspect -f '{{.Id}}' "$ref")" = "$(docker image inspect -f '{{.Id}}' "$repo:stable")" ] || return 1
  echo "$ref"
}
prepare() {
  # Reproducing settings from a different .env could move the book or model volume.
  {
    printf '['
    dc config --format json
    printf ','
    docker inspect "$main" ${ai:+"$ai"}
    printf ']'
  } | docker exec -i "$main" python -c "$(cat /kit/guard.py)" config || return 1
  KC_MAIN_IMAGE=$(candidate fishwinds/kindlecomics) || return "$?"
  export KC_MAIN_IMAGE
  meta=$(metadata "$KC_MAIN_IMAGE") || return 1
  echo "$meta" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+ [0-9a-f]{40}$' || return 1
  version=${meta% *}
  revision=${meta#* }
  if [ "$KC_AI" = 1 ]; then
    KC_AI_IMAGE=$(candidate fishwinds/kindlecomics-ai) || return "$?"
    export KC_AI_IMAGE
    [ "$(metadata "$KC_AI_IMAGE")" = "$meta" ] || return 1
  fi
  # A moved tag must not silently downgrade or replace an existing version.
  old_version=${old_meta% *}
  echo "$old_version" | grep -Eq '^[0-9]+\.[0-9]+\.[0-9]+$' || return 1
  [ "$(printf '%s\n%s\n' "$version" "$old_version" | sort -V | tail -1)" = "$version" ] || return 1
  [ "$version" != "$old_version" ] || [ "$old_meta" = "$meta" ] || return 1
  dc config -q || return 1
}
prepare || { code=$?; notify failed; exit "$code"; }
if [ "$old" = "$(docker image inspect -f '{{.Id}}' "$KC_MAIN_IMAGE")" ] &&
   { [ "$KC_AI" = 0 ] || [ "$old_ai" = "$(docker image inspect -f '{{.Id}}' "$KC_AI_IMAGE")" ]; }; then
  log "Up to date: $version"; exit 0
fi
[ "$version" != "$old_version" ] || { notify failed; exit 1; }
# Check twice, including after the potentially long backup.
defer() {
  if [ "$1" = 42 ]; then notify busy; exit 0; fi
  notify failed; exit 1
}
backup=$(probe "$main" backup) || defer "$?"
before=$(probe "$main" schema) || defer "$?"
[ "${backup%% *}" = "${before%% *}" ] || defer 1
identity=${before#* }
log "Backup ${backup#* }"
[ "$(service_id manga)" = "$main" ] && healthy "$main" || defer 1
if [ "$KC_AI" = 1 ]; then [ "$(service_id nas-ai)" = "$ai" ] && healthy "$ai" || defer 1; fi
probe "$main" idle || defer "$?"
printf '%s\n' "$old" "$old_ai" "$backup" "$before" "$meta" >/state/pending
finish() {
  notify "$1" || log 'Notification not delivered'
  mv /state/pending "/state/$(date -u +%Y%m%dT%H%M%S)-$1-$$"
}
up() {
  dc up --pull never --no-build --no-deps --wait --wait-timeout 240 -d "$1" || return 1
  id=$(service_id "$1") || return 1
  healthy "$id" && [ "$(image_id "$id")" = "$(docker image inspect -f '{{.Id}}' "$2")" ]
}
start_pair() {
  up manga "$KC_MAIN_IMAGE" || return 1
  probe "$(service_id manga)" verify "$1" "$2" "$identity" || return 1
  if [ "$KC_AI" = 1 ]; then up nas-ai "$KC_AI_IMAGE" || return 1; fi
  healthy "$(service_id manga)"
}
if [ "$KC_AI" = 1 ]; then
  dc stop nas-ai
  probe "$main" idle || {
    code=$?
    dc start nas-ai
    if [ "$code" = 42 ]; then finish busy; exit 0; fi
    finish failed
    exit 1
  }
fi
if start_pair "$version" "$revision"; then finish ok; exit 0; fi
log 'Replacement failed. Checking database compatibility.'
if [ "$KC_AI" = 1 ]; then dc stop nas-ai; fi
dc stop manga
current=$(service_id manga)
# Inspect with the previous, known image. Never overwrite the live database with a snapshot.
# SQLite opens the database in mode=ro but may need to recreate WAL shared memory.
if [ -n "$current" ] && now=$(docker run --rm -i --network none --volumes-from "$current" \
    --entrypoint python "$rollback" - schema </kit/guard.py) && [ "$now" = "$before" ]; then
  export KC_MAIN_IMAGE="$rollback"
  if [ "$KC_AI" = 1 ]; then export KC_AI_IMAGE="$ai_rollback"; fi
  if start_pair "$old_version" "${old_meta#* }"; then finish rollback; exit 1; fi
fi
log 'Automatic rollback unavailable. Review /state/pending and the backup. Automatic updates are paused.'
docker run --rm -i --network none --volumes-from "$current" --entrypoint python "$rollback" \
  - notify manual "$version" </kit/guard.py || log 'Notification unavailable. Manual intervention required.'
exit 1
