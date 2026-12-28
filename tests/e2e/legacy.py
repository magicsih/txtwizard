"""Exercise the original English tools with local, synthetic data."""

import base64
import gzip
import hashlib
import io
import json
import re
import uuid
import zipfile
from pathlib import Path

from PIL import Image
from playwright.sync_api import expect


def click(page, name):
    page.get_by_role('button', name=name, exact=True).click()


def answers(page, sections=4):
    """The FAQPage data must match the visible FAQ, and the answer sections must be in the page."""
    data = [json.loads(x) for x in page.locator('script[type="application/ld+json"]').all_text_contents()]
    faqs = [item for item in data if item.get('@type') == 'FAQPage']
    assert len(faqs) == 1, len(faqs)
    expected = [[q['name'], q['acceptedAnswer']['text']] for q in faqs[0]['mainEntity']]
    shown = page.evaluate("""() => [...document.querySelectorAll('.description dt')]
        .map(dt => [dt.textContent.trim(), dt.nextElementSibling.textContent.trim()])""")
    assert shown == expected, shown
    assert page.locator('.description h3').filter(has_text='?').count() >= sections


def original(page, path):
    def fill(key, value='abc'):
        page.locator('#' + key).fill(value)

    def value(selector):
        target = page.locator(selector)
        expect(target).to_have_value(re.compile('.+'))
        return target.input_value()

    if path == '/compression':
        fill('plainText', '안녕🌍')
        click(page, 'Compress')
        assert gzip.decompress(base64.b64decode(value('#hashBase64'))).decode() == '안녕🌍'
    elif path == '/compress-text-file':
        text = ('안녕🌍,1\r\n' * 200).encode()
        for kind, suffix in (('zip', '.zip'), ('gzip', '.gz')):
            page.set_input_files('#file', {'name': '메모.txt', 'mimeType': 'text/plain', 'buffer': text})
            page.select_option('#format', kind)
            click(page, 'Compress file')
            with page.expect_download() as download:
                page.locator('a.download').click()
            assert download.value.suggested_filename == '메모.txt' + suffix
            data = Path(download.value.path()).read_bytes()
            if kind == 'zip':
                with zipfile.ZipFile(io.BytesIO(data)) as archive:
                    assert archive.namelist() == ['메모.txt'] and archive.read('메모.txt') == text
            else:
                assert gzip.decompress(data) == text
        expect(page.locator('[role=status]')).to_contain_text('% smaller')
        page.set_input_files('#file', {'name': 'a.txt', 'mimeType': 'text/plain', 'buffer': b'a'})
        expect(page.locator('a.download')).to_have_count(0)
        click(page, 'Compress file')
        expect(page.locator('[role=status]')).to_contain_text('did not get smaller')
        click(page, 'Clear')
        expect(page.get_by_role('button', name='Compress file', exact=True)).to_be_disabled()
    elif path == '/smart-decoder':
        click(page, 'Try example')
        click(page, 'Decode')
        assert json.loads(value('textarea[readonly]')) == {'status': 'ok', 'items': [1, 2]}
    elif path == '/analyzer':
        fill('inputText', 'abc def')
        expect(page.locator('body')).to_contain_text(': 7')
        expect(page.locator('body')).to_contain_text(': 2')
    elif path == '/comparison':
        fill('text1')
        fill('text2', 'xyz')
        click(page, 'Compare')
        for word in ('abc', 'xyz'):
            expect(page.locator('.diff-output')).to_contain_text(word)
    elif path == '/date-calculator':
        fill('startDate', '2026-01-01')
        fill('endDate', '2026-01-12')
        click(page, 'Calculate Difference')
        expect(page.locator('body')).to_contain_text('7 weekdays')
    elif path == '/encoding-decoding':
        fill('userInput')
        expect(page.locator('#base64')).to_have_value('YWJj')
    elif path in ('/encryption', '/decryption'):
        page.select_option('#encoding', label='Hex')
        fill('key', '0' * 32)
        fill('iv', '0' * 24)
        cipher = '4bedb6a20fa5df9741b005610d175dafb327bfe78c'
        if path == '/encryption':
            fill('plaintext', 'Hello')
            click(page, 'ENCRYPT')
            assert value('#encryptedtext').lower() == cipher
        else:
            fill('encryptedtext', cipher)
            click(page, 'DECRYPT')
            assert value('#decryptedtext') == 'Hello'
    elif path == '/hashing':
        fill('plainText')
        click(page, 'Hash')
        assert value('#hashHex').lower() == hashlib.sha256(b'abc').hexdigest()
    elif path == '/json':
        fill('inputJson', '{"key":1}')
        page.locator('button.primary').click()
        assert json.loads(value('#outputJson')) == {'key': 1}
    elif path == '/jwt':
        fill('generator-secret', 'demo-only-text-example-000000001')
        fill('generator-payload', '{"sub":"demo"}')
        click(page, 'Generate JWT')
        header, payload, signature = value('#jwt-input').split('.')
        assert header and signature and json.loads(base64.urlsafe_b64decode(payload + '=='))['sub'] == 'demo'
    elif path == '/key-generation':
        page.locator('button').filter(has_text='Generate').first.click()
        page.wait_for_function(r"() => /^0x[a-f0-9]{40}$/i.test(document.querySelector('#ethAddress')?.value)")
        # The published example for key 1 must equal what the tool derives from 1.
        page.locator('#privateKeyNumeric').fill('1')
        page.locator('#privateKeyNumeric').press('Enter')
        expect(page.locator('#btcAddress')).to_have_value('1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH')
        example = page.locator('.description .example').inner_text()
        for field in ('#btcPrivateKey', '#ethPrivateKey'):
            assert page.locator(field).input_value() in example, field
        for field in ('#btcAddress', '#ethAddress'):
            assert page.locator(field).input_value() in page.locator('.description').inner_text(), field
    elif path == '/minifier':
        source = '<p>abc</p>    <i>def</i>'
        fill('inputCode', source)
        click(page, 'Minify')
        result = value('#outputCode')
        assert len(result) < len(source) and 'abc' in result and 'def' in result
    elif path == '/password-generator':
        fill('passwordLength', '18')
        click(page, 'Generate Password')
        page.wait_for_function("() => document.querySelector('input[readonly]')?.value.length === 18")
    elif path == '/qrcode':
        fill('qrInput')
        click(page, 'Generate')
        expect(page.locator('a[download]')).to_have_attribute('href', re.compile(r'^(blob:|data:image/)'))
    elif path == '/regex':
        fill('pattern', 'a')
        fill('testInput')
        expect(page.locator('mark').first).to_have_text('a')
    elif path == '/timestamp':
        fill('tsInput', '1590000000')
        expect(page.locator('body')).to_contain_text('2020-05-20')
    else:
        raise AssertionError(path)
    if path in ('/compression', '/compress-text-file', '/encryption', '/decryption', '/key-generation'):
        answers(page)


