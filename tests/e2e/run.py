"""Run against a loopback development server with synthetic inputs only."""
import argparse
import cryptotools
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
    if mobile and '?' not in path and path.count('/') == 2 and path.split('/')[1] in ('ar','de','ko'):
        path += '?theme=dark'
    response = page.goto(origin + path)
    assert response.ok, (path, response.status)
    page.wait_for_selector('nav select:enabled')
    expect(page.locator('h1').first).to_be_visible()


def fits(page):
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), page.url


def exercise_navigation(page, mobile):
    open_page(page, '/?theme=dark' if mobile else '/')
    paths = page.locator('details .entry a').evaluate_all('ls=>ls.map(a=>a.pathname)')
    assert len(set(paths)) == len(paths) == TOTAL
    key_link = 'a[href="/key-generation"] bdi'
    expect(page.locator('.popular ' + key_link)).to_have_text('Private Key Generator')
    found = []
    for path in page.locator('.tile').evaluate_all('ls=>ls.map(a=>a.pathname)'):
        page.locator('nav .mobile' if mobile else 'nav .wide button:last-child').click()
        page.locator('dialog .section').nth(len(found)).click()
        expect(page.locator('dialog a.all')).to_have_attribute('href', path)
        if path == '/dev':
            expect(page.locator('dialog ' + key_link)).to_have_text('Private Key Generator')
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
    for query in ['Private Key Generator', 'keygen']:
        search.fill(query)
        expect(page.locator('main [aria-live]+.tool-list ' + key_link)).to_have_text('Private Key Generator')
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
        page.wait_for_selector('nav select:enabled')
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
        if lang == 'ko':
            expect(page.locator('.popular a[href="/ko/key-generation"] bdi')).to_have_text('개인 키 생성기')
        if lang == 'ar':
            assert page.locator('.popular a[href="/json"] small').evaluate("e=>getComputedStyle(e).direction=='ltr'")
        expect(search).to_have_attribute('placeholder',messages['search']+'…')
        fits(page)
    picker.select_option('de')
    if not mobile:
        assert page.evaluate("localStorage.getItem('txtwizard.language')") == 'de'
        page.reload()
        assert page.evaluate("localStorage.getItem('txtwizard.language')") == 'de'
        # Static HTML is English. Wait for the client to initialize before checking the picker.
        page.wait_for_selector('nav select:enabled')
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
        elif path.startswith('/crypto/'):
            open_page(page, path)
            cryptotools.exercise(page, path.split('/')[-1])
        elif path.startswith('/create/'):
            import creative
            open_page(page, path)
            creative.exercise(page,path)
        else:
            import legacy
            open_page(page, path)
            legacy.exercise(page,path)
    print('Passed',len(paths),'tools',flush=True)


