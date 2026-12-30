"""Check that phone navigation keeps one document and survives graphics loss."""

import argparse
import re

from playwright.sync_api import expect, sync_playwright


def check(browser, device, base):
    page = browser.new_page(**device)
    documents = []
    errors = []
    page.on('request', lambda request: documents.append(request.url) if request.resource_type == 'document' else None)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.add_init_script('''
      const decode = HTMLImageElement.prototype.decode;
      HTMLImageElement.prototype.decode = function () {
        if (this.getAttribute('fetchpriority') === 'high') return new Promise(() => {});
        return decode.call(this);
      };
      window.nativeHashChanges = 0;
      window.addEventListener('hashchange', () => window.nativeHashChanges++);
    ''')
    try:
        page.goto(f'{base}/#desk', wait_until='domcontentloaded')
        loader = page.locator('#desk-loader')
        expect(loader).to_be_hidden(timeout=8_000)
        assert page.locator('.scene > div > div > [style*="visibility: hidden"]').count() > 0
        for copy in page.locator('.scene .card-copy').all():
            assert copy.evaluate('''copy => {
                const [title, subtitle] = copy.children;
                const style = getComputedStyle(title);
                const onOneLine = title.offsetHeight <= Math.ceil(parseFloat(style.lineHeight));
                const hasSpace = title.scrollWidth <= title.clientWidth + 1;
                return onOneLine && hasSpace && parseFloat(style.fontSize) >= 22 &&
                    (!subtitle.clientHeight || parseFloat(getComputedStyle(subtitle).fontSize) >= 15);
            }'''), copy.inner_text()
        if browser.browser_type.name == 'chromium':
            canvas = page.locator('canvas.world')
            assert canvas.evaluate('''canvas => canvas.width >= canvas.clientWidth * 1.4 &&
                canvas.getContext('webgl2').getContextAttributes().antialias''')

        for route in ('kindle', 'translation', 'upscale', 'sources', 'shelves', 'download', 'donate'):
            card = page.locator(f'.scene a.card[href="#{route}"]')
            expect(card).to_have_js_property('inert', False)
            card.tap()
            expect(page).to_have_url(f'{base}/#{route}')
            expect(loader).to_be_hidden()
            back = page.get_by_role('link', name='返回桌面')
            assert back.bounding_box()['height'] >= 44
            back.tap()
            expect(page).to_have_url(f'{base}/#desk')
            expect(card).to_have_js_property('inert', False)
            expect(loader).to_be_hidden()
        assert page.evaluate('window.nativeHashChanges') == 0

        page.evaluate('history.back()')
        expect(page).to_have_url(f'{base}/#donate')
        expect(page.locator('.support-letter')).to_have_js_property('inert', False)
        page.evaluate('history.forward()')
        expect(page.locator('.scene .card.cover')).to_have_js_property('inert', False)
        expect(page).to_have_url(f'{base}/#desk')

        if browser.browser_type.name == 'chromium':
            page.evaluate('''() => {
              const gl = document.querySelector('canvas.world').getContext('webgl2');
              window.loss = gl.getExtension('WEBGL_lose_context');
              window.loss.loseContext();
            }''')
            expect(page.locator('#desk')).to_have_class(re.compile(r'\bdesk-fallback\b'))
            page.locator('.scene .card.cover').tap()
            expect(page).to_have_url(f'{base}/#kindle')
            expect(page.get_by_role('heading', name='漫画转换流程')).to_be_visible()
            page.evaluate('window.loss.restoreContext()')
            expect(page.locator('#desk')).to_have_class(re.compile(r'\brendered-paper\b'))

        expect(loader).to_be_hidden()
        assert len(documents) == 1, documents
        assert not errors, errors
        print(f'{browser.browser_type.name} phone navigation PASS', flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?', default='http://127.0.0.1:4178')
    parser.add_argument('--webkit', action='store_true')
    args = parser.parse_args()
    with sync_playwright() as playwright:
        if args.webkit:
            browser = playwright.webkit.launch()
            device = playwright.devices['iPhone 13']
        else:
            browser = playwright.chromium.launch(channel='msedge', args=['--enable-unsafe-swiftshader'])
            device = {'viewport': {'width': 390, 'height': 844}, 'device_scale_factor': 3, 'is_mobile': True, 'has_touch': True}
        try:
            check(browser, device, args.url.rstrip('/'))
        finally:
            browser.close()
