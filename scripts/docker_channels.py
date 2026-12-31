"""Promote the approved, paired Docker Hub release. No building or version-tag writes."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time

import requests

REGISTRY = 'https://registry-1.docker.io/v2/'
HUB = 'https://hub.docker.com/v2/'
TOKEN = 'https://auth.docker.io/token'
REPOS = ('fishwinds/kindlecomics-ai', 'fishwinds/kindlecomics')
ACCEPT = ', '.join(('application/vnd.oci.image.index.v1+json', 'application/vnd.oci.image.manifest.v1+json',
                    'application/vnd.docker.distribution.manifest.list.v2+json',
                    'application/vnd.docker.distribution.manifest.v2+json'))
VERSION = r'(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)'


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def digest(data):
    return 'sha256:' + hashlib.sha256(data).hexdigest()


def read_pair(kit):
    raw = (kit / 'compose.yaml').read_text(encoding='utf-8')
    pair = {}
    for repo in REPOS:
        items = re.findall(re.escape(repo) + r':(' + VERSION + r')@(sha256:[0-9a-f]{64})', raw)
        require(len(items) == 1, 'Expected exactly one fixed digest for ' + repo)
        pair[repo] = items[0]
    require(len({v for v, _ in pair.values()}) == 1, 'Mixed versions in Compose')
    return pair


def get_secret():
    secret = os.environ.get('DOCKERHUB_TOKEN')
    if secret:
        return secret, None
    config = Path(os.getenv('DOCKER_CONFIG', str(Path.home()/'.docker'))) / 'config.json'
    data = json.loads(config.read_bytes()) if config.exists() else {}
    server = 'https://index.docker.io/v1/'
    helper = data.get('credHelpers', {}).get(server) or data.get('credsStore')
    if helper:
        require(re.fullmatch(r'[A-Za-z0-9_.-]+', helper), 'Invalid Docker helper name')
        result = subprocess.run(['docker-credential-' + helper, 'get'], input=server + '\n',
                                text=True, capture_output=True, timeout=25)
        require(result.returncode == 0, 'Docker Hub login required in the configured credential helper')
        saved = json.loads(result.stdout)
        require(saved.get('Secret'), 'Missing Docker Hub credential')
        if saved['Username'] == '<token>':
            return None, saved['Secret']
        require(saved['Username'] == 'fishwinds', 'Unexpected Docker Hub login')
        return saved['Secret'], None
    entry = data.get('auths', {}).get(server, {})
    if entry.get('identitytoken'):
        return None, entry['identitytoken']
    if entry.get('auth'):
        user, _, password = base64.b64decode(entry['auth']).decode().partition(':')
        require(user == 'fishwinds', 'Unexpected Docker Hub login')
        return password, None
    raise RuntimeError('Docker Hub login required (DOCKERHUB_TOKEN or docker login)')


def access(repo, credentials):
    secret, refresh = credentials
    scope = 'pull,push' if secret or refresh else 'pull'
    data = {'service': 'registry.docker.io', 'scope': f'repository:{repo}:{scope}'}
    if refresh:
        data.update(grant_type='refresh_token', refresh_token=refresh, client_id='docker')
        reply = requests.post(TOKEN, data=data, allow_redirects=False, timeout=30)
    else:
        reply = requests.get(TOKEN, params=data, auth=('fishwinds', secret) if secret else None, timeout=30)
    require(reply.status_code == 200, 'Docker registry authentication failed')
    token = reply.json().get('access_token') or reply.json()['token']
    if scope == 'pull,push':
        body = json.loads(base64.urlsafe_b64decode(token.split('.')[1] + '==='))
        require(any(item['name'] == repo and 'push' in item['actions'] for item in body.get('access', ())),
                'Docker Hub push permission missing for ' + repo)
        print('Verified push permission', repo, flush=True)
    return {'Authorization': 'Bearer ' + token, 'Accept': ACCEPT}


def manifest(repo, tag, headers, optional=False):
    r = requests.get(REGISTRY + repo + '/manifests/' + tag, headers=headers, timeout=30)
    if optional and r.status_code == 404:
        return None
    require(r.status_code == 200 and digest(r.content) == r.headers.get('Docker-Content-Digest'),
            f'Invalid manifest for {repo}:{tag}, HTTP {r.status_code}')
    return r


def labels(repo, ref, headers):
    data = ref.json()
    if 'manifests' in data:
        children = [c for c in data['manifests'] if c['platform']['os'] == 'linux'
                    and c['platform']['architecture'] == 'amd64']
        require(len(children) == 1, 'Expected exactly one linux/amd64 manifest')
        child = manifest(repo, children[0]['digest'], headers)
        require(digest(child.content) == children[0]['digest'], 'Platform digest mismatch')
        data = child.json()
    key = data['config']['digest']
    r = requests.get(REGISTRY + repo + '/blobs/' + key, headers=headers, timeout=40)
    require(r.status_code == 200 and digest(r.content) == key, 'Image metadata digest mismatch')
    return r.json()['config']['Labels']


def verify_release(pair, auth):
    sources, previous, commits = {}, {}, set()
    for repo, (version, expected) in pair.items():
        source = manifest(repo, version, auth[repo])
        require(digest(source.content) == expected, 'Fixed digest mismatch for ' + repo)
        meta = labels(repo, source, auth[repo])
        require(meta['org.opencontainers.image.version'] == version, 'OCI version mismatch')
        commits.add(meta['org.opencontainers.image.revision'])
        sources[repo] = source
        print('Verified', repo, version, expected, flush=True)
        for tag in ('latest', 'stable'):
            before = manifest(repo, tag, auth[repo], optional=True)
            previous[repo, tag] = before
            if before is None or digest(before.content) == expected:
                continue
            old = labels(repo, before, auth[repo])['org.opencontainers.image.version']
            require(re.fullmatch(VERSION, old) and tuple(map(int, old.split('.'))) < tuple(map(int, version.split('.'))),
                    'Refusing downgrade or same-version replacement')
    require(len(commits) == 1 and re.fullmatch('[0-9a-f]{40}', next(iter(commits))), 'Source commits differ')
    print('Common commit', next(iter(commits)), flush=True)
    return sources, previous


def write(repo, tag, source, headers):
    require(repo in REPOS and tag in ('stable', 'latest'), 'Invalid promotion target')
    r = requests.put(REGISTRY + repo + '/manifests/' + tag, data=source.content,
                     headers={**headers, 'Content-Type': source.headers['Content-Type']},
                     allow_redirects=False, timeout=45)
    require(r.status_code == 201, f'{repo}:{tag} write failed, HTTP {r.status_code}')


def promote(pair, auth, sources, previous):
    changed = []
    try:
        # Publish AI first, and move the library stable tag last.
        for tag in ('latest', 'stable'):
            for repo in REPOS:
                current = manifest(repo, tag, auth[repo], optional=True)
                prior = previous[repo, tag]
                if current is not None and digest(current.content) == pair[repo][1]:
                    print('Already current', repo, tag, pair[repo][1], flush=True)
                    continue
                require((current is None and prior is None) or
                        (current is not None and prior is not None and current.content == prior.content),
                        'Concurrent tag change')
                changed.append((repo, tag))
                write(repo, tag, sources[repo], auth[repo])
                require(manifest(repo, tag, auth[repo]).content == sources[repo].content, 'Tag read-back failed')
                print('Promoted', repo, tag, flush=True)
    except Exception:
        for repo, tag in reversed(changed):
            original = previous[repo, tag]
            if original is not None:
                live = manifest(repo, tag, auth[repo], optional=True)
                if live is not None and live.content == sources[repo].content:
                    write(repo, tag, original, auth[repo])
                    require(manifest(repo, tag, auth[repo]).content == original.content, 'Rollback failed')
        raise


def overview(kit, credentials):
    secret, refresh = credentials
    if refresh:
        reply = requests.post(TOKEN, data={'service':'hub.docker.com', 'grant_type':'refresh_token',
                              'refresh_token':refresh, 'client_id':'docker'}, timeout=30, allow_redirects=False)
    else:
        reply = requests.post(HUB + 'auth/token', json={'identifier':'fishwinds', 'secret':secret},
                              timeout=30, allow_redirects=False)
    require(reply.status_code in (200, 201), 'Hub API needs repository edit permission')
    headers = {'Authorization': 'Bearer ' + reply.json()['access_token']}
    for repo in REPOS:
        url = HUB + 'repositories/' + repo + '/'
        description = (kit / ('AI.md' if repo.endswith('-ai') else 'MAIN.md')).read_text(encoding='utf-8')
        r = requests.patch(url, headers=headers, json={'full_description':description},
                           timeout=30, allow_redirects=False)
        require(r.status_code == 200, f'Overview edit failed for {repo}, HTTP {r.status_code}')
        for attempt in range(5):
            public = requests.get(url, params={'check':int(time.time())}, timeout=25)
            if public.status_code == 200 and public.json()['full_description'].strip() == description.strip():
                print('Verified public Overview', repo, flush=True)
                break
            time.sleep(3)
        else:
            raise RuntimeError('Public Overview read-back failed')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('mode', choices=['verify', 'publish', 'overview'])
    parser.add_argument('--version')
    parser.add_argument('--kit', type=Path, default=Path(__file__).resolve().parents[1]/'docker/hub')
    args = parser.parse_args()
    pair = read_pair(args.kit)
    if args.version:
        require(all(v == args.version for v, _ in pair.values()), 'Version differs from approved Compose')
    if args.mode == 'publish':
        require(args.version, 'Specify the approved release with --version')
        require((args.kit / 'MAIN.md').is_file() and (args.kit / 'AI.md').is_file(), 'Missing Overview files')
    credentials = get_secret() if args.mode != 'verify' else (None, None)
    if args.mode != 'overview':
        auth = {repo: access(repo, credentials) for repo in REPOS}
        sources, previous = verify_release(pair, auth)
        if args.mode == 'publish':
            promote(pair, auth, sources, previous)
    else:
        overview(args.kit, credentials)


if __name__ == '__main__':
    try:
        main()
    except RuntimeError as exc:
        sys.exit(str(exc))
    except requests.RequestException as exc:
        sys.exit('Docker Hub request failed: ' + type(exc).__name__)
