"""Browser journeys for the creative, print and puzzle tools."""

import re

from playwright.sync_api import expect


def _media(page, slug):
    go = page.locator(".media button.go")
    expect(go).to_be_disabled()
    page.locator("[data-example]").click()
    page.locator(".media a[download], .media [role=alert]").first.wait_for(timeout=30000)
    assert not page.locator(".media [role=alert]").count(), page.locator(".media").inner_text()
    link = page.locator(".media a[download]")
    ext = {
        "pdf-text": "txt",
        "pdf-sizes": "csv",
        "pdf-picture": "png",
        "photo-palette": "txt",
        "photo-ascii": "txt",
    }.get(slug, "pdf" if slug.startswith("pdf-") else "png")
    expect(link).to_have_attribute("download", slug + "." + ext)
    data = link.evaluate(
        """async a => {
            const bytes = new Uint8Array(await (await fetch(a.href)).arrayBuffer())
            return {header: Array.from(bytes.slice(0, 8)), size: bytes.length}
        }"""
    )
    assert data["size"] > 5
    if ext == "pdf":
        assert data["header"][:5] == list(b"%PDF-")
        count = {
            "pdf-drop": 2,
            "pdf-repeat": 4,
            "pdf-blanks": 4,
            "pdf-handout": 2,
            "pdf-cover": 4,
            "pdf-spreads": 6,
        }.get(slug, 3)
        expect(page.locator(".output strong")).to_contain_text(str(count) + " pages")
    elif ext == "png":
        assert data["header"] == list(b"\x89PNG\r\n\x1a\n")
        dims = page.locator(".output img").evaluate(
            "async img => {await img.decode();return [img.naturalWidth, img.naturalHeight]}"
        )
        assert dims == {
            "photo-crop": [320, 320],
            "photo-avatar": [320, 320],
            "photo-turn": [320, 480],
            "photo-frame": [520, 360],
            "photo-sheet": [960, 480],
            "pdf-picture": [1240, 840],
        }.get(slug, [480, 320])
    elif slug == "pdf-sizes":
        expect(page.locator(".output pre")).to_contain_text("1,620.00,420.00")
    elif slug == "pdf-text":
        expect(page.locator(".output pre")).to_contain_text("Garden notes 3")
    elif slug == "photo-palette":
        assert page.locator(".output code").count() >= 3
    elif slug == "photo-ascii":
        assert len(page.locator(".output pre").text_content().splitlines()) >= 10

    if slug in {"photo-avatar", "photo-alpha", "photo-ink", "photo-duo"}:
        corner, center = page.locator(".output img").evaluate(
            """img => {
                const canvas = document.createElement('canvas')
                canvas.width = img.naturalWidth
                canvas.height = img.naturalHeight
                const ctx = canvas.getContext('2d')
                ctx.drawImage(img, 0, 0)
                return [[0,0], [canvas.width/2,canvas.height/2]].map(
                    ([x,y]) => Array.from(ctx.getImageData(x,y,1,1).data))
            }"""
        )
        if slug in {"photo-avatar", "photo-alpha"}:
            assert corner[3] == 0 and center[3] == 255
        elif slug == "photo-ink":
            assert corner[:3] == [255] * 3
            assert center[:3] in ([255] * 3, [0] * 3)
        else:
            assert corner[:3] == [255, 220, 146]
    if slug in {"photo-reflect", "pdf-cover"}:
        # Replacing a successful example with malformed data must revoke its link.
        picker = page.locator(".media input[type=file]")
        pdf = slug == "pdf-cover"
        picker.set_input_files({
            "name": "broken.pdf" if pdf else "broken.png",
            "mimeType": "application/pdf" if pdf else "image/png",
            "buffer": b"malformed local example",
        })
        expect(link).to_have_count(0)
        go.click()
        expect(page.locator(".media [role=alert]")).to_be_visible()
        page.locator("[data-example]").click()
        expect(link).to_be_visible()
    if slug == "photo-frame":
        width = page.locator(".media input[type=number]")
        width.fill("0")
        expect(link).to_have_count(0)
        go.click()
        expect(page.locator(".media [role=alert]")).to_be_visible()
        width.fill("6")
        go.click()
        expect(page.locator(".output strong")).to_contain_text("492 × 332")
    if slug == "pdf-drop":
        field = page.locator(".media input[type=text]")
        field.fill("1-3")
        go.click()
        expect(page.locator(".media [role=alert]")).to_contain_text("Keep at least one")
        field.fill("3")
        go.click()
        expect(link).to_be_visible()


