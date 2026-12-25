#!/usr/bin/env python3
"""
A budget typed with an old font holds its text in Latin codes (“DANO^NI PRIHODI” for „ДАНОЧНИ ПРИХОДИ“): a Cyrillic search finds
nothing. This turns the codes into Cyrillic letter by letter, so every word and digit stays as the file has it. Nothing is machine-read.
  python3 kit/latin-codes.py <pdf> <slug> "<title>" --town <town> [--source URL]
Output: public/towns/<town>/documents/<slug>/pages.json, the same shape as kit/ocr.py. Needs PyMuPDF (`npm run setup` installs it).
Use it only on a file whose whole text is in these codes: real Latin words would be turned into Cyrillic too.
"""
import argparse, json, os, time
import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
LATIN = 'abvgd|e`zyijklqmnwoprst}ufhc~x{' + 'ABVGD\\E@ZYIJKLQMNWOPRST]UFHC^X['
CYRILLIC = 'абвгдѓежзѕијклљмнњопрстќуфхцчџш' + 'АБВГДЃЕЖЗЅИЈКЛЉМНЊОПРСТЌУФХЦЧЏШ'
TABLE = str.maketrans(LATIN, CYRILLIC)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('pdf'); ap.add_argument('slug'); ap.add_argument('title')
    ap.add_argument('--town', required=True); ap.add_argument('--source', default='')
    a = ap.parse_args()
    pages = [{'n': n, 'text': page.get_text().translate(TABLE).strip()} for n, page in enumerate(pymupdf.open(a.pdf), 1)]
    out_dir = os.path.join(HERE, '..', 'public', 'towns', a.town, 'documents', a.slug)
    os.makedirs(out_dir, exist_ok=True)
    meta = dict(slug=a.slug, title=a.title, source=a.source, pages=len(pages), engine='kit/latin-codes.py', made=time.strftime('%Y-%m-%d'), converted=True)
    json.dump(dict(meta=meta, pages=pages), open(os.path.join(out_dir, 'pages.json'), 'w', encoding='utf8'), ensure_ascii=False)
    print(f'{a.slug}: {len(pages)} pages, {sum(len(p["text"]) for p in pages)} characters')

if __name__ == '__main__':
    main()
