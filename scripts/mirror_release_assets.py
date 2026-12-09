"""Verify and package Windows installer media for the Cloudflare R2 mirror."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import zipfile
from datetime import datetime, timezone
from pathlib import Path


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(4 * 1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def load_installer_checksums(folder: Path) -> dict[str, dict]:
    expected: dict[str, dict] = {}
    for manifest_path in folder.glob("*.SHA256.json"):
        manifest = json.loads(manifest_path.read_text(encoding="utf-8-sig"))
        for entry in manifest.get("files", []):
            expected[entry["name"]] = entry
    if not expected:
        raise ValueError("Windows installer checksum manifests are missing")
    return expected


def build_media(folder: Path, tag: str, max_bytes: int = 8_000_000_000) -> dict:
    if not re.fullmatch(r"v\d+\.\d+\.\d+", tag):
        raise ValueError("Release tag must use vMAJOR.MINOR.PATCH")

    expected = load_installer_checksums(folder)
    setup_files = sorted([*folder.glob("*.exe"), *folder.glob("*.bin")])
    if not setup_files:
        raise ValueError("No Windows setup files were downloaded")

    assets = {}
    for flavor in ("Lite", "Full"):
        flavor_files = sorted(
            path for path in setup_files
            if f"-Windows-x64-{flavor}-Offline-Setup" in path.name
        )
        installer_name = f"KindleComics-{tag[1:]}-Windows-x64-{flavor}-Offline-Setup.exe"
        if installer_name not in {path.name for path in flavor_files}:
            raise ValueError(f"{flavor} Windows installer is missing")

        sidecar_name = installer_name.removesuffix(".exe") + ".SHA256.json"
        sidecar = folder / sidecar_name
        if not sidecar.is_file():
            raise ValueError(f"Installer checksum sidecar is missing: {sidecar_name}")
        sidecar_manifest = json.loads(sidecar.read_text(encoding="utf-8-sig"))
        for entry in sidecar_manifest.get("files", []):
            release_entry = expected.get(entry["name"])
            if not release_entry or release_entry != entry:
                raise ValueError(f"Installer sidecar disagrees with the release checksum manifest: {entry['name']}")
        if sidecar_name not in expected:
            expected[sidecar_name] = {
                "name": sidecar_name,
                "size": sidecar.stat().st_size,
                "sha256": sha256(sidecar),
            }

        for path in [*flavor_files, sidecar]:
            entry = expected.get(path.name)
            if not entry:
                raise ValueError(f"No checksum manifest entry for {path.name}")
            if path.stat().st_size != entry["size"] or sha256(path) != entry["sha256"]:
                raise ValueError(f"Checksum verification failed for {path.name}")

        media_name = f"KindleComics-{tag}-Windows-x64-{flavor}-Offline-Media.zip"
        media_path = folder / media_name
        with zipfile.ZipFile(media_path, "w", compression=zipfile.ZIP_STORED, allowZip64=True) as archive:
            for path in [*flavor_files, sidecar]:
                archive.write(path, path.name)

        digest = sha256(media_path)
        assets[media_name] = {
            "key": f"kindlecomics/windows/{tag}/{media_name}",
            "size": media_path.stat().st_size,
            "sha256": digest,
        }

        media_sidecar_name = media_name.removesuffix(".zip") + ".SHA256.json"
        media_sidecar = folder / media_sidecar_name
        media_sidecar.write_text(json.dumps({
            "name": media_name,
            "size": media_path.stat().st_size,
            "sha256": digest,
        }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        assets[media_sidecar_name] = {
            "key": f"kindlecomics/windows/{tag}/{media_sidecar_name}",
            "size": media_sidecar.stat().st_size,
            "sha256": sha256(media_sidecar),
        }

    total_bytes = sum(asset["size"] for asset in assets.values())
    if total_bytes > max_bytes:
        raise ValueError(f"Windows installers exceed the {max_bytes} byte R2 cap ({total_bytes} bytes)")

    index = {
        "schema": 1,
        "tag": tag,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "total_bytes": total_bytes,
        "max_bytes": max_bytes,
        "assets": assets,
    }
    (folder / "active.json").write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return index


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("folder", type=Path)
    parser.add_argument("tag")
    parser.add_argument("--max-bytes", type=int, default=8_000_000_000)
    args = parser.parse_args()
    index = build_media(args.folder, args.tag, args.max_bytes)
    print(json.dumps({"tag": index["tag"], "assets": len(index["assets"]),
                      "bytes": index["total_bytes"]}, ensure_ascii=False))


if __name__ == "__main__":
    main()
