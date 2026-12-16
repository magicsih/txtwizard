"""Exercise exact unit conversion, fees, downside scenarios and recovery."""

from playwright.sync_api import expect


CASES = {
    "btc-satoshi": (["1", "sat"], ["0.00000001", "1"]),
    "eth-units": (
        ["1000000000000000001", "Wei"],
        ["1.000000000000000001", "1000000000.000000001", "1000000000000000001"],
    ),
    "bitcoin-fee": (["101", "1.01", "100000"], ["103", "0.00000103", "0.103"]),
    "ethereum-gas": (["25000", "10", "3000"], ["0.00025", "250000000000000", "0.75"]),
    "profit": (["2", "30", "20", "1", "2"], ["-23", "-37.7049", "61"]),
    "dca": (["100", "100\n50", "50", "1"], ["3", "202", "67.33333333", "-52"]),
    "staking": (["10", "10", "365", "10", "2500"], ["0.9", "2250"]),
    "mining": (["0.001", "20000", "1000", "1", "2"], ["-6", "20", "24"]),
}


def exercise(page, slug):
    slug = slug.rstrip("/").split("/")[-1]
    fields, expected = CASES[slug]
    card = page.locator(".crypto-math")
    button = card.locator("[data-math-run]")
    outputs = card.locator("output")
    card.locator("[data-math-reset]").click()
    for i, value in enumerate(fields):
        field = card.locator(f'[data-math-field="{i}"]')
        if value in {"sat", "Wei"}:
            field.select_option(value)
        else:
            field.fill(value)
    button.click()
    expect(outputs).to_have_count(len(expected))
    for i, value in enumerate(expected):
        expect(outputs.nth(i)).to_have_attribute("data-value", value)
        expect(outputs.nth(i)).to_contain_text(value)
    card.locator('[data-math-field="0"]').fill("-1")
    expect(outputs).to_have_count(0)
    button.click()
    expect(card.get_by_role("alert")).to_be_visible()
    card.locator("[data-math-example]").click()
    expect(card.get_by_role("alert")).to_have_count(0)
    expect(outputs).to_have_count(len(expected))
