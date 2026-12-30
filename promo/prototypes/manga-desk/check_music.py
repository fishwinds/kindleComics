"""Check local turntable playback with all ten local MP3s present."""

import argparse

from playwright.sync_api import expect, sync_playwright


NIGHT = {"fly-me-to-the-moon.mp3", "em09a-new-piano-edit.mp3", "kk-a09-miyagi.mp3"}


def check(browser, base):
    page = browser.new_page(viewport={"width": 1280, "height": 820}, timezone_id="UTC", reduced_motion="reduce")
    errors, requests = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: requests.append(request.url) if "/music/" in request.url else None)
    player = page.locator("#music-player")
    audio = player.locator("audio")
    toggle = player.locator("[data-music-toggle]")
    forward = player.locator("[data-music-next]")
    back = player.locator("[data-music-previous]")

    def set_time(hhmm, expected):
        page.clock.set_fixed_time(f"2026-01-01T{hhmm}:00Z")
        page.evaluate("window.dispatchEvent(new Event('focus'))")
        expect(page.locator("html")).to_have_attribute("data-light", expected)

    def open_desk(query, expected):
        requests.clear()
        page.goto(f"{base}/{query}#desk", wait_until="domcontentloaded")
        expect(page.locator("#turntable-trigger")).to_be_visible(timeout=40_000)
        expect(page.locator("html")).to_have_attribute("data-light", expected)
        assert not requests and audio.get_attribute("src") is None

    def start():
        page.locator("#turntable-trigger").click()
        player.locator("[data-music-panel]").click()

    def playing():
        expect(player).to_have_attribute("data-state", "playing", timeout=12_000)
        assert audio.evaluate("el => el.currentTime > 0 && !el.paused && !el.error")
        return audio.get_attribute("src").split("/")[-1]

    def round_of(count):
        songs = [playing()]
        for _ in range(count - 1):
            forward.click()
            songs.append(playing())
        assert len(set(songs)) == count, songs
        forward.click()
        assert playing() in set(songs) - {songs[-1]}
        back.click()
        assert playing() == songs[-1]
        return set(songs)

    try:
        page.clock.set_fixed_time("2026-01-01T05:59:00Z")
        open_desk("", "night")
        set_time("06:00", "day")
        assert not requests and audio.get_attribute("src") is None
        start()
        day = round_of(7)
        assert day.isdisjoint(NIGHT)
        set_time("18:59", "day")
        set_time("19:00", "night")
        assert round_of(3) == NIGHT
        print("All ten tracks, round boundaries and playing transition PASS", flush=True)

        toggle.click()
        expect(player).to_have_attribute("data-state", "paused")
        set_time("06:00", "day")
        assert audio.evaluate("el => el.paused")
        back.click()
        assert audio.get_attribute("src").split("/")[-1] in day
        toggle.click()
        assert playing() in day
        audio.evaluate("el => { el.currentTime = el.duration - 0.15; }")
        expect(player).to_have_attribute("data-state", "waiting")
        set_time("19:00", "night")
        expect(player).to_have_attribute("data-state", "waiting")
        assert playing() in NIGHT
        print("Paused transition and inter-track gap PASS", flush=True)

        for forced, songs in (("day", day), ("night", NIGHT)):
            open_desk("?light=" + forced, forced)
            set_time("12:00" if forced == "night" else "23:00", forced)
            start()
            assert playing() in songs
        assert not errors, errors
        print("Day and night preview overrides PASS", flush=True)
    finally:
        page.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", nargs="?", default="http://127.0.0.1:14177")
    args = parser.parse_args()
    with sync_playwright() as api:
        browser = api.chromium.launch(channel="msedge", args=["--mute-audio", "--enable-unsafe-swiftshader"])
        try:
            check(browser, args.base.rstrip("/"))
        finally:
            browser.close()
