"""Renders the three gutter stills. Needs: npm i, Playwright with Chrome, Pillow."""
import base64, io, pathlib, subprocess
from PIL import Image
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).parent; out = here / '../../assets/img'
js = subprocess.run(['npx', 'esbuild', 'render-gutters.js', '--bundle', '--format=iife'], cwd=here, capture_output=True, text=True, check=True).stdout
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    q = b.new_page(); q.set_content('<body></body>'); q.add_script_tag(content=js)
    for name, file in (('straw', 'r-gutter-strawberry'), ('veg', 'r-gutter-veg'), ('hang', 'r-gutter-hanging')):
        q.evaluate('n => shoot(n, 1700, 1275)', name)
        im = Image.open(io.BytesIO(base64.b64decode(q.evaluate("document.querySelector('canvas').toDataURL('image/png').split(',')[1]")))).convert('RGBA')
        im = im.crop(im.getchannel('A').getbbox()); im.thumbnail((1100, 1100), Image.LANCZOS)
        im.save(out / f'{file}.webp', quality=90, method=6); print(file, im.size)
