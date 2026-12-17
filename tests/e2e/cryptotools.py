"""Local-only browser checks for the crypto directory and its localized routes."""
from concurrent.futures import ThreadPoolExecutor
from html import unescape
import json
from pathlib import Path
import re
from urllib.request import urlopen

from playwright.sync_api import expect
import cryptoaddress
import cryptomath

BASE = 'https://www.txtwizard.net'
CRYPTO = Path(__file__).resolve().parents[2] / 'src/lib/crypto'
NAMES = json.loads((CRYPTO / 'names.json').read_text(encoding='utf-8'))
DIRECTORY = json.loads((CRYPTO / 'directory.json').read_text(encoding='utf-8'))
MATH_GUIDES = json.loads((CRYPTO / 'math/guide.json').read_text(encoding='utf-8'))
GUIDES = {'quantum-security-guide': 'bip', 'post-quantum-algorithms': 'kem'}
SLUGS = sorted(set(cryptoaddress.CASES) | set(cryptomath.CASES) | set(GUIDES))
BTC = 'https://blockstream.info/api/address/'
ETH = 'https://ethereum-rpc.publicnode.com/'


def path_for(lang, slug=''):
    return ('' if lang == 'en' else '/' + lang) + '/crypto' + ('/' + slug if slug else '')


def check_document(html, lang, slug):
    path = path_for(lang, slug)
    assert f'<html lang="{lang}"' in html, path
    if lang == 'ar':
        assert '<html lang="ar" dir="rtl">' in html, path
    assert f'<link rel="canonical" href="{BASE}{path}"' in html, path
    links = dict(re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"', html))
    expected = {code: BASE + path_for(code, slug) for code in NAMES}
    assert links == {**expected, 'x-default': expected['en']}, path
    heading = re.search('<h1[^>]*>(.*?)</h1>', html)
    name = NAMES[lang][slug] if slug else DIRECTORY[lang]['title']
    assert heading and name in unescape(heading[1]), path
    assert re.search(r'<meta name="description" content="[^"]+"', html), path
    if slug in cryptomath.CASES:
        assert all(text in unescape(html) for text in MATH_GUIDES[lang][slug]), path
    if not slug:
        # The static page must link to the same language before any script runs.
        entries = re.findall(r'<div class="entry[^>]*>.*?<bdi[^>]*>(.*?)</bdi>', html, re.S)
        assert sorted(map(unescape, entries)) == sorted(NAMES[lang][s] for s in SLUGS), path
        assert all(f'{path_for(lang, s).lstrip("/")}"' in html for s in SLUGS), path


def all_editions(origin):
    assert len(NAMES) == 16 and len(SLUGS) == 17

    def visit(pair):
        lang, slug = pair
        with urlopen(origin + path_for(lang, slug), timeout=25) as response:
            check_document(response.read().decode(), lang, slug)

    with ThreadPoolExecutor(max_workers=3) as workers:
        list(workers.map(visit, [(lang, slug) for lang in NAMES for slug in ['', *SLUGS]]))
    print('Verified 288 localized crypto pages', flush=True)


def directory(page, fits):
    page.locator('main .trail a').click()
    expect(page.locator('main h1')).to_contain_text(DIRECTORY['ko']['title'])
    links = page.locator('main .entry a').evaluate_all('ls=>ls.map(a=>a.pathname)')
    assert sorted(links) == [path_for('ko', slug) for slug in SLUGS]
    fits(page)
    page.locator('nav select').select_option('ar')
    expect(page.locator('main h1')).to_contain_text(DIRECTORY['ar']['title'])
    expect(page.locator('html')).to_have_attribute('dir', 'rtl')
    expect(page.locator('html')).to_have_attribute('lang', 'ar')
    fits(page)
    page.locator(f'main a[href$="{path_for("ar", "profit")}"]').click()
    expect(page.locator('main h1')).to_have_text(NAMES['ar']['profit'])
    expect(page.locator('.math-guide li')).to_have_count(3)
    expect(page.locator('.math-guide')).to_contain_text('201 USD = 100 × 2 + 1')
    cryptomath.exercise(page, 'profit')
    fits(page)
    recent = page.evaluate("""() => {
        try { return JSON.parse(localStorage.getItem('txtwizard.recent') || '[]') } catch { return [] }
    }""")
    assert '/crypto' not in recent


def history(page):
    field = page.locator('#cryptoAddressInput')
    consent = page.locator('#historyConsent')
    button = page.locator('#historyCheck')
    status = page.locator('#historyStatus')
    calls, pending = [], []
    mode = 'spent'

    def answer(route):
        req = route.request
        calls.append(req.url)
        assert 'referer' not in req.headers and 'cookie' not in req.headers
        headers = {'access-control-allow-origin': '*'}
        if mode == 'delay':
            pending.append(route)
        elif mode == 'failed':
            route.fulfill(status=429, headers=headers, body='')
        elif mode == 'malformed':
            route.fulfill(json={'address': cryptoaddress.BTC}, headers=headers)
        elif req.url.startswith(BTC):
            assert req.url == BTC + cryptoaddress.BTC and req.method == 'GET'
            route.fulfill(json={'address': cryptoaddress.BTC, 'chain_stats': {'spent_txo_count': 1},
                                'mempool_stats': {'spent_txo_count': 0}}, headers=headers)
        else:
            payload = req.post_data_json
            method = payload['method']
            assert req.method == 'POST' and req.url == ETH
            assert payload['params'] == ([] if method == 'eth_chainId' else [cryptoaddress.ETH, 'latest'])
            result = {'eth_chainId': '0x1', 'eth_getCode': '0x1234' if mode == 'code' else '0x',
                      'eth_getTransactionCount': '0x0' if mode == 'empty' else '0x1'}[method]
            route.fulfill(json={'id': payload['id'], 'jsonrpc': '2.0', 'result': result}, headers=headers)

    def run(expected):
        count = len(calls)
        expect(button).to_be_disabled()
        consent.check()
        expect(button).to_be_enabled()
        assert len(calls) == count
        button.click()
        expect(consent).not_to_be_checked()
        expect(status).to_have_attribute('data-status', expected)
        expect(button).to_be_disabled()

    page.route(BTC + '**', answer)
    page.route(ETH, answer)
    try:
        field.fill(cryptoaddress.BTC)
        field.press('Enter')
        expect(status).to_have_attribute('data-status', 'idle')
        expect(page.locator('.history')).to_contain_text('Blockstream')
        consent.check()
        consent.uncheck()
        assert not calls
        run('spent')
        assert calls == [BTC + cryptoaddress.BTC]
        for mode in ['malformed', 'failed']:
            run('failed')
        mode = 'delay'
        with page.expect_request(BTC + '**'):
            run('loading')
        field.fill(cryptoaddress.ETH)
        expect(consent).to_have_count(0)
        field.press('Enter')
        expect(page.locator('.history')).to_contain_text('PublicNode')
        pending[0].abort()
        expect(status).to_have_attribute('data-status', 'idle')
        for mode in ['nonce', 'code', 'empty']:
            run(mode)
        consent.check()
        field.fill(cryptoaddress.BTC)
        field.press('Enter')
        expect(consent).not_to_be_checked()
        expect(status).to_have_attribute('data-status', 'idle')
        saved = page.evaluate("""() => {
            let store = '';
            try {store = JSON.stringify([localStorage,sessionStorage])} catch {}
            return store + JSON.stringify(window.dataLayer || []) + location.href;
        }""")
        assert cryptoaddress.BTC not in saved and cryptoaddress.ETH not in saved
    finally:
        page.unroute(BTC + '**', answer)
        page.unroute(ETH, answer)


def exercise(page, slug):
    if slug in cryptoaddress.CASES:
        cryptoaddress.exercise(page, slug)
        if slug in ('quantum-risk', 'public-key-exposure'):
            history(page)
        else:
            expect(page.locator('#historyConsent')).to_have_count(0)
    elif slug in cryptomath.CASES:
        cryptomath.exercise(page, slug)
    else:
        topic = page.locator(f'details[data-topic="{GUIDES[slug]}"]')
        summary = topic.locator('summary')
        if topic.locator('p').is_visible():
            summary.click()
        expect(topic.locator('p')).to_be_hidden()
        summary.press('Enter')
        expect(topic.locator('p')).to_be_visible()
        assert topic.locator('a').first.get_attribute('href').startswith('https://')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), slug


