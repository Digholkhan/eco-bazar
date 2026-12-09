import sys, re
from playwright.sync_api import sync_playwright
from PIL import Image
paths = sys.argv[1].split(',')
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1920, 'height': 1000})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    for path in paths:
        pg.goto('http://127.0.0.1:5173' + path, wait_until='networkidle')
        pg.wait_for_timeout(800)
        pg.screenshot(path='/home/claude/work/s_%s.png' % re.sub(r'\W', '_', path), full_page=True)
    print('errs', errs[:3])
    b.close()
