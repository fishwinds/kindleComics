"""Run in the public distribution repo only. No signing keys are used here."""
import argparse
import hashlib
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import quote, urljoin, urlsplit

import requests

from desktop.channels import CNB, CNB_REPO, GITHUB, SOURCES, STABLE, verify_index, version

API = "https://api.cnb.cool"
BASE = f"/{CNB_REPO}/-/releases"
BUCKET = "kindlecomics-downloads"
PREFIX = "kindlecomics/channels"
PUBLIC = Path(__file__).resolve().parents[1] / "desktop/release_public.pem"


def sha(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def cnb(method, path, body=None, missing=False):
    url = urljoin(API, path)
    if urlsplit(url).netloc != "api.cnb.cool" or not url.lower().startswith((API + BASE).lower()):
        raise ValueError("Unexpected CNB API target")
    headers = {"Authorization": "Bearer " + os.environ["CNB_TOKEN"],
               "Accept": "application/vnd.cnb.api+json"}
    response = requests.request(method, url, headers=headers, json=body, timeout=40, allow_redirects=False)
    if missing and response.status_code == 404:
        return None
    if not 200 <= response.status_code < 300:
        raise RuntimeError(f"CNB API failed (HTTP {response.status_code})")
    if "/asset-upload-confirmation/" in url:
        return {}
    return response.json() if response.content else {}


def release(tag):
    record = cnb("GET", BASE + "/tags/" + tag, missing=True)
    if record is None:
        record = cnb("POST", BASE, {"name": tag, "tag_name": tag, "target_commitish": os.getenv("CNB_BRANCH") or "main",
                                    "prerelease": True, "make_latest": "false"})
    if record["tag_name"] != tag or record.get("draft"):
        raise ValueError("CNB version must be readable by clients")
    return record


def put_cnb(record, path, *, mutable=False):
    if mutable and (record.get("tag_name") != STABLE or path.name not in ("desktop.json", "plugins.json")):
        raise ValueError("Only stable pointers can be overwritten")
    if not mutable and any(item["name"] == path.name for item in record.get("assets") or []):
        return  # Existing immutable objects still undergo full public readback.
    target = BASE + "/" + quote(str(record["id"]), safe="") + "/asset-upload-url"
    grant = cnb("POST", target, {"asset_name": path.name, "size": path.stat().st_size, "overwrite": mutable})
    if urlsplit(grant["upload_url"]).scheme != "https":
        raise ValueError("CNB upload requires HTTPS")
    with path.open("rb") as stream:
        result = requests.put(grant["upload_url"], data=stream, allow_redirects=False, timeout=600)
    if not 200 <= result.status_code < 300:
        raise RuntimeError(f"CNB upload failed for {path.name}")
    cnb("POST", grant["verify_url"])


def verify_download(url, path, digest):
    # Probe a non-zero offset, then read and hash the entire public object.
    size = path.stat().st_size
    start = min(4096, size - 1)
    end = min(size - 1, start + 65535)
    with requests.get(url, headers={"Range": f"bytes={start}-{end}", "Accept-Encoding": "identity"},
                      timeout=60, stream=True) as response, path.open("rb") as local:
        local.seek(start)
        if (response.status_code != 206 or response.headers.get("Content-Range") != f"bytes {start}-{end}/{size}"
                or response.raw.read(end - start + 2) != local.read(end - start + 1)):
            raise ValueError(f"Range mismatch on {path.name}")
    with requests.get(url, stream=True, timeout=120, headers={"Accept-Encoding": "identity"}) as response:
        if response.status_code != 200:
            raise ValueError(f"Readback failed on {path.name}")
        actual = hashlib.sha256()
        total = 0
        for chunk in response.iter_content(1024 * 1024):
            actual.update(chunk)
            total += len(chunk)
        if total != size or actual.hexdigest() != digest:
            raise ValueError(f"Size or SHA-256 mismatch on {path.name}")


def r2_plan(index, existing, limit=8_000_000_000):
    objects = {}
    needed = {}
    for name, asset in index["assets"].items():
        key = PREFIX + "/sha256/" + asset["sha256"]
        objects[name] = dict(key=key, size=asset["size"])
        if key not in existing:
            needed[key] = asset["size"]
        elif existing[key] != asset["size"]:
            raise ValueError("R2 object size mismatch")
    if sum(existing.values()) + sum(needed.values()) + 2_000_000 > limit:
        raise ValueError("R2 capacity exceeded. Review old objects before staging; no files deleted.")
    return {"tag": index["tag"], "assets": objects}, set(needed)


def gh(*args):
    return subprocess.check_output(["gh", *args])


def github_release(tag, *, missing=False):
    # A draft cannot be fetched by the public releases/tags endpoint.
    pages = json.loads(gh("api", "--paginate", "--slurp", "repos/{owner}/{repo}/releases?per_page=100"))
    found = [item for page in pages for item in page if item["tag_name"] == tag]
    if not found and missing:
        return None
    if len(found) != 1:
        raise ValueError(f"Expected exactly one release for {tag}")
    return found[0]


def github_file(asset, path):
    with path.open("wb") as stream:
        subprocess.run(["gh", "api", "repos/{owner}/{repo}/releases/assets/" + str(int(asset["id"])),
                        "-H", "Accept: application/octet-stream"], stdout=stream, check=True)
    if path.stat().st_size != asset["size"] or "sha256:" + sha(path) != asset["digest"]:
        raise ValueError(f"GitHub readback failed on {path.name}")


def verify_candidate(index, tag, uploaded, accepted, digest):
    if tag != index["tag"] or (accepted and accepted != digest):
        raise ValueError("Unapproved version or changed index")
    if set(uploaded) - {index["channel"] + ".json"} != set(index["assets"]):
        raise ValueError("Unlisted or missing GitHub asset")
    for name, item in index["assets"].items():
        asset = uploaded[name]
        if (asset["state"] != "uploaded" or item["size"] != asset["size"]
                or "sha256:" + item["sha256"] != asset["digest"]):
            raise ValueError(f"GitHub candidate differs from signed manifest: {name}")


def prevent_regression(previous, data, channel):
    public = PUBLIC.read_bytes()
    current = verify_index(data, public, channel)
    if previous and previous != data:
        old = verify_index(previous, public, channel)
        if version(current["version"]) <= version(old["version"]):
            raise ValueError("Refusing a stale or conflicting release")


def stage(s3, index, root, uploaded, activate):
    inventory = {o["Key"]: o["Size"] for page in s3.get_paginator("list_objects_v2").paginate(Bucket=BUCKET)
                 for o in page.get("Contents", [])}
    mapping, needed = r2_plan(index, inventory)
    tag = index["tag"]
    record = release(tag)
    mapping_key = f"{PREFIX}/tags/{tag}.json"
    if mapping_key in inventory:
        if json.loads(s3.get_object(Bucket=BUCKET, Key=mapping_key)["Body"].read()) != mapping:
            raise ValueError("The R2 tag already points at different files")
    elif activate:
        raise ValueError("Stage the R2 candidate first")
    for name, item in index["assets"].items():
        path = root / name
        github_file(uploaded[name], path)
        key = mapping["assets"][name]["key"]
        if not activate:
            put_cnb(record, path)
            if key in needed:
                s3.upload_file(str(path), BUCKET, key)
                needed.remove(key)
        print(f"Verifying CNB {tag}/{name}", flush=True)
        verify_download(CNB + tag + "/" + name, path, item["sha256"])
        path.unlink()
    if not activate:
        s3.put_object(Bucket=BUCKET, Key=mapping_key, Body=json.dumps(mapping).encode(), ContentType="application/json")
    for name, item in index["assets"].items():
        path = root / name
        github_file(uploaded[name], path)
        print(f"Verifying R2 {tag}/{name}", flush=True)
        verify_download(SOURCES["r2"] + tag + "/" + name, path, item["sha256"])
        path.unlink()


def activate_channels(s3, index, pointer, draft, uploaded):
    tag, channel = index["tag"], index["channel"]
    data = pointer.read_bytes()
    stable = release(STABLE)
    key = f"{PREFIX}/{STABLE}/{pointer.name}"
    if any(a["name"] == pointer.name for a in stable.get("assets") or []):
        response = requests.get(CNB + STABLE + "/" + pointer.name, timeout=30)
        response.raise_for_status()
        prevent_regression(response.content, data, channel)
    existing = s3.list_objects_v2(Bucket=BUCKET, Prefix=key)
    if existing.get("KeyCount"):
        prevent_regression(s3.get_object(Bucket=BUCKET, Key=key)["Body"].read(), data, channel)
    github_stable = github_release(STABLE, missing=True)
    if not github_stable:
        # Keep this prerelease out of GitHub Latest.
        gh("release", "create", STABLE, "--prerelease", "--latest=false", "--notes", "Signed update indexes")
        github_stable = github_release(STABLE)
    for asset in github_stable["assets"]:
        if asset["name"] == pointer.name:
            old = pointer.with_suffix(".old")
            github_file(asset, old)
            prevent_regression(old.read_bytes(), data, channel)
    latest = github_release(tag)
    if latest["id"] != draft["id"] or {a["name"]: a["digest"] for a in latest["assets"]} != {
            k: v["digest"] for k, v in uploaded.items()}:
        raise ValueError("Draft was modified during verification")
    if latest["draft"]:
        gh("release", "edit", tag, "--draft=false", "--prerelease", "--latest=false")
    for name, item in index["assets"].items():
        path = pointer.parent / name
        github_file(uploaded[name], path)
        for prefix in (GITHUB, SOURCES["relay"]):
            verify_download(prefix + tag + "/" + name, path, item["sha256"])
        path.unlink()
    put_cnb(stable, pointer, mutable=True)
    s3.put_object(Bucket=BUCKET, Key=key, Body=data, CacheControl="no-cache", ContentType="application/json")
    gh("release", "upload", STABLE, str(pointer), "--clobber")
    for prefix in SOURCES.values():
        response = requests.get(prefix + STABLE + "/" + pointer.name, timeout=30)
        if response.status_code != 200 or response.content != data:
            raise ValueError(f"Stable pointer readback failed on {prefix}")
    if channel == "desktop":
        gh("release", "edit", tag, "--prerelease=false", "--latest")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("tag")
    parser.add_argument("--activate", metavar="ACCEPTED_SHA256")
    args = parser.parse_args()
    if (os.environ.get("GITHUB_REPOSITORY", "").lower() != "fishwinds/kindlecomics"
            or not re.fullmatch(r"(?:v|plugins-)[0-9]+\.[0-9]+\.[0-9]+", args.tag)):
        parser.error("Only the public distribution repository and versioned tags are supported")
    if args.activate is not None and not re.fullmatch("[0-9a-f]{64}", args.activate):
        parser.error("Provide the exact SHA-256 accepted in installation tests")
    draft = github_release(args.tag)
    if not draft["draft"] and not (args.activate and draft["prerelease"]):
        parser.error("Stage a draft first. Activation can resume an interrupted prerelease.")
    channel = "desktop" if args.tag.startswith("v") else "plugins"
    uploaded = {a["name"]: a for a in draft["assets"]}
    with tempfile.TemporaryDirectory() as folder:
        root = Path(folder)
        pointer = root / (channel + ".json")
        github_file(uploaded[pointer.name], pointer)
        index = verify_index(pointer.read_bytes(), PUBLIC.read_bytes(), channel)
        digest = sha(pointer)
        verify_candidate(index, args.tag, uploaded, args.activate, digest)
        import boto3
        s3 = boto3.client("s3", endpoint_url=os.environ["R2_ENDPOINT"], region_name="auto")
        stage(s3, index, root, uploaded, bool(args.activate))
        print("Verified candidate SHA-256:", digest)
        if args.activate:
            activate_channels(s3, index, pointer, draft, uploaded)


if __name__ == "__main__":
    try:
        main()
    except requests.RequestException as exc:
        # Exceptions can contain temporary upload URLs.
        raise SystemExit("Mirror request failed: " + type(exc).__name__) from None