def editions(page, mobile, full):
    base = 'https://www.txtwizard.net'
    langs = [p.stem for p in sorted((ROOT/'src/lib/i18n/ui').glob('*.json'))]
    paths = ('/compression', '/key-generation', '/encryption', '/decryption')
    assert len(langs) == 16
    open_page(page,'/')
    expect(page.locator('section.popular + .home-inline + h2 + .tiles')).to_have_count(1)
    slot = page.locator('.home-inline').element_handle()
    expect(page.locator('.home-inline')).to_have_count(1)
    picker = page.locator('nav select')
    picker.select_option('ko')
    box = page.locator('main input[type=search]')
    box.fill('압축')
    assert slot.evaluate("e=>e.isConnected")
    item = page.locator('main [aria-live]+.tool-list a[href="/ko/compression"]')
    item.locator('..').locator('button').click()
    item.click()
    page.wait_for_url(origin+'/ko/compression')
    picker.select_option('ar')
    page.wait_for_url(origin+'/ar/compression')
    expect(page.locator('html')).to_have_attribute('dir','rtl')
    page.locator('.editions a[lang=en]').click()
    page.wait_for_url(origin+'/compression')
    expect(picker).to_have_value('en')
    expect(page.locator('html')).to_have_attribute('dir','ltr')
    if not mobile:
        for key in ['favorites','recent']:
            assert page.evaluate("k=>JSON.parse(localStorage.getItem('txtwizard.'+k)).filter(x=>x.endsWith('/compression')).join(',')",key)=='/compression'
    picker.select_option('de')
    page.wait_for_url(origin+'/de/compression')
    page.locator('nav .brand').click()
    page.wait_for_url(origin+'/')
    expect(page.locator('section.popular a[href="/de/compression"]')).to_have_count(1)
    picker.select_option('en')
    print('Language navigation, history and home ad position passed',flush=True)
    for path in paths:
        variants = {code:base+('' if code=='en' else '/'+code)+path for code in langs}
        variants['x-default'] = base+path
        titles=set()
        for lang in (langs if full else ['ar','de','ko','en']):
            url = variants[lang].removeprefix(base)
            open_page(page,url)
            expect(picker).to_have_value(lang)
            expect(page.locator('html')).to_have_attribute('dir','rtl' if lang=='ar' else 'ltr')
            expect(page.locator('html')).to_have_attribute('lang',lang)
            expect(page.locator('.editions a[aria-current=page]')).to_have_attribute('lang',lang)
            expect(page.locator('link[rel=canonical]')).to_have_attribute('href',variants[lang])
            links=page.locator('link[hreflang]').evaluate_all("els=>els.map(e=>[e.hreflang,e.href])")
            assert len(links)==17 and dict(links)==variants,url
            assert page.title() not in titles and 'TxtWizard' in page.title(), url
            titles.add(page.title())
            assert page.locator('meta[name=description]').get_attribute('content').strip()
            if path=='/compression':
                page.locator('#plainText').fill(MARKER)
                page.locator('button.go' if lang!='en' else 'button:has-text("Compress")').first.click()
                data = page.locator('main textarea[readonly]' if lang!='en' else '#hashBase64').first.input_value()
                assert gzip.decompress(base64.b64decode(data)).decode() == MARKER
            elif path=='/key-generation':
                page.locator('#privateKeyNumeric').fill('0')
                page.locator('#privateKeyNumeric').press('Enter')
                expect(page.locator('[role=alert]')).to_be_visible()
                page.locator('#generateKeys').click()
                assert page.evaluate(r"""() => /^0x[a-f0-9]{40}$/i.test(document.querySelector('#ethAddress').value)
                    && document.querySelector('#btcAddress').value.length>20""")
                assert page.evaluate("""() => ['#ethPrivateKey', '#btcPrivateKey','#privateKeyNumeric'].every(id=>{
                  const val=document.querySelector(id).value;
                  return val.length>10 && !JSON.stringify(window.dataLayer).includes(val)
                    && !document.querySelector('a[href*="'+val+'"]')
                })""")
                if lang=='ru':
                    import legacy
                    legacy.answers(page, sections=0)
            else:
                page.select_option('#encoding',value='hex')
                page.fill('#key','0'*32)
                page.fill('#iv','0'*24)
                cipher='4bedb6a20fa5df9741b005610d175dafb327bfe78c'
                encrypt=path=='/encryption'
                page.fill('#plaintext' if encrypt else '#encryptedtext','Hello' if encrypt else cipher)
                page.locator('[data-aes-run]').click()
                output = page.locator('#encryptedtext' if encrypt else '#decryptedtext')
                page.wait_for_function("id=>document.querySelector(id)?.value.length>0",arg='#encryptedtext' if encrypt else '#decryptedtext')
                assert (output.input_value().lower()==cipher if encrypt else output.input_value()=='Hello')
                other='/decryption' if encrypt else '/encryption'
                expect(page.locator('[data-aes-pair]')).to_have_attribute('href',('' if lang=='en' else '/'+lang)+other)
            assert page.locator('footer.sticky-footer').evaluate("e=>getComputedStyle(e).position=='static'")
            assert page.locator('h1').first.evaluate("e=>!!(e.compareDocumentPosition(document.querySelector('.editions'))&Node.DOCUMENT_POSITION_FOLLOWING)")
            if lang=='ar' and path in ('/encryption','/decryption'):
                expect(page.locator('main .bar small').first).to_have_attribute('dir','ltr')
            fits(page)
            assert not page.evaluate("word=>JSON.stringify(window.dataLayer).includes(word)",MARKER)
        print(path,len(titles),'language editions passed',flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('suite',choices=['desktop','mobile','editions','full'],nargs='?',default='full')
    parser.add_argument('--port',type=int,default=5191)
    opts=parser.parse_args()
    TOTAL=328
    origin='http://127.0.0.1:'+str(opts.port)
    mobile=opts.suite=='mobile'
    errors=[]

    def intercept(route):
        url=route.request.url
        if url.startswith((cryptotools.BTC, cryptotools.ETH)):
            errors.append('Unexpected crypto history request')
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
            if opts.suite!='editions':
                paths=exercise_navigation(page,mobile)
            if opts.suite=='full':
                regression(page,paths)
            editions(page,mobile,opts.suite in ('full','editions'))
            cryptotools.localized(page,open_page,fits)
            if opts.suite in ('full','editions'):
                cryptotools.all_editions(origin)
            assert not errors,errors
        except Exception:
            print('Failed at',page.url,errors,file=sys.stderr)
            raise
        finally:
            browser.close()
