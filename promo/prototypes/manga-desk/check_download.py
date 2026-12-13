"""Check the download clipboard in a running Vite preview or live site."""

import argparse

from playwright.sync_api import expect, sync_playwright


def check_download(browser, base_url, width, height):
    touch = width < 1000
    page = browser.new_page(
        viewport={"width": width, "height": height},
        has_touch=touch,
        is_mobile=touch,
        reduced_motion="reduce",
    )
    page.route("**/api/updates/windows.json", lambda route: route.fulfill(status=404))
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    try:
        page.goto(f"{base_url}/#download")
        expect(page.locator("#desk")).to_have_attribute("aria-busy", "false", timeout=30_000)
        board = page.locator(".clipboard")
        entries = board.locator(".download-platforms li")
        expect(entries.locator("strong")).to_have_text(["Windows", "macOS", "Docker"])
        expect(entries.locator("span")).to_have_text(["测试及完善中，敬请期待... ..."] * 3)
        if touch and width < height:
            expect(entries.first.locator("span")).to_have_css("font-size", "18px")
        expect(board.locator("a, [download]")).to_have_count(0)
        for entry in entries.all():
            box = entry.bounding_box()
            assert box and 0 <= box["x"] <= width - box["width"], box
            assert 0 <= box["y"] <= height - box["height"], box

        target = entries.last.locator("strong")
        if touch:
            target.tap()
        else:
            target.click()
        expect(board.get_by_role("button", name="放下记事板")).to_have_attribute("aria-pressed", "true")
        page.keyboard.press("Escape")
        expect(board.get_by_role("button", name="拿起记事板")).to_be_focused()
        if touch:
            zoom = board.get_by_role("button", name="拿起记事板").bounding_box()
            x, y = zoom["x"] + zoom["width"] / 2, zoom["y"] + zoom["height"] + 3
            assert page.evaluate("([x, y]) => Boolean(document.elementFromPoint(x, y)?.closest('.lift-board'))", [x, y])
            page.touchscreen.tap(x, y)
            expect(board.get_by_role("button", name="放下记事板")).to_have_attribute("aria-pressed", "true")

        page.goto(f"{base_url}/download.html#plugins")
        expect(page).to_have_url(f"{base_url}/#download")
        expect(entries).to_have_count(3)
        page.goto(f"{base_url}/#download/ai")
        expect(entries).to_have_count(3)
        page.goto(f"{base_url}/#upscale")
        page.get_by_role("link", name="查看下载状态").click(timeout=30_000)
        expect(page).to_have_url(f"{base_url}/#download")
        expect(entries).to_have_count(3)
        assert not errors, errors
        print(f"{width}×{height} PASS", flush=True)
    finally:
        page.close()


def check_released_downloads(browser, base_url, width, height):
    touch = width < 1000
    page = browser.new_page(
        viewport={"width": width, "height": height}, has_touch=touch, is_mobile=touch, reduced_motion="reduce",
    )
    windows = "KindleComics-1.2.3-Windows-x64-Setup.exe"
    macos = "KindleComics-1.2.3-macOS-arm64.zip"
    page.route("**/api/updates/windows.json", lambda route: route.fulfill(json={
        "tag_name": "v1.2.3", "body": "## macOS 首次打开\n\n首次打开请使用系统设置。",
        "assets": [{"name": name, "state": "uploaded"} for name in (windows, macos)],
    }))
    page.route("**/r2/v1.2.3/**", lambda route: route.fulfill(
        status=200 if route.request.url.endswith(windows) else 404,
        headers={"Access-Control-Allow-Origin": "*", "Content-Length": "12"},
    ))
    try:
        page.goto(f"{base_url}/#download")
        board = page.locator(".clipboard")
        auto = board.get_by_role("button", name="自动")
        mirror = board.get_by_role("button", name="Cloudflare 镜像")
        github = board.get_by_role("button", name="GitHub 直连")
        windows_link = board.get_by_role("link", name="下载安装包", exact=True)
        mac_link = board.get_by_role("link", name="下载 Mac 测试版")
        mac_help = board.get_by_role("link", name="首次打开说明")
        github_path = "https://github.com/fishwinds/kindleComics/releases/download/v1.2.3/"
        worker_path = "https://kindlecomics-downloads.fish1989612.workers.dev/r2/v1.2.3/"
        expect(auto).to_have_attribute("aria-pressed", "true", timeout=30_000)
        expect(windows_link).to_have_attribute("href", worker_path + windows)
        expect(mac_link).to_have_attribute("href", github_path + macos)
        expect(mac_help).to_have_attribute("href", "https://github.com/fishwinds/kindleComics/releases/tag/v1.2.3#macos-首次打开")
        github.click()
        expect(github).to_have_attribute("aria-pressed", "true")
        expect(windows_link).to_have_attribute("href", github_path + windows)
        mirror.click()
        expect(mirror).to_have_attribute("aria-pressed", "true")
        expect(windows_link).to_have_attribute("href", worker_path + windows)
        expect(board.get_by_role("button", name="拿起记事板")).to_have_attribute("aria-pressed", "false")
        for control in (auto, mirror, github, windows_link, mac_link, mac_help):
            box = control.bounding_box()
            assert box and 0 <= box["x"] <= width - box["width"], box
            assert 0 <= box["y"] <= height - box["height"], box
        print(f"{width}×{height} released download sources PASS", flush=True)
    finally:
        page.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?", default="http://127.0.0.1:4178")
    args = parser.parse_args()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel="msedge", args=["--enable-unsafe-swiftshader"])
        try:
            for width, height in ((1440, 900), (390, 844), (320, 568), (844, 390)):
                check_download(browser, args.url.rstrip("/"), width, height)
                check_released_downloads(browser, args.url.rstrip("/"), width, height)
        finally:
            browser.close()