def localized(page, open_page, fits):
    open_page(page, '/ko/key-generation')
    page.locator('main a[href="/ko/crypto/quantum-risk"]').click()
    expect(page.locator('main h1')).to_have_text(NAMES['ko']['quantum-risk'])
    page.locator('#cryptoAddressExample').click()
    page.locator('#cryptoAddressCheck').click()
    page.locator('#historyConsent').check()
    page.locator('nav select').select_option('ar')
    expect(page.locator('html')).to_have_attribute('dir', 'rtl')
    expect(page.locator('main h1')).to_have_text(NAMES['ar']['quantum-risk'])
    expect(page.locator('#cryptoAddressInput')).to_have_value('')
    expect(page.locator('#historyConsent')).to_have_count(0)
    history(page)
    fits(page)
    page.locator('main a[href="/ar/crypto/post-quantum-algorithms"]').click()
    expect(page.locator('main h1')).to_have_text(NAMES['ar']['post-quantum-algorithms'])
    exercise(page, 'post-quantum-algorithms')
    page.locator('.editions a[lang=en]').click()
    expect(page.locator('html')).to_have_attribute('dir', 'ltr')
    expect(page.locator('main h1')).to_have_text(NAMES['en']['post-quantum-algorithms'])
    open_page(page, '/ko/crypto/staking')
    directory(page, fits)