def developer(page, tool):
    click(page, 'Try example')
    assert page.input_value('#source')
    click(page, 'Run')
    expect(page.locator('#result')).to_have_value(re.compile('.+'))
    result = page.input_value('#result')
    if tool == 'uuid':
        ids = result.splitlines()
        assert len(set(ids)) == len(ids) == 5 and all(uuid.UUID(x).version == 4 for x in ids)
    elif tool == 'cron':
        assert result.count('09:00:00 UTC') == 5
    elif tool == 'csv-json':
        assert json.loads(result)[0]['name'] == 'Lee, Sam'
    elif tool == 'json-repair':
        assert json.loads(result) == {'city': 'Oslo', 'days': [1, 2]}
    elif tool == 'yaml-json':
        assert json.loads(result)['ports'] == [80, 443]
    else:
        snippets = {
            'json-csv': ['city,days', 'Lima,3', 'Paris,5'],
            'json-yaml': ['service: api', 'ports:', '- 80', '- 443'],
            'typescript': ['export type Data', 'Array<string | null>'],
            'sql': ['SELECT', 'GROUP BY'],
            'logs': ['WARN: 2'],
            'regex': ['start of input', 'digit'],
        }
        assert all(s in result for s in snippets[tool]), result


CALC = {
    'selling-fees': 3.2, 'margin': 40, 'break-even': 50, 'roas': 4,
    'cpm': 5, 'cpc': 0.5, 'ad-budget': 750, 'mrr': 2000, 'arr': 24000,
    'churn': 5, 'ltv': 400, 'compute': 12, 'storage': 2, 'bandwidth': 9,
    'hourly': 50, 'quote': 1200, 'video-revenue': 500, 'video-size': 600,
    'work-hours': 7.5, 'app-revenue': 135,
}


def calculator(page, tool):
    output = page.locator('output')
    before = output.inner_text()
    assert float(before.split()[0].replace(',', '')) == CALC[tool], before
    click(page, 'Save for comparison')
    field = page.locator('.workspace input[type=number]').first
    field.fill(str(float(field.input_value()) * 2))
    expect(page.locator('.comparison meter')).to_have_count(2)
    expect(output).not_to_have_text(before)
    click(page, 'Reset')
    expect(output).to_have_text(before)


