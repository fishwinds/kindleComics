"""Isolated helper run via stdin inside the library image. No external Python packages."""
import hashlib
import json
import os
import re
import shutil
import sqlite3
import sys
import time
import urllib.request
from contextlib import closing
from pathlib import Path
from uuid import uuid4

ACTIVE = ('queued', 'running', 'leased', 'waiting_ai', 'pause_requested', 'cancel_requested',
          'downloading', 'uploading', 'processing', 'converting')
TABLES = ('jobs', 'export_tasks', 'source_jobs', 'source_job_items', 'translation_jobs',
          'translation_worker_tasks', 'language_export_tasks', 'ai_export_tasks',
          'ai_preview_tasks', 'detail_jobs', 'source_recovery_tasks', 'translation_previews')


def idle(db):
    for name in TABLES + ('source_encoding_items',):
        field = 'state' if name == 'source_encoding_items' else 'status'
        if db.execute(f"SELECT 1 FROM {name} WHERE {field} IN ({','.join('?' for _ in ACTIVE)}) LIMIT 1",
                      ACTIVE).fetchone():
            return False
    # Upload can already be closed while background OCR or metadata review is still queued.
    if db.execute("""SELECT 1 FROM manual_import_reviews r JOIN books b ON b.id=r.book_id
                     WHERE r.background=1 AND b.trashed=0 AND b.source_rel IS NOT NULL LIMIT 1""").fetchone():
        return False
    return not db.execute('SELECT 1 FROM import_tasks WHERE upload_deadline>? LIMIT 1',
                          (time.time(),)).fetchone()


def probe(endpoint, headers=None):
    req = urllib.request.Request('http://127.0.0.1:4987/api/' + endpoint, headers=headers or {})
    with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req, timeout=10) as response:
        return json.load(response)


def check_idle(db, legacy=False):
    token = os.getenv('MANGA_BACKEND_STARTUP_ID')
    if not token and not legacy:
        raise RuntimeError('missing device probe token')
    if not idle(db) or (token and probe('desktop/active-device-jobs', {'X-KindleComics-Desktop': token})['count'] != 0):
        sys.exit(42)


def schema(db):
    rows = db.execute("""SELECT type,name,tbl_name,sql FROM sqlite_master
                         WHERE name NOT LIKE 'sqlite_%' ORDER BY type,name""").fetchall()
    return hashlib.sha256(json.dumps([db.execute('PRAGMA user_version').fetchone(), rows]).encode()).hexdigest()


def matches(plan, running):
    if len(running) not in (1, 2):
        raise RuntimeError('missing or duplicate services')
    for name, actual in zip(('manga', 'nas-ai'), running):
        spec = plan['services'][name]
        mounts = {m['Destination']: m for m in actual['Mounts']}
        env = dict(line.split('=', 1) for line in actual['Config']['Env'] if '=' in line)
        for key, value in spec['environment'].items():
            if env.get(key) != value:
                raise RuntimeError('configuration changed')
        for port in spec.get('ports', ()):
            key = f"{port['target']}/{port.get('protocol', 'tcp')}"
            if actual['HostConfig']['PortBindings'][key] != [
                    {'HostIp': port['host_ip'], 'HostPort': str(port['published'])}]:
                raise RuntimeError('port binding changed')
        for volume in spec['volumes']:
            live = mounts[volume['target']]
            if live['Type'] != volume['type'] or live['RW'] == volume.get('read_only', False):
                raise RuntimeError('mount type changed')
            if volume['type'] == 'bind':
                if live['Source'] != volume['source']:
                    raise RuntimeError('directory changed')
            elif live['Name'] != plan['volumes'][volume['source']]['name']:
                raise RuntimeError('model volume changed')
        if set(mounts) != {m['target'] for m in spec['volumes']}:
            raise RuntimeError('unexpected mount')


def snapshot(db, path):
    folder = Path('/app/library/.release-backups')
    folder.mkdir(mode=0o700, exist_ok=True)
    if folder.is_symlink() or shutil.disk_usage(folder).free < path.stat().st_size + 512 * 1024**2:
        raise RuntimeError('backup storage not safe or full')
    target = folder / (time.strftime('auto-%Y%m%d-%H%M%S-', time.gmtime()) + uuid4().hex + '.sqlite3')
    target.touch(mode=0o600, exist_ok=False)
    with closing(sqlite3.connect(target)) as copy:
        db.backup(copy)
        if copy.execute('PRAGMA integrity_check').fetchall() != [('ok',)]:
            raise RuntimeError('snapshot integrity check failed')
        print(schema(copy), target.name)


def notify(db, result, version):
    from webapp.access import uid
    db.create_function('member_id', 0, uid)
    level, message = {
        'busy': ('warning', '有任务正在运行，本轮已推迟，下次定时检查时重试。'),
        'ok': ('info', '升级完成，书库与已启用的运算服务通过检查。'),
        'failed': ('error', '准备或检查失败，未切换版本。请查看 guard 日志。'),
        'rollback': ('error', '新版本未通过检查，已恢复原镜像。数据库备份位于 .release-backups。'),
        'manual': ('error', '自动恢复未完成，已暂停更新。请检查数据库结构、备份与容器日志。'),
    }[result]
    # Limit repeated notices to one per day per result and release.
    title = 'NAS 自动更新' + (' · ' + version if re.fullmatch(r'\d+\.\d+\.\d+', version) else '')
    key = 'message:auto-' + result + '-' + title + time.strftime('-%Y%m%d', time.gmtime())
    with db:
        db.execute("""INSERT OR IGNORE INTO notification_messages(id,module,level,title,body)
                      VALUES(?, 'system', ?, ?, ?)""", (key, level, title, message))


def run(args):
    from webapp.runtime import library_root
    if args[0] == 'config':
        plan, actual = json.load(sys.stdin)
        matches(plan, actual)
        return
    path = (library_root() / 'data/library.sqlite3').resolve(strict=True)
    path.relative_to(Path('/app/library').resolve(strict=True))
    op = args[0]
    mode = 'rw' if op == 'notify' else 'ro'
    with closing(sqlite3.connect(path.as_uri() + '?mode=' + mode, uri=True, timeout=5)) as db:
        if op == 'notify':
            notify(db, args[1], args[2])
        elif op in ('idle', 'manual', 'backup'):
            check_idle(db, op == 'manual')
            if op == 'backup':
                snapshot(db, path)
        elif op in ('schema', 'verify'):
            if db.execute('PRAGMA quick_check').fetchall() != [('ok',)]:
                raise RuntimeError('database quick_check failed')
            ident = f'{path.stat().st_dev}-{path.stat().st_ino}'
            if op == 'schema':
                print(schema(db), ident)
                return
            status = probe('status')
            if (status.get('scan_ok') is not True or status.get('library_kind') != 'docker'
                    or status['release'].get('version') != args[1]
                    or status['release'].get('commit') != args[2] or ident != args[3]):
                raise RuntimeError('database identity, release or scan mismatch')
            if probe('desktop/active-device-jobs', {
                    'X-KindleComics-Desktop': os.environ['MANGA_BACKEND_STARTUP_ID']})['count'] < 0:
                raise RuntimeError('device status unavailable')
        else:
            raise ValueError('unknown operation')


if __name__ == '__main__':
    try:
        run(sys.argv[1:])
    except Exception as exc:
        print('KindleComics probe:', sys.argv[1], type(exc).__name__, file=sys.stderr)
        sys.exit(1)
