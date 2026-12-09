#!/usr/bin/env python3
"""Export images used by render trees.
Usage: python3 tools/export_images.py <fig_images_dir> <trees_dir> <public_images_dir>
"""
import sys, json, os
from PIL import Image

src, trees, dst = sys.argv[1:4]
os.makedirs(dst, exist_ok=True)
used = set(json.load(open(os.path.join(trees, '_images.json'))))
for h in sorted(used):
    p = os.path.join(src, h)
    out = os.path.join(dst, h + '.webp')
    if not os.path.exists(p) or os.path.exists(out):
        continue
    try:
        im = Image.open(p)
        if im.mode not in ('RGB', 'RGBA'):
            im = im.convert('RGBA')
        if im.width > 1600:
            im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
        im.save(out, 'WEBP', quality=88)
    except Exception as e:
        print('skip', h, e)
print('exported', len(os.listdir(dst)))
