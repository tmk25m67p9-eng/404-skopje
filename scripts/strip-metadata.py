#!/usr/bin/env python3
"""Removes metadata that can say who or what made a file: the creator, producer and title of PDFs (headless Chrome writes the browser's full
user-agent string there), and EXIF/comment data in JPEG and PNG images. Works in place on everything under the folders you give (default: public/).

    npm run anon:strip                 # public/
    npm run anon:strip -- some/folder
Needs Pillow and pypdf (npm run setup installs them)."""
import sys
from pathlib import Path

try:
    import pypdf
    from PIL import Image
except ImportError as missing:
    sys.exit(f"{missing.name} is not installed: run `npm run setup` first. Nothing was changed.")

roots = [Path(p) for p in (sys.argv[1:] or ["public"])]
pdfs = imgs = 0
for root in roots:
    for f in root.rglob("*"):
        low = f.suffix.lower()
        if low == ".pdf":
            r = pypdf.PdfReader(str(f))
            if not r.metadata or not any(r.metadata.get(k) for k in ("/Author", "/Creator", "/Producer", "/Subject", "/Keywords")):
                continue
            w = pypdf.PdfWriter(clone_from=r)
            w.add_metadata({"/Creator": "404-kit", "/Producer": "404-kit", "/Author": "", "/Subject": "", "/Keywords": ""})
            with open(f, "wb") as out:
                w.write(out)
            pdfs += 1
        elif low in (".jpg", ".jpeg", ".png"):
            im = Image.open(f)
            if not (len(im.getexif()) or im.info.get("comment") or im.info.get("xmp") or any(k in im.info for k in ("Author", "Software", "Comment", "Description"))):
                continue
            im.load()
            clean = Image.new(im.mode, im.size)
            clean.putdata(list(im.getdata()))
            clean.save(f, quality=95 if low != ".png" else None, optimize=True)
            imgs += 1
print(f"stripped metadata from {pdfs} PDF(s) and {imgs} image(s)")
