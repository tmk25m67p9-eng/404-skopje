#!/usr/bin/env python3
"""Removes every picture from the saved PDF copies of pages and redraws their preview pictures from them.

Usage:  python3 kit/hide-pictures.py <town>

A page's own pictures can show private people, pupils among them, and a saved copy that shows a private person is not
kept. The text and layout are what a finding needs. Copies without a PDF are captured again instead (kit/evidence.mjs,
which saves no pictures). The capture date does not change: it is the same capture, without its pictures.
"""
import json
import sys
from pathlib import Path

import pymupdf

folder = Path('public/towns') / (sys.argv[1] if len(sys.argv) > 1 else '') / 'evidence'
index = json.loads((folder / 'index.json').read_text(encoding='utf-8'))
records = {r['id']: r for r in index['findings'].values()}
WIDTH, TALL = 640, 1600  # the size of a preview picture: half of a 1280 pixel window, at most 3200 page pixels

for ident, record in sorted(records.items()):
    if not record.get('pdf'):
        continue
    path = folder / record['pdf']
    doc = pymupdf.open(path)
    seen = set()
    for page in doc:
        for image in page.get_images(full=True):
            if image[0] not in seen:
                seen.add(image[0])
                page.delete_image(image[0])
    data = doc.tobytes(garbage=4, deflate=True)
    doc.close()
    path.write_bytes(data)

    doc = pymupdf.open(path)
    left = [i for p in doc for i in p.get_images(full=True) if i[2] > 1 or i[3] > 1]
    if left:
        sys.exit(f'{path.name}: {len(left)} pictures could not be removed')
    if record.get('screenshot'):
        sheet = pymupdf.open()
        target = sheet.new_page(width=WIDTH, height=TALL)
        y = 0
        for page in doc:
            if y >= TALL:
                break
            scale = WIDTH / page.rect.width
            height = page.rect.height * scale
            target.insert_image(pymupdf.Rect(0, y, WIDTH, y + height), pixmap=page.get_pixmap(matrix=pymupdf.Matrix(scale * 2, scale * 2)))
            y += height
        target.set_cropbox(pymupdf.Rect(0, 0, WIDTH, min(max(y, 1), TALL)))
        target.get_pixmap().save(folder / record['screenshot'], jpg_quality=65)
    record['pictures'] = 'removed'
    print(f'{ident}: {len(seen)} pictures removed')

for n, record in index['findings'].items():
    if record['id'] in records and records[record['id']].get('pictures'):
        record['pictures'] = 'removed'
(folder / 'index.json').write_text(json.dumps(index, ensure_ascii=False, indent=2), encoding='utf-8')