def _print(page, slug):
    sheet = page.locator("section.sheet")
    expect(sheet).to_be_visible()
    if slug in {"sheet-table", "sheet-lines", "sheet-clocks", "sheet-points"}:
        initial = sheet.inner_html()
        page.locator("[data-next]").click()
        assert initial != sheet.inner_html()
        page.locator("[data-key]").click()
        expect(sheet.locator("h2")).to_contain_text("Answers")
    elif slug == "sheet-cards":
        page.locator(".controls textarea").fill("Missing separator")
        expect(page.locator(".controls button.go")).to_be_disabled()
        page.locator(".controls textarea").fill("North | South\nEast | West")
        expect(sheet.locator(".pair")).to_have_count(2)
    elif slug == "sheet-story":
        page.locator(".controls select").select_option("8")
        expect(sheet.locator("rect")).to_have_count(8)
    else:
        number = page.locator(".controls input")
        value = int(number.input_value()) + 1
        number.fill(str(value))
        if slug == "sheet-music":
            expect(sheet.locator("path")).to_have_count(value * 5)
        elif slug == "sheet-dots":
            expect(sheet.locator("pattern")).to_have_attribute("width", str(4 * value))
        elif slug == "sheet-fractions":
            expect(sheet.locator("rect")).to_have_count(value * (value + 1) // 2)
        elif slug == "sheet-cube":
            expect(sheet.locator("g")).to_have_attribute(
                "transform", re.compile(r"scale\(" + str(4 * value) + r"\)")
            )
        else:
            raise AssertionError(slug)
    page.evaluate("window.print = () => { window.didPrint = true }")
    page.locator(".controls button.go").click()
    assert page.evaluate("window.didPrint")
    page.emulate_media(media="print")
    try:
        expect(page.locator("nav.directory")).to_be_hidden()
        expect(page.locator(".controls")).to_be_hidden()
        expect(sheet).to_be_visible()
        for paper in ("A4", "Letter"):
            data = page.pdf(format=paper)
            assert len(re.findall(rb"/Type\s*/Page\b", data)) == 1, (slug, paper)
    finally:
        page.emulate_media(media="screen")


def _puzzle(page, slug):
    tiles = page.locator(".game button")
    state = page.locator("[data-moves]")
    expect(state).to_have_attribute("data-moves", "0")
    if slug == "number-race":
        page.locator(".game button").filter(has_text=re.compile(r"^1$")).click()
    elif slug == "corner-tide":
        first = tiles.first.inner_text()
        next(t for t in tiles.all() if t.inner_text() != first).click()
    elif slug == "slide-nine":
        gap = next(i for i, t in enumerate(tiles.all()) if not t.inner_text())
        tiles.nth(gap + (1 if gap % 3 == 0 else -1)).click()
    elif slug == "river-crossing":
        tiles.nth(2).click()
    else:
        page.locator(".game button:enabled").first.click()
    expect(state).to_have_attribute("data-moves", "1")
    page.locator("[data-undo]").click()
    expect(state).to_have_attribute("data-moves", "0")
    if slug == "garden-queens":
        for i, x in enumerate([1, 3, 5, 0, 2, 4]):
            tiles.nth(i * 6 + x).click()
        expect(state).to_have_attribute("data-solved", "true")
    if slug == "number-race":
        for digit in range(1, 17):
            tiles.filter(has_text=re.compile("^" + str(digit) + "$")).click()
        expect(state).to_have_attribute("data-solved", "true")
    page.locator("[data-reset]").click()
    expect(state).to_have_attribute("data-solved", "false")


def exercise(page, path):
    """Run one verified journey on an already loaded /create/ route."""
    page.locator('main.creative[data-ready="true"]').wait_for()
    slug = path.split("/")[-1]
    if slug.startswith(("photo-", "pdf-")):
        _media(page, slug)
    elif slug.startswith("sheet-"):
        _print(page, slug)
    else:
        _puzzle(page, slug)
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), slug
