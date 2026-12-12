"""Verify and package desktop installer media for the Cloudflare R2 mirror."""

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
    return expected


def verify_installer_set(files: list[Path], sidecar: Path, expected: dict) -> None:
    if not sidecar.is_file():
        raise ValueError(f"Installer checksum sidecar is missing: {sidecar.name}")
    manifest = json.loads(sidecar.read_text(encoding="utf-8-sig"))
    entries = manifest.get("files", [])
    if {entry["name"] for entry in entries} != {path.name for path in files}:
        raise ValueError(f"Windows setup and {sidecar.name} list different files")
    for entry in entries:
        if expected.get(entry["name"]) != entry:
            raise ValueError(f"Installer sidecar disagrees with the release checksum manifest: {entry['name']}")
    if sidecar.name not in expected:
        expected[sidecar.name] = {
            "name": sidecar.name, "size": sidecar.stat().st_size, "sha256": sha256(sidecar),
        }
    for path in [*files, sidecar]:
        entry = expected[path.name]
        if path.stat().st_size != entry["size"] or sha256(path) != entry["sha256"]:
            raise ValueError(f"Checksum verification failed for {path.name}")


def build_media(folder: Path, tag: str, max_bytes: int = 8_000_000_000) -> dict:
    if not re.fullmatch(r"v\d+\.\d+\.\d+", tag):
        raise ValueError("Release tag must use vMAJOR.MINOR.PATCH")

    expected = load_installer_checksums(folder)
    setup_files = sorted([*folder.glob("*.exe"), *folder.glob("*.bin")])
    assets = {}
    standalone = folder / f"KindleComics-{tag[1:]}-Windows-x64-Setup.exe"
    standalone_checksum = standalone.with_suffix(".SHA256.json")
    if standalone.exists() or standalone_checksum.exists():
        if not standalone.is_file():
            raise ValueError(f"Windows installer is missing: {standalone.name}")
        verify_installer_set([standalone], standalone_checksum, expected)
        for path in (standalone, standalone_checksum):
            assets[path.name] = {
                "key": f"kindlecomics/windows/{tag}/{path.name}",
                "size": expected[path.name]["size"],
                "sha256": expected[path.name]["sha256"],
            }

    for flavor in ("Lite", "Full"):
        flavor_files = sorted(
            path for path in setup_files
            if f"-Windows-x64-{flavor}-Offline-Setup" in path.name
        )
        if not flavor_files:
            continue
        installer_name = f"KindleComics-{tag[1:]}-Windows-x64-{flavor}-Offline-Setup.exe"
        if installer_name not in {path.name for path in flavor_files}:
            raise ValueError(f"{flavor} Windows installer is missing")

        sidecar_name = installer_name.removesuffix(".exe") + ".SHA256.json"
        sidecar = folder / sidecar_name
        verify_installer_set(flavor_files, sidecar, expected)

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

    mac_archive = folder / f"KindleComics-{tag[1:]}-macOS-arm64.zip"
    mac_checksum = mac_archive.with_suffix(".zip.sha256")
    if mac_archive.exists() or mac_checksum.exists():
        if not mac_archive.is_file() or not mac_checksum.is_file():
            raise ValueError("macOS archive and its SHA-256 file must be present together")
        digest = sha256(mac_archive)
        if mac_checksum.read_text(encoding="utf-8").strip().split() != [digest, mac_archive.name]:
            raise ValueError(f"Checksum verification failed for {mac_archive.name}")
        for path, checksum in ((mac_archive, digest), (mac_checksum, sha256(mac_checksum))):
            assets[path.name] = {
                "key": f"kindlecomics/macos/{tag}/{path.name}",
                "size": path.stat().st_size,
                "sha256": checksum,
            }

    if not assets:
        raise ValueError("No desktop installers were downloaded")
    total_bytes = sum(asset["size"] for asset in assets.values())
    if total_bytes > max_bytes:
        raise ValueError(f"Desktop installers exceed the {max_bytes} byte R2 cap ({total_bytes} bytes)")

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
