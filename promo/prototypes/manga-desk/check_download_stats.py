"""Exercise the built site against an isolated local Worker with a disposable database."""

import argparse
import os
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


def check(browser, base, key, width, height, light, output):
    context = browser.new_context(viewport={"width": width, "height": height}, reduced_motion="reduce",
                                  has_touch=width < 600, is_mobile=width < 600)
    # Block actual remote downloads, feeds and the release mirror even in popup tabs.
    context.route("https://**", lambda r: r.fulfill(status=404))
    page = context.new_page()
    page.set_default_timeout(20000)
    errors, events = [], []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("request", lambda req: events.append(req.post_data_json) if req.url.endswith("/stats/event") else None)
    page.route("**/api/updates/**", lambda r: r.fulfill(status=404))

    def capture(name):
        if output:
            output.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=output / f"{name}-{width}-{light}.png", full_page=name != "desk")

    def totals():
        result = page.request.get(base + "/stats/totals")
        assert result.ok, result.status
        data = result.json()
        assert set(data) == {"windows", "macos", "docker"}
        return data

    try:
        initial = totals()
        page.goto(f"{base}/?light={light}#download", wait_until="domcontentloaded")
        expect(page.locator("#desk")).to_have_attribute("aria-busy", "false", timeout=60000)
        badges = page.locator(".download-count")
        links = page.locator(".package-link")
        platforms = ["windows", "macos", "docker"]
        expect(badges).to_have_text([f"累计下载 {initial[p]:,} 次" for p in platforms])
        page.locator("#desktop-source").select_option("cloudflare")
        page.locator('[data-panel="docker"]').click()
        page.keyboard.press("Escape")
        assert not events
        for i, platform in enumerate(platforms):
            with page.expect_response("**/stats/event") as sent:
                links.nth(i).click()
            assert sent.value.ok, (sent.value.status, events)
            expect(badges.nth(i)).to_have_text(f"累计下载 {initial[platform] + 1:,} 次")
            if i == 0:
                page.locator("#desktop-source").select_option("github")
                links.first.click()
        assert [item["platform"] for item in events] == platforms, events
        assert [item["source"] for item in events] == ["cloudflare", "github", "local"]
        assert totals() == {p: n + 1 for p, n in initial.items()}
        for i, badge in enumerate(badges.all()):
            box, link = badge.bounding_box(), links.nth(i).bounding_box()
            assert box and box["x"] >= 0 and box["x"] + box["width"] <= width, box
            assert box["x"] + box["width"] <= link["x"] + 2 or box["y"] >= link["y"] + link["height"] - 2, (box, link)
        capture("desk")
        assert page.request.get(base + "/stats/report").status == 401
        page.goto(f"{base}/download-admin/?light={light}")
        expect(page.locator("html")).to_have_attribute("data-light", light)
        capture("login")
        page.locator("#key").fill("wrong")
        page.locator("#login button").click()
        expect(page.locator("#status")).to_contain_text("密钥无效")
        expect(page.locator("#report")).not_to_be_visible()
        page.locator("#key").fill(key)
        page.locator("#login button").click()
        expect(page.locator("#cards .card")).to_have_count(4)
        expect(page.locator("#key")).to_have_value("")
        expect(page.locator("#chart button")).to_have_count(30)
        assert page.locator("body").evaluate("el => el.scrollWidth <= innerWidth")
        capture("admin")
        page.locator("#theme").click()
        expect(page.locator("html")).to_have_attribute("data-light", "night" if light == "day" else "day")
        page.locator("#platform").select_option("docker")
        page.locator("#range").select_option("7")
        page.locator("#unit").select_option("week")
        expect(page.locator("#sources")).to_contain_text("本站部署包")
        with page.expect_download() as saved:
            page.locator("#export").click()
        lines = saved.value.path().read_text(encoding="utf-8-sig").splitlines()
        assert len(lines) > 1 and all("Docker NAS" in row for row in lines[1:]), lines
        page.locator("#logout").click()
        expect(page.locator("#login")).to_be_visible()
        expect(page.locator("#cards")).to_be_empty()
        if width == 1440:
            # Requests fail independently. The native ZIP link must still work.
            page.route("**/stats/**", lambda r: r.abort())
            page.evaluate("sessionStorage.clear()")
            page.goto(f"{base}/?light=night#download", wait_until="domcontentloaded")
            expect(page.locator("#desk")).to_have_attribute("aria-busy", "false", timeout=60000)
            expect(badges).to_have_text(["累计下载 —"] * 3)
            with page.expect_download() as kit:
                links.last.click()
            assert kit.value.suggested_filename.endswith(".zip") and kit.value.failure() is None
            assert totals() == {p: n + 1 for p, n in initial.items()}
        assert not errors, errors
        print(f"{width}×{height} {light} counts, report, auth, CSV and logout PASS", flush=True)
    finally:
        context.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    if urlsplit(args.url).hostname not in {"127.0.0.1", "localhost"}:
        parser.error("An isolated local worker is required")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="msedge", args=["--enable-unsafe-swiftshader"])
        try:
            for size in [(1440, 900, "day"), (390, 844, "night"), (320, 568, "day"), (844, 390, "night")]:
                check(browser, args.url.rstrip("/"), os.environ["LOCAL_STATS_KEY"], *size, args.output)
        finally:
            browser.close()
