"""Exercise free exploration and deferred media in the promo preview with sample art."""

import argparse
import math
import re

from playwright.sync_api import expect, sync_playwright


def drag(page, touch_session, dx, dy):
    width = page.viewport_size['width']
    height = page.viewport_size['height']
    world_height = max(710, 379 * height / width) if width <= height else max(846, 1375 * height / width)
    dx, dy = -dx * height / world_height, dy * height / world_height
    steps = max(1, math.ceil(max(abs(dx) / (.49 * width), abs(dy) / (.46 * height))))
    for _ in range(steps):
        x = width * (.18 if dx >= 0 else .73)
        y = height * (.24 if dy >= 0 else .72)
        end_x, end_y = x + dx / steps, y + dy / steps
        if touch_session:
            def touch(kind, points):
                touch_session.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': points})
            touch('touchStart', [{'x': x, 'y': y}])
            touch('touchMove', [{'x': end_x, 'y': end_y}])
            touch('touchEnd', [])
        else:
            page.mouse.move(x, y)
            page.mouse.down()
            page.mouse.move(end_x, end_y, steps=2)
            page.mouse.up()


def check_limits(browser, base, phone):
    size = {'width': 390, 'height': 844} if phone else {'width': 1280, 'height': 800}
    light = 'night' if phone else 'day'
    page = browser.new_page(viewport=size, has_touch=phone, is_mobile=phone, reduced_motion='reduce')
    session = page.context.new_cdp_session(page) if phone else None
    room, errors = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda r: room.append(r.url) if '/shelf-sample/cabinet.webp' in r.url
            or ('wood-floor-' in r.url and r.resource_type == 'image') else None)

    def position():
        page.evaluate('() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')
        box = page.locator('.clipboard').bounding_box()
        return box['x'], box['y']

    def pinned():
        x, y = position()
        drag(page, session, 900, -420)
        u, v = position()
        assert abs(x - u) < 1 and abs(y - v) < 1, (x, y, u, v)

    try:
        page.goto(f'{base}/?light={light}#download', wait_until='domcontentloaded')
        expect(page.locator('#desk')).to_have_attribute('aria-busy', 'false', timeout=35_000)
        toggle = page.locator('#exploration-toggle')
        toggle.click()
        start = position()
        drag(page, session, 1500, -700)
        edge = position()
        assert edge[0] < start[0] - 100, (start, edge)
        expect(page.locator('.clipboard')).to_be_in_viewport(ratio=.15)
        expect(page.locator('.clipboard .lift-board')).to_have_attribute('aria-pressed', 'false')
        pinned()
        if phone:
            page.set_viewport_size({'width': 844, 'height': 390})
            drag(page, session, 900, -450)
            pinned()
            page.set_viewport_size(size)
            # The portrait view fits closer to the front rim. The right edge
            # must already be clamped before any more horizontal movement.
            position()
            drag(page, session, 0, -200)
            rotated = position()
            assert abs(rotated[0] - edge[0]) < 1, (edge, rotated)
            pinned()
        drag(page, session, -220, 180)
        returned = position()
        assert returned[0] > edge[0] + 40, (edge, returned)
        assert not room and not errors, (room, errors)
        toggle.click()
        nearest = 'kindle' if phone else 'upscale'
        expect(page).to_have_url(f'{base}/?light={light}#{nearest}')
        print(f'{light} tabletop bounds, reverse drag and exit PASS', flush=True)
    finally:
        page.close()


