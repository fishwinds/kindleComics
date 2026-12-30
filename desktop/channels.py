"""Signed, independently published pointers. Also used by the public mirror job."""
import base64
import json
import re

from cryptography.hazmat.primitives.serialization import load_pem_public_key

STABLE = "updates-stable"
MAX_INDEX = 1_000_000
CNB_REPO = "fishwinds1/kindleComics"
CNB = f"https://cnb.cool/{CNB_REPO}/-/releases/download/"
GITHUB = "https://github.com/fishwinds/kindleComics/releases/download/"
WORKER = "https://kindlecomics-downloads.fish1989612.workers.dev"
SOURCES = {"cnb": CNB, "r2": WORKER + "/r2/", "github": GITHUB, "relay": WORKER + "/github/"}
TITLES = {"auto": "自动（推荐）", "cnb": "腾讯 CNB · 国内镜像", "r2": "Cloudflare R2",
          "github": "GitHub 直连", "relay": "Cloudflare 中转", "ghfast": "第三方代理 · ghfast.top"}
CHANNELS = ("desktop", "plugins")


def version(value):
    if not re.fullmatch(r"[0-9]{1,9}\.[0-9]{1,9}\.[0-9]{1,9}", value):
        raise ValueError("版本号无效")
    return tuple(map(int, value.split(".")))


def verify_index(data, public, channel):
    if len(data) > MAX_INDEX or channel not in CHANNELS:
        raise ValueError("更新索引过大或频道无效")
    envelope = json.loads(data)
    payload = base64.b64decode(envelope["payload"], validate=True)
    load_pem_public_key(public).verify(base64.b64decode(envelope["signature"], validate=True), payload)
    index = json.loads(payload)
    version(index["version"])
    tag = ("v" if channel == "desktop" else "plugins-") + index["version"]
    if (index["schema"] != 1 or index["channel"] != channel or index["tag"] != tag
            or not index["assets"] or not isinstance(index.get("notes", ""), str)):
        raise ValueError("更新索引与发布标签不一致")
    for name, item in index["assets"].items():
        if (not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_.-]{0,175}", name)
                or type(item["size"]) is not int or item["size"] <= 0
                or not re.fullmatch("[0-9a-f]{64}", item["sha256"])):
            raise ValueError("更新索引文件无效")
    return index
