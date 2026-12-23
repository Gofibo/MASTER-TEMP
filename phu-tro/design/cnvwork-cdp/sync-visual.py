"""Bundle the exact shared tokens/font files for the standalone review artifact."""
from pathlib import Path
import base64
import hashlib
import re

root = Path(__file__).resolve().parents[2]
page = Path(__file__).with_name('S06Crm-cdp.html')
tokens = (root / 'master/tokens.css').read_text()
font_path = root / 'master/visual/fonts.css'
fonts = font_path.read_text()
def font_url(match):
    data = (font_path.parent / match[1]).resolve().read_bytes()
    return "url('data:font/woff2;base64," + base64.b64encode(data).decode() + "')"
fonts = re.sub(r"url\('([^']+)'\)", font_url, fonts)
tokens = re.sub(r"@import[^;]+;", '', tokens)
digest = hashlib.sha256((root / 'master/tokens.css').read_bytes()).hexdigest()
bundle = '<style data-source="master/tokens.css;master/visual/fonts.css" data-token-sha256="' + digest + '">\n' + fonts + '\n' + tokens + '\n</style>'
html = page.read_text()
html = re.sub(r'<style data-source="master/tokens.css;master/visual/fonts.css".*?</style>', lambda _: bundle, html, flags=re.S)
html = html.replace('<link rel="stylesheet" href="../../master/tokens.css">', bundle)
page.write_text(html)
print('Bundled shared tokens unchanged, local font subsets; SHA256', digest)
