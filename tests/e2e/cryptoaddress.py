"""Public test vectors from BIP 350, EIP-55 and the SEC 2 generator point."""
from playwright.sync_api import expect

BTC = 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4'
ETH = '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed'
TAPROOT = 'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0'
PUBLIC_POINT = '0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798'

CASES = {
    'bitcoin-address': (BTC.upper(), ['checksum verified', 'P2WPKH', BTC]),
    'ethereum-address': (ETH, ['Mixed case matches EIP-55', ETH]),
    'ethereum-checksum': (ETH.lower(), ['No mixed-case checksum', ETH]),
    'public-key-to-address': (PUBLIC_POINT, ['1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH',
                                             '0x7E5F4552091A69125d5DfCb7b8C2659029395Bdf']),
    'bitcoin-address-type': (TAPROOT, ['P2TR', 'Bech32m', 'scriptPubKey', '5120'+PUBLIC_POINT[2:]]),
    'quantum-risk': (TAPROOT, ['Taproot output key is visible', 'cannot establish quantum resistance']),
    'public-key-exposure': (ETH, ['signed transaction', 'cannot establish quantum resistance']),
}


def exercise(page, slug):
    value, checks = CASES[slug]
    field = page.locator('#cryptoAddressInput')
    run = page.locator('#cryptoAddressCheck')
    output = page.locator('#cryptoAddressResult')
    error = page.locator('#cryptoAddressError')
    page.locator('#cryptoAddressExample').click()
    run.click()
    expect(output).to_be_visible()
    field.fill('not-an-address')
    expect(output).to_have_count(0)
    run.click()
    expect(error).to_be_visible()
    expect(output).to_have_count(0)
    field.fill(value)
    field.press('Enter')
    expect(error).to_have_count(0)
    for item in checks:
        expect(output).to_contain_text(item)
    if slug in ('quantum-risk','public-key-exposure'):
        field.fill(BTC)
        expect(output).to_have_count(0)
        run.click()
        expect(output).to_contain_text('public key hash')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
