"""Check slow and failed promo images in the built site with sample art."""

import argparse
import asyncio
import re

from playwright.async_api import async_playwright, expect


async def check(base):
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(channel='msedge', args=['--enable-unsafe-swiftshader'])
        page = await browser.new_page(
            viewport={'width': 390, 'height': 844}, device_scale_factor=3, is_mobile=True, has_touch=True,
        )
        original_requested, send_original = asyncio.Event(), asyncio.Event()
        mascot_requested, send_mascot = asyncio.Event(), asyncio.Event()
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        attempts = 0

        async def hold_original(route):
            original_requested.set()
            await send_original.wait()
            await route.continue_()

        async def fail_enhanced_once(route):
            nonlocal attempts
            attempts += 1
            if attempts == 1:
                await route.abort()
            else:
                await route.continue_()

        async def hold_mascot(route):
            mascot_requested.set()
            await send_mascot.wait()
            await route.continue_()

        await page.route(re.compile(r'/02-original\.mobile-.+\.webp$'), hold_original)
        await page.route(re.compile(r'/02-manga\.mobile-.+\.webp$'), fail_enhanced_once)
        await page.route(re.compile(r'/mascot-talk-left-.+\.webp$'), hold_mascot)
        try:
            await page.goto(base, wait_until='domcontentloaded')
            await expect(page.locator('#desk')).to_have_attribute('aria-busy', 'false', timeout=20_000)
            home_art = await page.locator('.comic-mascot').get_attribute('src')
            upscale_card = page.locator('a[href="#upscale"].card')
            await upscale_card.tap()
            await asyncio.wait_for(original_requested.wait(), timeout=15)
            await asyncio.wait_for(mascot_requested.wait(), timeout=15)
            comparison = page.locator('.comparison-frame:not(.translation-comparison)')
            await expect(comparison).to_have_js_property('inert', False, timeout=8000)
            await expect(comparison.get_by_text('正在加载图片…')).to_be_visible()
            send_original.set()
            await expect(comparison.get_by_text('图片加载失败')).to_be_visible(timeout=15_000)
            await comparison.get_by_role('button', name='重试').tap()
            await expect(comparison.locator('.preview-status')).to_be_hidden(timeout=15_000)
            assert attempts == 2, attempts
            assert await comparison.locator('img').evaluate_all('(images) => images.every(img => img.naturalWidth > 0)')
            await expect(comparison.locator('[data-layer="original"] img')).to_have_css('filter', 'none')

            await page.locator('#back').tap()
            await expect(upscale_card).to_have_js_property('inert', False, timeout=8000)
            await expect(page.locator('.comic-mascot')).to_have_attribute('src', home_art)
            send_mascot.set()
            await page.wait_for_function("performance.getEntriesByType('resource').some(entry => entry.name.includes('mascot-talk-left-'))")
            await upscale_card.tap()
            await expect(comparison).to_have_js_property('inert', False, timeout=8000)
            await page.locator('#back').tap()
            await expect(page.locator('.comic-mascot')).not_to_have_attribute('src', home_art, timeout=8000)
            assert not errors, errors
            print('Mobile navigation, image error/retry and mascot rotation PASS')
        finally:
            send_original.set()
            send_mascot.set()
            await browser.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?', default='http://127.0.0.1:4178')
    asyncio.run(check(parser.parse_args().url.rstrip('/')))