def finance(page, tool):
    before, balance = {
        'loan': ('$100.00', '$0.00'),
        'compound': ('$2,489.28', '$2,400.00'),
        'goal': ('$141.59', '$3,000.00'),
    }[tool]
    output = page.locator('output')
    expect(output).to_have_text(before)
    click(page, 'Save for comparison')
    page.locator('.workspace input[type=number]').nth(1).fill('6' if tool == 'loan' else '0')
    expect(output).not_to_have_text(before)
    page.locator('.workspace summary').click()
    expect(page.locator('tbody tr')).to_have_count(12)
    expect(page.locator('tbody td').last).to_have_text(balance)


def download(page):
    link = page.locator('.workspace a[download]')
    expect(link).to_be_visible(timeout=30000)
    with page.expect_download() as event:
        link.click()
    file = event.value
    try:
        return file.path().read_bytes()
    finally:
        file.delete()


def picture(kind='png'):
    if kind == 'heic':
        return Path(__file__).with_name('sample.heic').read_bytes()
    if kind == 'svg':
        return (b'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120">'
                b'<rect width="240" height="120" fill="blue"/></svg>')
    buffer = io.BytesIO()
    image = Image.new('RGB', (240, 120), 'navy')
    if kind == 'jpeg':
        info = Image.Exif()
        info[274] = 6
        info[270] = 'private-sample-94f'
        image.save(buffer, 'JPEG', exif=info)
    else:
        image.save(buffer, kind.upper())
    return buffer.getvalue()


def images(page, tool):
    kind = {'webp-png': 'webp', 'heic-jpg': 'heic', 'svg-png': 'svg', 'remove-exif': 'jpeg'}.get(tool, 'png')
    data = picture(kind)
    if tool == 'base64-image':
        page.fill('#source', base64.b64encode(data).decode())
    else:
        mime = 'image/svg+xml' if kind == 'svg' else 'image/' + kind
        page.set_input_files('#files', dict(name='sample.' + kind, mimeType=mime, buffer=data))
    if tool == 'resize':
        page.fill('.workspace input[type=number]', '100')
    elif tool == 'compress':
        click(page, '100 KB')
    click(page, 'Convert')
    if tool == 'image-base64':
        encoded = page.input_value('article textarea[readonly]')
        assert encoded == 'data:image/png;base64,' + base64.b64encode(data).decode()
        return
    result = download(page)
    if tool in ('favicon', 'app-icons'):
        sizes = [16, 32, 48, 180] if tool == 'favicon' else [48, 72, 96, 144, 192, 512, 1024]
        with zipfile.ZipFile(io.BytesIO(result)) as z:
            assert len(z.namelist()) == len(sizes)
            for n in sizes:
                with Image.open(io.BytesIO(z.read(f'icon-{n}.png'))) as icon:
                    assert icon.format == 'PNG' and icon.size == (n, n)
                    icon.load()
        return
    with Image.open(io.BytesIO(result)) as output:
        output.load()
        assert output.format == ('JPEG' if tool in ('compress', 'png-jpg', 'heic-jpg') else 'PNG')
        assert output.size == {'resize': (100, 50), 'remove-exif': (120, 240)}.get(tool, (240, 120))
        if tool == 'remove-exif':
            assert not output.getexif() and b'private-sample-94f' not in result
        if tool == 'compress':
            assert len(result) <= 100000


def document(name, *sizes):
    pages = [Image.new('RGB', size, 'blue') for size in sizes]
    stream = io.BytesIO()
    pages[0].save(stream, 'PDF', save_all=True, append_images=pages[1:])
    return dict(name=name + '.pdf', mimeType='application/pdf', buffer=stream.getvalue())


def pdf(page, tool):
    wide, tall = (120, 80), (80, 120)
    if tool == 'images':
        files = [dict(name='sample.png', mimeType='image/png', buffer=picture())]
    elif tool == 'merge':
        files = [document('first', wide), document('second', tall)]
    else:
        files = [document('input', wide, tall)]
    page.set_input_files('#files', files)
    preview = page.locator('.pages article img')
    expect(preview).to_have_count(1 if tool == 'images' else 2, timeout=30000)
    if tool == 'reorder':
        click(page, 'Move page 2 earlier')
        expect(preview.first).to_have_attribute('alt', 'Source page 2')
    elif tool == 'rotate':
        page.locator('.pages button').filter(has_text='Rotate').first.click()
        expect(preview.first).to_have_attribute('style', re.compile('90deg'))
    elif tool == 'split':
        page.fill('.workspace input[type=text]', '2,1')
        page.check('.workspace input[type=checkbox]')
    click(page, 'Export')
    result = download(page)
    if tool == 'split':
        with zipfile.ZipFile(io.BytesIO(result)) as z:
            assert z.namelist() == ['page-001.pdf', 'page-002.pdf']
            outputs = [z.read(name) for name in z.namelist()]
    else:
        outputs = [result]
    for content in outputs:
        assert content.startswith(b'%PDF-') and content.rstrip().endswith(b'%%EOF')
    if tool == 'images':
        return
    # Parse the exported documents again using the tool's own preview renderer.
    page.set_input_files('#files', [
        dict(name=f'result-{i}.pdf', mimeType='application/pdf', buffer=data)
        for i, data in enumerate(outputs)
    ])
    expect(page.locator('.pages article p').first).to_contain_text('result-0.pdf', timeout=30000)
    expect(preview).to_have_count(2)
    landscape = preview.evaluate_all("""async imgs => {
        await Promise.all(imgs.map(img => img.decode()))
        return imgs.map(img => img.naturalWidth > img.naturalHeight)
    }""")
    assert landscape == {
        'merge': [True, False], 'rotate': [False, False],
        'split': [False, True], 'reorder': [False, True],
    }[tool], landscape


