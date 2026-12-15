"""Run against a loopback development server with synthetic inputs only."""
import argparse
import base64
import gzip
import json
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright, expect

MARKER = 'private-sample-94f'
ROOT = Path(__file__).resolve().parents[2]


def open_page(page, path):
    response = page.goto(origin + path)
    assert response.ok, (path, response.status)
    page.wait_for_selector('html[dir]')
    expect(page.locator('h1').first).to_be_visible()


def fits(page):
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), page.url


def exercise_navigation(page, mobile):
    open_page(page, '/?theme=dark' if mobile else '/')
    paths = page.locator('details .entry a').evaluate_all('ls=>ls.map(a=>a.pathname)')
    assert len(set(paths)) == len(paths) == TOTAL
    found = []
    for path in page.locator('.tile').evaluate_all('ls=>ls.map(a=>a.pathname)'):
        page.locator('nav .mobile' if mobile else 'nav .wide button:last-child').click()
        page.locator('dialog .section').nth(len(found)).click()
        expect(page.locator('dialog a.all')).to_have_attribute('href', path)
        links = page.locator('dialog .entry a').evaluate_all('ls=>ls.map(a=>a.pathname)')
        assert links
        found.append(links)
        page.locator('dialog a.all').click()
        page.wait_for_url(origin + path)
        expect(page.locator('main .entry a')).to_have_count(len(links))
        assert page.locator('main .entry a').evaluate_all('ls=>ls.map(a=>a.pathname)') == links
        fits(page)
    assert [p for group in found for p in group] == paths
    page.locator('nav .brand').click()
    search = page.locator('main input[type=search]')
    search.fill(MARKER)
    expect(page.locator('main [aria-live]')).to_contain_text('No tools')
    search.press('Escape')
    page.keyboard.press('Control+k')
    page.locator('dialog input').fill('temperature')
    page.locator('dialog input').press('Escape')
    page.keyboard.press('Meta+k')
    page.locator('dialog input').fill('temperature')
    link = page.locator('dialog a[href="/tools/temperature"]')
    link.locator('..').locator('button').click()
    link.click()
    page.wait_for_url(origin+'/tools/temperature')
    page.locator('form input').first.fill('-500')
    page.locator('form .go').click()
    expect(page.locator('[role=alert]')).to_be_visible()
    page.locator('form input').first.fill('212')
    page.locator('form .go').click()
    expect(page.locator('form textarea[readonly]')).to_have_value('100 °C')
    page.locator('nav .brand').click()
    page.wait_for_url(origin+'/')
    if not mobile:
        page.reload()
        page.wait_for_selector('html[dir]')
    expect(page.locator('.heading+.tool-list a')).to_have_attribute('href','/tools/temperature')
    page.locator('nav [aria-label="Favorites"]').click()
    expect(page.locator('dialog .entry a')).to_have_attribute('href','/tools/temperature')
    page.locator('dialog .entry button').click()
    page.keyboard.press('Escape')
    page.locator('.heading button').click()
    expect(page.locator('.heading')).to_have_count(0)
    picker = page.locator('nav select')
    packs = sorted((ROOT/'src/lib/i18n/ui').glob('*.json'))
    assert len(packs) == 16
    for file in packs:
        lang = file.stem
        messages = json.loads(file.read_text(encoding='utf-8'))
        picker.select_option(lang)
        expect(page.locator('html')).to_have_attribute('lang',lang)
        expect(page.locator('html')).to_have_attribute('dir','rtl' if lang=='ar' else 'ltr')
        expect(page.locator('h1')).to_contain_text(messages['accent'])
        expect(search).to_have_attribute('placeholder',messages['search']+'…')
        fits(page)
    picker.select_option('de')
    if not mobile:
        assert page.evaluate("localStorage.getItem('txtwizard.language')") == 'de'
        page.reload()
        assert page.evaluate("localStorage.getItem('txtwizard.language')") == 'de'
        # Static HTML is English. Wait for the client to initialize before checking the picker.
        page.wait_for_selector('html[dir]')
        expect(page.locator('html')).to_have_attribute('lang', 'de')
        expect(picker).to_have_value('de')
    search.fill('length converter')
    page.locator('main [aria-live]+.tool-list a[href="/tools/length"]').click()
    page.wait_for_url(origin+'/tools/length')
    page.locator('form input').first.fill('0.015')
    page.locator('form .go').click()
    expect(page.locator('form textarea[readonly]')).to_have_value('1,5 cm')
    picker.select_option('en')
    assert not page.evaluate("word=>JSON.stringify(window.dataLayer).includes(word)", MARKER)
    print('Navigation, categories, search, storage, 16 languages passed', flush=True)
    return paths


def regression(page, paths):
    examples = json.loads(subprocess.check_output(['node','tests/e2e/examples.mjs'],cwd=ROOT))
    assert set(examples) == {path for path in paths if path.startswith('/tools/')}
    for index, path in enumerate(paths):
        if index % 20 == 0:
            print('Checking', index + 1, 'of', len(paths), path, flush=True)
        if path in examples:
            # Exercise SPA navigation and ensure the previous tool's form is discarded.
            page.keyboard.press('Control+k')
            page.locator('dialog input').fill(path)
            page.locator('dialog a[href="'+path+'"]').click()
            page.wait_for_url(origin + path)
            expect(page.locator('form textarea[readonly]')).to_have_count(0)
            page.locator('form .go').click()
            output = page.locator('form textarea[readonly]')
            output.wait_for()
            assert examples[path] in output.input_value(), path
            fits(page)
        elif path.startswith('/create/'):
            import creative
            open_page(page, path)
            creative.exercise(page,path)
        else:
            import legacy
            open_page(page, path)
            legacy.exercise(page,path)
    for lang in ['ko','fr','pt','zh','es','ru']:
        open_page(page,'/'+lang+'/compression')
        page.locator('#plainText').fill(MARKER)
        page.locator('main button.go').click()
        data = page.locator('main textarea[readonly]').first.input_value()
        assert gzip.decompress(base64.b64decode(data)).decode() == MARKER
    print('Passed',len(paths),'tools and 6 additional compression languages', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('suite',choices=['desktop','mobile','full'],nargs='?',default='full')
    parser.add_argument('--port',type=int,default=5191)
    opts=parser.parse_args()
    TOTAL=310
    origin='http://127.0.0.1:'+str(opts.port)
    mobile=opts.suite=='mobile'
    errors=[]

    def intercept(route):
        url=route.request.url
        if MARKER in url or MARKER in (route.request.post_data or ''):
            errors.append('Test input in a request')
        if urlsplit(url).netloc==urlsplit(origin).netloc and url.startswith(origin+'/'):
            route.continue_()
        else:
            route.abort()

    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        ctx=browser.new_context(locale='en-US',service_workers='block',viewport={'width':360 if mobile else 1366,'height':860})
        ctx.route('**/*',intercept)
        if mobile:
            ctx.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
        page=ctx.new_page()
        page.set_default_timeout(12000)
        page.on('pageerror',lambda exc: errors.append(str(exc)))
        try:
            paths=exercise_navigation(page,mobile)
            if opts.suite=='full':
                regression(page,paths)
            assert not errors,errors
        except Exception:
            print('Failed at',page.url,errors,file=sys.stderr)
            raise
        finally:
            browser.close()
