"""Check release links, speed probes and the clipboard in a running Vite site."""

import argparse
import hashlib
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


def check_download(browser, base, width, height, light):
    touch = width < 1000
    page = browser.new_page(
        viewport={"width": width, "height": height}, has_touch=touch, is_mobile=touch, reduced_motion="reduce",
    )
    page.set_default_timeout(15_000)
    page.route("**/api/updates/**", lambda route: route.fulfill(status=404))
    if light == "day":
        page.route("**/api/updates/windows.json", lambda route: route.fulfill(json={
            "tag_name": "v0.1.9",
            "assets": [{"name": "KindleComics-0.1.9-" + suffix, "state": "uploaded"}
                       for suffix in ("Windows-x64-Setup.exe", "macOS-arm64.zip")],
        }))
    page.route("**/updates-stable/desktop.json", lambda route: route.fulfill(status=404))
    errors, probes = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def probe(route):
        request = route.request
        probes.append((request.url, request.method, request.headers.get("range")))
        headers = {"Access-Control-Allow-Origin": "*"}
        if request.method == "HEAD":
            route.fulfill(headers={**headers, "Content-Length": "4772"})
        else:
            route.fulfill(status=206, headers=headers, body=b"x" * 262144)

    for host in ("github.com", "cnb.cool", "raw.githubusercontent.com", "kindlecomics-downloads.fish1989612.workers.dev",
                 "kindlecomics.cc", "kindlecomics.pages.dev", "kindlecomics.vercel.app"):
        page.route(f"https://{host}/**", probe)
    page.route("**/r2/updates-stable/desktop.json", lambda route: route.fulfill(status=404))

    try:
        page.goto(f"{base}/?light={light}#download", wait_until="domcontentloaded")
        expect(page.locator("#desk")).to_have_attribute("aria-busy", "false", timeout=40_000)
        expect(page.locator("html")).to_have_attribute("data-light", light)
        board = page.locator(".clipboard")
        entries = board.locator(".download-platforms li")
        expect(entries.locator("strong")).to_have_text(["Windows", "macOS", "Docker"])
        desktop = board.locator("#desktop-source")
        docker = board.locator("#docker-source")
        links = board.locator(".package-link")
        dialog = page.locator("#download-dialog")
        expect(desktop).to_have_value("auto")
        options = desktop.locator("option").evaluate_all("options => options.map(o => o.value)")
        assert options == ["auto", "cnb", "cloudflare", "github", "relay"], options
        expect(desktop.locator("option")).to_have_text(["自动 · 腾讯 CNB", "腾讯 CNB · v0.2.0", "Cloudflare R2 · v0.2.0",
                                                       "GitHub · v0.2.0", "GitHub 中转 · v0.2.0"])
        assert not probes, probes
        for ctl in [*entries.all(), desktop, docker, *links.all(), *board.locator("[data-panel]").all()]:
            box = ctl.bounding_box()
            assert box and 0 <= box["x"] <= width - box["width"], box
            assert 0 <= box["y"] <= height - box["height"], box
        expect(entries.last.locator(".version")).to_have_text("v0.2.0")
        for source in options:
            desktop.select_option(source)
            prefix = {
                "cloudflare": "https://kindlecomics-downloads.fish1989612.workers.dev/r2",
                "github": "https://github.com/fishwinds/kindleComics/releases/download",
                "relay": "https://kindlecomics-downloads.fish1989612.workers.dev/github",
            }.get(source, "https://cnb.cool/fishwinds1/kindleComics/-/releases/download")
            for i, suffix in enumerate(("Windows-x64-Setup.exe", "macOS-arm64.zip")):
                url = links.nth(i).get_attribute("href")
                assert url == f"{prefix}/v0.2.0/KindleComics-0.2.0-{suffix}", url
                expect(entries.nth(i).locator(".version")).to_have_text("v0.2.0")
            expect(board.locator(".lift-board")).to_have_attribute("aria-pressed", "false")
        desktop.select_option("auto")
        board.locator('[data-panel="mac"]').click()
        expect(dialog).to_be_visible()
        expect(dialog.locator(".mac-verification")).to_be_visible()
        expect(dialog.locator(".mac-verification code")).to_have_text("b4c367589bf102372434c23dbb640214247baa3f2100296bc3a050b7e8b98af8")
        expect(dialog.locator(".mac-notes")).to_have_attribute("href", "https://github.com/fishwinds/kindleComics/releases/tag/v0.2.0#macos-首次打开")
        page.keyboard.press("Escape")
        expect(dialog).not_to_be_visible()
        assert page.url.endswith("#download")
        board.locator('[data-panel="docker"]').click()
        expect(dialog.locator("code:visible")).to_have_text(["sh deploy.sh main", "sh deploy.sh ai"])
        expect(dialog.locator('a[href*="hub.docker.com"]')).to_have_count(2)
        dialog.get_by_role("button", name="关闭").click()
        docker.select_option("raw")
        assert links.last.get_attribute("href").startswith("https://raw.githubusercontent.com/")
        docker.select_option("local")
        kit = page.request.get(links.last.evaluate("a => a.href"))
        assert kit.ok and hashlib.sha256(kit.body()).hexdigest() == "b1f183572d8c139407807e001a6f182bd80a56f67a5592fa8c46ae85a0245fdd"
        board.locator('[data-panel="speed"]').click()
        results = dialog.locator(".probe-results")
        expect(results.locator("li")).to_have_count(len(options) + 1)
        expect(results).to_contain_text("MB/s")
        expect(results).not_to_contain_text("测速中")
        assert all(method == "HEAD" or header == "bytes=0-262143" for _, method, header in probes), probes
        dialog.get_by_role("button", name="官网站点").click()
        expect(results.locator("li")).to_have_count(3)
        expect(results).not_to_contain_text("测速中")
        assert {urlsplit(url).netloc for url, _, _ in probes if urlsplit(url).path == "/"} == {
            "kindlecomics.cc", "kindlecomics.pages.dev", "kindlecomics.vercel.app"}
        dialog.get_by_role("button", name="下载源", exact=True).click()
        dialog.locator(".retest").click()
        expect(results.locator("li").filter(has_text="腾讯 CNB")).to_have_count(1)
        results.locator("li").filter(has_text="Cloudflare R2").locator("button").click()
        expect(desktop).to_have_value("cloudflare")
        expect(docker).to_have_value("local")
        expect(board.locator(".lift-board")).to_have_attribute("aria-pressed", "false")
        entries.last.locator("strong").click()
        expect(board.get_by_role("button", name="放下记事板")).to_have_attribute("aria-pressed", "true")
        board.locator('[data-panel="speed"]').click()
        page.keyboard.press("Escape")
        expect(board.locator(".lift-board")).to_have_attribute("aria-pressed", "true")
        page.keyboard.press("Escape")
        expect(board.get_by_role("button", name="拿起记事板")).to_be_focused()
        if width == 1440:
            page.goto(f"{base}/download.html#plugins", wait_until="commit")
            expect(page).to_have_url(f"{base}/#download")
            expect(entries).to_have_count(3, timeout=35_000)
            page.goto(f"{base}/#download/ai")
            expect(entries).to_have_count(3)
            page.goto(f"{base}/#upscale")
            page.get_by_role("link", name="查看下载状态").click(timeout=30_000)
            expect(page).to_have_url(f"{base}/#download")
        assert not errors, errors
        print(f"{width}×{height} {light} downloads PASS", flush=True)
    finally:
        page.close()