def printable(page, tool):
    page.select_option('.workspace select', 'Letter')
    sheet = page.locator('.sheet')
    if tool == 'calendar':
        page.fill('input[type=month]', '2024-02')
        expect(sheet.locator('h2')).to_contain_text('2024-02')
        cells = sheet.locator('.calendar span').all_inner_texts()
        assert len(cells) == 49 and cells[11] == '1' and cells[39] == '29' and not cells[40]
    elif tool == 'graph':
        for dimension in ('width', 'height'):
            expect(sheet.locator('#squares')).to_have_attribute(dimension, '5')
    elif tool == 'lined':
        expect(sheet.locator('.rule')).to_have_count(23)
    elif tool == 'planner':
        expect(sheet.locator('.day')).to_have_count(7)
    elif tool == 'handwriting':
        page.fill('.workspace input', 'Blue')
        expect(sheet.locator('.practice')).to_have_text(['Blue'] * 9)
    elif tool == 'checklist':
        page.fill('.workspace textarea', 'Book\nTea')
        expect(sheet.locator('.task')).to_have_text(['□ Book', '□ Tea'])
    elif tool == 'bingo':
        cells = sheet.locator('.bingo span')
        before = cells.all_inner_texts()
        click(page, 'New sheet')
        expect(cells).to_have_count(30)
        assert before != cells.all_inner_texts()
        expect(cells.nth(17)).to_have_text('★')
    elif tool in ('sudoku', 'words', 'math'):
        click(page, 'Show answers')
        expect(sheet.locator('h2')).to_contain_text('Answers')
        if tool == 'sudoku':
            cells = sheet.locator('.sudoku span').all_inner_texts()
            assert len(cells) == 81
            for row in range(0, 81, 9):
                assert set(cells[row:row+9]) == set('123456789')
        elif tool == 'words':
            expect(sheet.locator('.letters span')).to_have_count(100)
            assert sheet.locator('.marked').count() >= 8
        else:
            sums = sheet.locator('.sums div')
            expect(sums).to_have_count(20)
            for item in sums.all_inner_texts():
                a, b, total = map(int, re.findall(r'\d+', item))
                assert a + b == total
    else:
        raise AssertionError(tool)
    assert page.pdf(prefer_css_page_size=True).startswith(b'%PDF-')


def daily(page, tool):
    click(page, 'Hint')
    if tool == 'sudoku':
        active = page.locator('.grid .chosen')
        expect(active).to_have_text(re.compile(r'^[1-9]$'))
        digit = active.inner_text()
        click(page, 'Erase')
        expect(active).to_have_text('')
        page.locator('.keys button').nth(int(digit) - 1).click()
        expect(active).to_have_text(digit)
        expect(page.locator('.grid .wrong')).to_have_count(0)
    elif tool == 'words':
        status = page.locator('.workspace strong[role=status]')
        expect(status).to_contain_text('Find the last letter of')
        word = status.inner_text().split()[-1].rstrip('.')
        cells = page.locator('.letters button')
        letters = cells.all_inner_texts()
        start = cells.evaluate_all("ls=>ls.findIndex(el=>el.classList.contains('chosen'))")
        assert len(letters) == 100 and start >= 0
        for step in (1, 10, 11, 9, -1, -10, -11, -9):
            positions = [start + step * i for i in range(len(word))]
            if any(i < 0 or i >= 100 for i in positions):
                continue
            if ''.join(letters[i] for i in positions) == word:
                cells.nth(positions[-1]).click()
                if page.locator('.done').count():
                    break
                click(page, 'Hint')
        expect(page.locator('.done')).to_contain_text(word)
    else:
        raise AssertionError(tool)


def exercise(page, path):
    if path.count('/') == 1:
        original(page, path)
        return
    _, category, tool = path.split('/')
    handler = {
        'dev': developer, 'calc': calculator, 'finance': finance, 'images': images,
        'pdf': pdf, 'print': printable, 'play': daily,
    }[category]
    handler(page, tool)