def check_exploration(browser, base, phone):
    size = {'width': 390, 'height': 844} if phone else {'width': 1280, 'height': 800}
    page = browser.new_page(viewport=size, has_touch=phone, is_mobile=phone,
                            reduced_motion='reduce' if phone else 'no-preference')
    session = page.context.new_cdp_session(page) if phone else None
    sources = (-540, 1500) if phone else (-1010, 1550)
    shelves = (419, 1285) if phone else (1190, 1530)
    held, errors, media = [], [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda req: media.append(req.url) if req.resource_type == 'media' else None)
    route = re.compile(r'/(?:builtin|online-sources)[^/]*\.webp(?:\?.*)?$')
    page.route(route, lambda r: held.append(r) if r.request.resource_type == 'image' else r.continue_())
    try:
        page.goto(base + '/#desk')
        expect(page.locator('#desk')).to_have_attribute('aria-busy', 'false')
        deck = page.locator('.sources-deck')
        toggle = page.locator('#exploration-toggle')
        expect(deck.locator('img')).to_have_count(0)
        toggle.click()
        drag(page, session, *sources)
        expect(deck).to_be_in_viewport(ratio=.25)
        expect(deck.locator('.feature-caption strong')).to_have_text(re.compile('.+'))
        icon = deck.locator('.preview-hourglass')
        expect(icon).to_be_visible()
        expect(icon).to_have_css('animation-name', 'none' if phone else 'turn-hourglass')
        assert len(held) == 1 and not media
        held[0].continue_()
        expect(deck.locator('.preview-status')).to_be_hidden()
        assert deck.locator('img').evaluate('img => img.naturalWidth > 0')
        toggle.click()
        expect(page).to_have_url(base + '/#sources')
        deck.get_by_role('button', name='在线浏览', exact=True).click()
        expect(deck.locator('.preview-status')).to_be_hidden()
        selected = deck.locator('img').get_attribute('src')
        toggle.click()
        drag(page, session, shelves[0] - sources[0], shelves[1] - sources[1])
        player = page.locator('.shelf-player')
        expect(player).to_be_in_viewport(ratio=.25)
        expect(player.locator('figcaption strong')).to_have_text('简约书架')
        expect(player.locator('.preview-status')).to_be_hidden()
        assert player.locator('img').evaluate('img => img.naturalWidth > 0')
        assert not media and not player.locator('video').get_attribute('src')
        upscale = (1450, 1550) if phone else (2710, 1560)
        drag(page, session, upscale[0] - shelves[0], upscale[1] - shelves[1])
        comparison = page.locator('.upscale-comparison')
        expect(comparison).to_be_in_viewport(ratio=.25)
        expect(comparison.locator('.preview-status')).to_be_hidden()
        assert comparison.locator('[data-layer] img').evaluate_all(
            'images => images.length >= 2 && images.every(img => img.naturalWidth > 0)')
        drag(page, session, sources[0] - upscale[0], sources[1] - upscale[1])
        expect(deck).to_be_in_viewport(ratio=.25)
        expect(deck.locator('img')).to_have_attribute('src', selected)
        expect(deck.locator('.feature-caption strong')).to_have_text('在线浏览')
        assert not errors, errors
        print(f"{size['width']} px exploration, slow image, shelf poster and preserved selection PASS", flush=True)
    finally:
        page.close()


def check_video(browser, base):
    page = browser.new_page(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce')
    held, errors = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.route('**/*.mp4', lambda r: held.append(r))
    try:
        page.goto(base + '/#shelves')
        frame = page.locator('.shelf-player')
        status = frame.locator('.preview-status')
        video = frame.locator('video')
        play = frame.locator('.shelf-play')
        expect(status).to_be_hidden()
        play.click()
        expect(status.locator('.preview-hourglass')).to_be_visible()
        held.pop().abort()
        expect(status.get_by_text('视频加载失败')).to_be_visible()
        expect(status.locator('.preview-hourglass')).to_be_hidden()
        status.get_by_role('button', name='重试').click()
        expect(status.locator('.preview-hourglass')).to_be_visible()
        frame.get_by_role('button', name='漫画阅读器', exact=True).click()
        expect(video).to_be_hidden()
        held.pop().abort()
        expect(status).to_be_hidden()
        play.click()
        expect(status.locator('.preview-hourglass')).to_be_visible()
        page.locator('#back').click()
        expect(video).not_to_have_attribute('src', re.compile('.+'))
        held.pop().abort()
        expect(status).to_be_hidden()
        page.locator('a.card.shelves').click()
        expect(frame.locator('figcaption strong')).to_have_text('漫画阅读器')
        page.unroute('**/*.mp4')
        play.click()
        expect(status).to_be_hidden(timeout=15_000)
        page.wait_for_function("document.querySelector('.shelf-player video').currentTime > .15")
        page.locator('#exploration-toggle').click()
        drag(page, None, -2200, 20)
        expect(video).to_have_js_property('paused', True)
        expect(status).to_be_hidden()
        assert not errors, errors
        print('Video load, failure/retry, switching, playback and offscreen pause PASS', flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?', default='http://127.0.0.1:4178')
    base = parser.parse_args().url.rstrip('/')
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(channel='msedge', args=['--enable-unsafe-swiftshader'])
        try:
            check_limits(browser, base, False)
            check_limits(browser, base, True)
            check_exploration(browser, base, False)
            check_exploration(browser, base, True)
            check_video(browser, base)
        finally:
            browser.close()
