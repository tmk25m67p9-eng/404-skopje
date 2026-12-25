#!/usr/bin/env python3
"""
A budget typed with an old font holds its text in Latin codes (“DANO^NI PRIHODI” for „ДАНОЧНИ ПРИХОДИ“): a Cyrillic search finds
nothing. This turns the codes into Cyrillic letter by letter, so every word and digit stays as the file has it. Nothing is machine-read.
  python3 kit/latin-codes.py <pdf> <slug> "<title>" --town <town> [--source URL] [--rows [--fonts REGEX] [--codes]]
--fonts is for a file that also holds real Cyrillic or real Latin letters: only text in the named (old) fonts is converted.
--codes leaves the codes of programmes (A00, JDA: three signs standing alone) in Latin, as the page shows them.
--rows puts everything printed on one line of the page on one line of the text, left to right, so an item stands beside its amounts.
Output: public/towns/<town>/documents/<slug>/pages.json, the same shape as kit/ocr.py. Needs PyMuPDF (`npm run setup` installs it).
Without --fonts, use it only on a file whose whole text is in these codes: real Latin words would be turned into Cyrillic too.
"""
import argparse, json, os, re, time
import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
LATIN = 'abvgd|e`zyijklqmnwoprst}ufhc~x{' + 'ABVGD\\E@ZYIJKLQMNWOPRST]UFHC^X['
CYRILLIC = 'абвгдѓежзѕијклљмнњопрстќуфхцчџш' + 'АБВГДЃЕЖЗЅИЈКЛЉМНЊОПРСТЌУФХЦЧЏШ'
TABLE = str.maketrans(LATIN, CYRILLIC)
SWAPPED = {**TABLE, **str.maketrans('[{\\|]}', 'шШѓЃќЌ')}  # the font M_Swiss prints these three pairs the other way round

PROGRAMME = re.compile(r'[A-Z][A-Z0-9]{2}')

def convert(text, font, a):
    if (a.fonts and not re.search(a.fonts, font)) or (a.codes and PROGRAMME.fullmatch(text.strip())):
        return text
    return text.translate(SWAPPED if 'M_Swiss' in font else TABLE)

def by_rows(page, a):
    """The page's text as printed: pieces at the same height form one line, left to right; a wide gap stays visible as two spaces."""
    pieces = []
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines', []):
            for s in line['spans']:
                if s['text'].strip():
                    box = pymupdf.Rect(s['bbox']) * page.rotation_matrix
                    pieces.append(((box.y0 + box.y1) / 2, box.x0, box.x1, box.height, convert(s['text'], s['font'], a)))
    pieces.sort()
    rows = []
    for p in pieces:
        if rows and p[0] - rows[-1][0][0] < 0.4 * min(p[3], rows[-1][0][3]):
            rows[-1].append(p)
        else:
            rows.append([p])
    out = []
    for row in rows:
        row.sort(key=lambda p: p[1])
        text, end = '', None
        for _, x0, x1, height, t in row:
            if end is not None:
                gap = x0 - end
                text += '  ' if gap > height else ' ' if gap > 0.12 * height or PROGRAMME.fullmatch(text) else ''
            text += t
            end = x1
        text = re.sub(r'[\x00-\x1f]', '', text)  # a cell printed empty can hold signs that print nothing
        out.append(re.sub(r' {3,}', '  ', text).strip())
    return '\n'.join(out)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('pdf'); ap.add_argument('slug'); ap.add_argument('title')
    ap.add_argument('--town', required=True); ap.add_argument('--source', default='')
    ap.add_argument('--rows', action='store_true'); ap.add_argument('--fonts', default=''); ap.add_argument('--codes', action='store_true')
    a = ap.parse_args()
    if (a.fonts or a.codes) and not a.rows:
        ap.error('--fonts and --codes work together with --rows')
    pages = [{'n': n, 'text': by_rows(page, a) if a.rows else page.get_text().translate(TABLE).strip()} for n, page in enumerate(pymupdf.open(a.pdf), 1)]
    out_dir = os.path.join(HERE, '..', 'public', 'towns', a.town, 'documents', a.slug)
    os.makedirs(out_dir, exist_ok=True)
    meta = dict(slug=a.slug, title=a.title, source=a.source, pages=len(pages), engine='kit/latin-codes.py', made=time.strftime('%Y-%m-%d'), converted=True)
    json.dump(dict(meta=meta, pages=pages), open(os.path.join(out_dir, 'pages.json'), 'w', encoding='utf8'), ensure_ascii=False)
    print(f'{a.slug}: {len(pages)} pages, {sum(len(p["text"]) for p in pages)} characters')

if __name__ == '__main__':
    main()
