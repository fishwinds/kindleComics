"""Exercise the local shelf exhibit, reader, bookmarks, history and deferred assets."""
import argparse
import re
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright


def check_preloads(browser, base):
    for saver in (False, True):
        page = browser.new_page(reduced_motion='reduce')
        page.add_init_script("Object.defineProperty(navigator,'connection',{get:()=>({effectiveType:'4g',saveData:" + str(saver).lower() + "})})")
        requests = []
        page.on('request', lambda r: requests.append(r.url))
        try:
            page.goto(base + '/#desk', wait_until='domcontentloaded')
            expect(page.locator('#desk')).to_have_attribute('aria-busy','false')
            hints = page.locator('link[rel=prefetch][as=image][href*="cabinet-grain-"]')
            if saver:
                page.wait_for_timeout(900)
                expect(hints).to_have_count(0)
            else:
                expect(hints).to_have_count(3)
                assert hints.evaluate_all("links=>links.every(link=>link.fetchPriority==='low')")
            assert not any('/shelf-sample/' in u or '/shelf-demo/' in u or u.endswith(('.mp4','.mp3')) for u in requests)
            if saver:
                page.goto(base + '/#shelves')
                page.get_by_role('button',name='拟物书架',exact=True).click()
                page.wait_for_timeout(700)
                expect(page.locator('.cabinet-visit iframe')).to_have_count(0)
                page.get_by_role('button',name='查看拟物书架 Demo').click()
                book = page.frame_locator('.cabinet-visit iframe').locator('.shelf-page[data-visible] .book').first
                expect(book).to_be_visible(timeout=35_000)
        finally:
            page.close()
    print('Desktop idle prefetch, data saver and explicit entry PASS',flush=True)


