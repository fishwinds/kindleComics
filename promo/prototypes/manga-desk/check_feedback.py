"""Check focus, physical card motion, sound playback and return controls in Edge."""
import argparse

from playwright.sync_api import expect, sync_playwright


def check(browser, base, phone):
    size = dict(width=320, height=568) if phone else dict(width=1440, height=900)
    page = browser.new_page(viewport=size, is_mobile=phone, has_touch=phone,
                            reduced_motion='reduce' if phone else 'no-preference')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    # Observe real Web Audio playback, including decoded samples. The browser is muted.
    page.add_init_script('''{
      window.sounds = [];
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function(when, offset, duration) {
        start.apply(this, arguments);
        const rate = this.buffer.sampleRate;
        const data = this.buffer.getChannelData(0).slice(offset * rate, (offset + duration) * rate);
        if (data.some(v => Math.abs(v) > .01)) sounds.push(offset);
      };
    }''')
    toggle = page.locator('#effects-toggle')
    record = page.locator('#turntable-trigger')
    card = page.locator('a.card.shelves')
    back = page.locator('#back')
    style = '''el => {
      const css = getComputedStyle(el);
      return ['top', 'left', 'padding', 'font', 'color', 'backgroundColor', 'border',
              'borderRadius', 'boxShadow', 'gap', 'height'].map(name => css[name]);
    }'''

    def ready():
        expect(page.locator('#desk')).to_have_attribute('aria-busy', 'false', timeout=35_000)
        expect(card).to_have_js_property('inert', False)

    def sounds(expected):
        page.wait_for_function('n => window.sounds.length >= n', arg=len(expected), timeout=4000)
        assert page.evaluate('window.sounds') == expected, page.evaluate('window.sounds')

    try:
        light = 'night' if phone else 'day'
        page.goto(f'{base}/?light={light}#desk', wait_until='domcontentloaded')
        ready()
        expect(toggle).to_have_attribute('aria-pressed', 'true')
        for _ in range(3):
            page.keyboard.press('Tab')
        expect(record).to_be_focused()
        expect(record.locator('path')).to_have_css('opacity', '1')
        assert record.locator('path').bounding_box()['y'] < 0
        expect(record).to_have_css('outline-style', 'none')
        page.keyboard.press('Tab')
        expect(record.locator('path')).to_have_css('opacity', '0')
        if phone:
            download = page.locator('.card.download').bounding_box()
            assert download['y'] + download['height'] < toggle.bounding_box()['y']
            card.tap()
        else:
            page.wait_for_timeout(1800)  # Let the initial drop finish.
            rest = card.bounding_box()
            card.hover()
            page.wait_for_function('(y) => document.querySelector("a.shelves").getBoundingClientRect().y < y - 1',
                                   arg=rest['y'])
            page.mouse.down()
            page.wait_for_function('(w) => document.querySelector("a.shelves").getBoundingClientRect().width < .99*w',
                                   arg=rest['width'])
            sounds([])
            page.mouse.up()
        sounds([0])
        launch = page.locator('.visit-cabinet')
        expect(launch).to_be_visible(timeout=20_000)
        page.get_by_role('button', name='拟物书架', exact=True).click()
        sounds([0, .75])
        previous = back.evaluate(style)
        launch.click()
        cabinet = page.locator('.cabinet-return')
        expect(cabinet).to_be_visible(timeout=35_000)
        assert cabinet.evaluate(style) == previous, (previous, cabinet.evaluate(style))
        cabinet.click()
        expect(launch).to_be_focused(timeout=25_000)
        back.press('Enter')
        ready()
        sounds([0, .75, .25, .5, .5])
        toggle.click()
        expect(toggle).to_have_attribute('aria-pressed', 'false')
        page.reload(wait_until='domcontentloaded')
        ready()
        expect(toggle).to_have_attribute('aria-pressed', 'false')
        record.press('Enter')
        expect(page.locator('#music-player')).to_have_attribute('data-state', 'playing', timeout=15_000)
        sounds([])
        toggle.click()
        sounds([.25])
        record.click()
        sounds([.25, 1])
        expect(page.locator('#music-player')).to_have_attribute('data-state', 'paused')
        assert not errors, errors
        print(light, size, 'focus, inputs, five effects, mute, music and return styles PASS', flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('base', nargs='?', default='http://127.0.0.1:14177')
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='msedge', args=['--mute-audio', '--enable-unsafe-swiftshader'])
        try:
            for phone in (False, True):
                check(browser, args.base.rstrip('/'), phone)
        finally:
            browser.close()
