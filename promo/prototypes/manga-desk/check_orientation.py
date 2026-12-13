"""Verify rotation and optional desk textures in a running promo preview."""

import argparse
import re
from pathlib import PurePosixPath
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


PORTRAIT = {'width': 390, 'height': 844}
LANDSCAPE = {'width': 844, 'height': 390}
ART_NAMES = ('nausicaa', 'draft-64', 'draft-65')


def check(browser, device, base, desk_art):
    page = browser.new_page(**{**device, 'viewport': PORTRAIT, 'reduced_motion': 'reduce'})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    if desk_art:
        page.add_init_script('''
          window.deskPrints = [];
          const drawImage = CanvasRenderingContext2D.prototype.drawImage;
          CanvasRenderingContext2D.prototype.drawImage = function (image, ...bounds) {
            drawImage.call(this, image, ...bounds);
            if (image instanceof HTMLImageElement && this.canvas.width === 480 && this.canvas.height === 680) {
              window.deskPrints.push(image.currentSrc);
            }
          };
        ''')
    try:
        page.goto(base)
        expect(page.locator('#desk')).to_have_attribute('aria-busy', 'false', timeout=20_000)
        cover = page.locator('.scene .cover')

        def wait_for_layout(size):
            page.wait_for_function('''({width, height}) => {
              const scene = document.querySelector('.scene');
              const cover = scene.querySelector('.cover');
              return scene.clientWidth === width && scene.clientHeight === height &&
                cover.offsetWidth === (width <= height ? 335 : 573);
            }''', arg=size)

        wait_for_layout(PORTRAIT)
        initial_width = cover.bounding_box()['width']
        for size in (LANDSCAPE, PORTRAIT, LANDSCAPE, PORTRAIT):
            page.set_viewport_size(size)
            wait_for_layout(size)
        assert abs(cover.bounding_box()['width'] - initial_width) < 1

        # A delayed change to the desk's size can arrive after window.resize.
        page.locator('#desk').evaluate("desk => { desk.style.width = '620px'; desk.style.height = '390px'; }")
        wait_for_layout({'width': 620, 'height': 390})
        page.locator('#desk').evaluate("desk => { desk.style.removeProperty('width'); desk.style.removeProperty('height'); }")
        wait_for_layout(PORTRAIT)
        assert abs(cover.bounding_box()['width'] - initial_width) < 1

        cover.tap()
        expect(page).to_have_url(f'{base}/#kindle')
        zoom = page.get_by_role('button', name='放大转换流程图')
        zoom.tap()
        expect(page.get_by_role('button', name='放下转换流程图')).to_have_attribute('aria-pressed', 'true')
        raised = page.locator('.kindle-workflow')
        initial_raised = raised.bounding_box()
        expected_aspect = raised.evaluate('card => card.offsetWidth / card.offsetHeight')
        assert abs(initial_raised['width'] / initial_raised['height'] - expected_aspect) < .02, initial_raised
        expect(raised).to_have_css('background-color', 'rgb(255, 240, 209)')
        for size in (LANDSCAPE, PORTRAIT):
            page.set_viewport_size(size)
            wait_for_layout(size)
            assert page.url.endswith('/#kindle')
            expect(raised).to_have_class(re.compile(r'\braised\b'))
        final_raised = raised.bounding_box()
        assert all(abs(initial_raised[key] - final_raised[key]) < 1 for key in initial_raised)
        tabs = raised.get_by_role('navigation', name='Kindle 转换演示')
        shot_tab = tabs.get_by_role('button', name='导出设置', exact=True)
        shot_tab.tap()
        expect(shot_tab).to_have_attribute('aria-pressed', 'true')
        expect(raised.get_by_role('button', name='放下展示卡')).to_have_attribute('aria-pressed', 'true')
        expect(raised.get_by_alt_text('导出设置 · 应用截图')).to_be_visible()
        tabs.get_by_role('button', name='处理流程').tap()
        expect(raised.get_by_role('button', name='放下转换流程图')).to_have_attribute('aria-pressed', 'true')
        page.keyboard.press('Escape')
        expect(zoom).to_have_attribute('aria-pressed', 'false')
        expect(zoom).to_be_focused()
        zoom.tap()
        page.touchscreen.tap(1, PORTRAIT['height'] - 1)
        expect(zoom).to_have_attribute('aria-pressed', 'false')

        tabs = page.get_by_role('navigation', name='Kindle 转换演示')
        expect(raised.locator('.kindle-tabs')).to_be_visible()
        for label in ('导出设置', '高级设置', '导出预览'):
            tab = tabs.get_by_role('button', name=label, exact=True)
            if tab.count() == 0:
                continue
            tab.tap()
            expect(raised.locator('.kindle-chart')).to_be_hidden()
            page.get_by_role('button', name='放大截图').tap()
            close = page.get_by_role('button', name='放下展示卡')
            expect(close).to_have_attribute('aria-pressed', 'true')
            close.tap()
        tabs.get_by_role('button', name='处理流程').tap()
        expect(zoom).to_be_visible()

        if desk_art:
            page.wait_for_function('''names => names.every(name => window.deskPrints.some(url => {
              const file = new URL(url).pathname.split('/').at(-1);
              return file === `${name}.webp` || file.startsWith(`${name}-`);
            }))''', arg=ART_NAMES)
            sources = page.evaluate('window.deskPrints')
            print('Desk textures:', ', '.join(PurePosixPath(urlsplit(url).path).name for url in sources), flush=True)
        assert not errors, errors
        print(f'{browser.browser_type.name} rotation PASS', flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?', default='http://127.0.0.1:4178')
    parser.add_argument('--webkit', action='store_true')
    parser.add_argument('--desk-art', action='store_true')
    args = parser.parse_args()
    with sync_playwright() as playwright:
        if args.webkit:
            browser = playwright.webkit.launch()
            device = playwright.devices['iPhone 13']
        else:
            browser = playwright.chromium.launch(channel='msedge', args=['--enable-unsafe-swiftshader'])
            device = {'device_scale_factor': 3, 'is_mobile': True, 'has_touch': True}
        try:
            check(browser, device, args.url.rstrip('/'), args.desk_art)
        finally:
            browser.close()