def check(browser, base, phone=False):
    page = browser.new_page(viewport={'width': 390 if phone else 1440, 'height': 844 if phone else 900},
                            has_touch=phone, is_mobile=phone, reduced_motion='reduce' if phone else 'no-preference')
    page.set_default_timeout(25_000)
    requests, errors = [], []
    shelf_documents, floor_maps = [], []
    page.on('request', lambda r: floor_maps.append(r.url) if r.resource_type == 'image' and 'wood-floor-' in r.url else None)
    page.on('console', lambda m: errors.append(m.text) if 'Shader Error' in m.text or 'GL_INVALID_' in m.text else None)
    page.on('request', lambda r: shelf_documents.append(r.url) if r.resource_type == 'document' and '/shelf-demo/' in r.url else None)
    page.on('request', lambda r: requests.append(r.url))
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append(f'{r.status}: {r.url}') if r.status >= 400 else None)
    try:
        page.goto(base + '/#shelves', wait_until='domcontentloaded')
        launch = page.get_by_role('button', name='查看拟物书架 Demo')
        expect(launch).to_be_visible(timeout=25_000)
        assert not shelf_documents and not floor_maps
        assert not any('/shelf-sample/' in url for url in requests)
        page.get_by_role('button', name='拟物书架', exact=True).click()
        # On an unconstrained connection the selected shelf is prepared before entry.
        can_prefetch = page.evaluate("!document.hidden && !navigator.connection?.saveData && !['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType)")
        if can_prefetch:
            prepared = page.frame_locator('.cabinet-visit iframe').locator('.shelf-page[data-visible] .book')
            expect(prepared.first).to_be_attached(timeout=35_000)
            expect(page.locator('.cabinet-visit')).to_have_js_property('inert',True)
        assert not any('/pages/' in url or '/thumbs/' in url or url.endswith(('.mp3','.mp4')) for url in requests)
        launch.click()
        frame = page.frame_locator('.cabinet-visit iframe')
        shelf = frame.locator('.real-bookshelf')
        active = shelf.locator('.shelf-page[data-visible]')
        book = active.locator('.book[data-book-id="01-01"]')
        expect(book).to_be_visible(timeout=35_000)
        expect(page.locator('#desk')).to_have_js_property('inert',True,timeout=25_000)
        expect(page.locator('#desk')).to_have_css('opacity','1')
        assert len(shelf_documents) == 1
        case = page.locator('.cabinet-visit').bounding_box()
        w, h = page.viewport_size['width'], page.viewport_size['height']
        assert 0 < case['x'] < case['x'] + case['width'] < w, case
        assert 0 < case['y'] < case['y'] + case['height'] < h, case
        assert max(case['width']/w, case['height']/h) > .90, case
        if page.locator('canvas.world:visible').count():
            expect(frame.locator('html')).to_have_attribute('data-room-wall', '')
            assert len(set(floor_maps)) == 3, floor_maps
            expect(active.locator('.cabinet-ground')).to_be_hidden()
            openings = active.locator('.shelf-bay[data-back=open]')
            if openings.count():
                expect(openings.first).to_have_css('background-color', 'rgba(0, 0, 0, 0)')
            baseboard = active.locator('.shelf-base')
            if baseboard.count():
                assert baseboard.evaluate("el=>getComputedStyle(el,'::before').content") == 'none'
        expect(active.locator('.lit-jacket').first).to_be_visible()
        for light in ('day','night'):
            page.evaluate('''light => { document.documentElement.dataset.light=light; dispatchEvent(new Event('desklightchange')); }''', light)
            expect(frame.locator('html')).to_have_attribute('data-light',light)
        expect(shelf).to_have_attribute('data-material','walnut')
        expect(frame.locator('.shelf-hero,.top-nav,.shelf-edge')).to_have_count(0)
        expect(shelf.locator('.shelf-page')).to_have_count(1)
        expect(active.locator('[data-book-side][style*="--side-cover-art"]').first).to_be_attached()
        expect(page.locator('.cabinet-guide')).to_be_visible()
        expect(frame.locator('html')).to_have_css('background-color', 'rgba(0, 0, 0, 0)')
        geometry = book.evaluate('''button => {
          const elm = button.closest('.cabinet');
          const books = [...elm.querySelectorAll('.book')];
          return {floorGap: innerHeight-elm.getBoundingClientRect().bottom, measured: books.map(b => {
            const image = b.querySelector('.cached-spine img');
            return image ? [b.offsetWidth, b.offsetHeight, image.naturalWidth, image.naturalHeight] : null;
          }).filter(Boolean)};
        }''')
        assert abs(geometry['floorGap']) <= 3, geometry['floorGap']
        assert geometry['measured']
        for width, height, source_w, source_h in geometry['measured']:
            assert source_h and abs(width - height * source_w / source_h) < 1.1, (width,height,source_w,source_h)
        panel_width, panel_height = frame.locator('html').evaluate('() => [innerWidth,innerHeight]')
        assert abs(case['width']/panel_width - case['height']/panel_height) < .002
        other = active.locator('.book').nth(1)
        expect(other).to_have_attribute('aria-disabled', 'true')
        if not phone:
            other.hover()
            preview = frame.locator('.shelf-cover-preview[data-material="none"]')
            expect(preview.locator('img')).to_be_visible()
            expect(preview.locator('.shelf-cover-caption')).to_contain_text('愚者之夜')
        other.click(force=True)
        expect(page).to_have_url(base + '/#shelves/demo')
        assert not any('/pages/' in url for url in requests)
        if phone:
            book.tap()
        else:
            book.press('ArrowRight')
            expect(active).to_have_attribute('data-cabinet-index','0')
            book.click()
        expect(page).to_have_url(base + '/#shelves/demo/read')
        image = frame.locator('.reader-image').first
        expect(image).to_be_visible(timeout=45_000)
        expect(image).to_have_js_property('complete',True)
        assert image.evaluate('img=>img.naturalWidth') > 0
        frame.get_by_label('阅读模式',exact=True).select_option('single')
        next_page = frame.locator('.reader-hit-left') if phone else frame.get_by_role('button',name='下一页 →')
        next_page.click()
        field = frame.locator('#reader-page-input')
        expect(field).to_have_value('2')
        frame.get_by_role('button',name='放置书签',exact=True).click()
        mark = frame.locator('.reader-bookmark')
        expect(mark).to_be_visible(timeout=10_000)
        expect(mark.locator('canvas.custom-photo')).to_be_visible()
        next_page.click()
        expect(field).to_have_value('3')
        frame.get_by_role('button',name='跳至书签').click()
        expect(field).to_have_value('2')
        frame.get_by_role('button',name='阅读设置').click()
        settings = frame.get_by_role('dialog',name='阅读器设置')
        settings.get_by_role('button',name='书签',exact=True).click()
        settings.get_by_role('button', name=re.compile('漫画自动主题.*书签工作室')).click()
        studio = frame.get_by_role('dialog',name='书签工作室')
        studio.get_by_role('button',name='樱粉流苏').click()
        studio.get_by_role('button',name='保存并应用').click()
        expect(settings.locator('.design-button')).to_contain_text('樱粉流苏')
        settings.get_by_role('button',name='关闭阅读设置').click()
        frame.get_by_role('link',name='返回书库').click()
        expect(page).to_have_url(base + '/#shelves/demo',timeout=15_000)
        expect(book.locator('.shelf-bookmark-tie')).to_be_visible()
        assert len(shelf_documents) == 1
        page.get_by_role('button',name='返回介绍').click()
        expect(page).to_have_url(base + '/#shelves')
        expect(page.locator('.cabinet-visit iframe')).to_have_count(0)
        page.go_forward()
        expect(book).to_be_visible(timeout=35_000)
        page.go_forward()
        expect(page).to_have_url(base + '/#shelves/demo/read')
        page.reload(wait_until='domcontentloaded')
        expect(field).to_have_value('2', timeout=45_000)
        expect(frame.get_by_role('button',name='移除书签')).to_be_enabled(timeout=15_000)
        frame.get_by_role('button',name='移除书签').click()
        expect(frame.get_by_role('button',name='跳至书签')).to_be_disabled()
        assert not [url for url in requests if '/api/' in url or (url.startswith('http') and urlsplit(url).netloc != urlsplit(base).netloc)]
        assert not errors, errors
        print(browser.browser_type.name, 'phone' if phone else 'desktop', 'shelf, sample and bookmarks PASS', flush=True)
    finally:
        page.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('base', nargs='?', default='http://127.0.0.1:14177')
    parser.add_argument('--webkit', action='store_true')
    args = parser.parse_args()
    with sync_playwright() as p:
        browser = p.webkit.launch() if args.webkit else p.chromium.launch(channel='msedge',args=['--enable-unsafe-swiftshader'])
        try:
            if not args.webkit:
                check_preloads(browser,args.base.rstrip('/'))
                check(browser, args.base.rstrip('/'))
            check(browser, args.base.rstrip('/'), phone=True)
        finally:
            browser.close()