def check_released_downloads(browser, base, version):
    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    page.route("**/desktop.json", lambda route: route.fulfill(status=404))
    page.route("**/api/updates/windows.json", lambda route: route.fulfill(json={
        "tag_name": "v" + version, "body": "## macOS 首次打开",
        "assets": [{"name": f"KindleComics-{version}-" + suffix, "state": "uploaded"}
                   for suffix in ("Windows-x64-Setup.exe", "macOS-arm64.zip")],
    }))
    page.route(f"**/v{version}/**", lambda route: route.fulfill(
        status=404 if "/github/" in route.request.url and route.request.url.endswith(".zip") else 200,
        headers={"Access-Control-Allow-Origin": "*", "Content-Length": "12"},
    ))
    try:
        page.goto(f"{base}/#download", wait_until="domcontentloaded")
        picker = page.locator("#desktop-source")
        expect(picker).to_contain_text("GitHub · v" + version, timeout=40_000)
        expect(picker).not_to_contain_text("中转")
        expect(page.locator(".mac-notes")).to_have_attribute("href", f"https://github.com/fishwinds/kindleComics/releases/tag/v{version}#macos-首次打开")
        expect(page.locator(".download-platforms .version")).to_have_text(["v" + version, "v" + version, "v0.2.0"])
        expect(page.locator(".mac-verification")).to_have_attribute("hidden", "")
        picker.select_option("cloudflare")
        for i, suffix in enumerate(("Windows-x64-Setup.exe", "macOS-arm64.zip")):
            href = page.locator(".clipboard .package-link").nth(i).get_attribute("href")
            assert href.endswith(f"/r2/v{version}/KindleComics-{version}-{suffix}"), href
        print(version, "stable release and incomplete mirror PASS", flush=True)
    finally:
        page.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?", default="http://127.0.0.1:4178")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="msedge", args=["--enable-unsafe-swiftshader"])
        try:
            for width, height, light in ((390, 844, "night"), (1440, 900, "day"), (320, 568, "day"), (844, 390, "night")):
                check_download(browser, args.url.rstrip("/"), width, height, light)
            for version in ("0.2.1", "1.2.3"):
                check_released_downloads(browser, args.url.rstrip("/"), version)
        finally:
            browser.close()
