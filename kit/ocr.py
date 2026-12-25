#!/usr/bin/env python3
"""
Make a scanned PDF readable: render each page, OCR it with Tesseract (Macedonian), and write searchable text per page.
  python3 kit/ocr.py <pdf> <slug> "<title>" --town <town> [--psm 6] [--dpi 200] [--workers 3] [--source URL] [--turn] [--lang mkd] [--tables | --lines]
--turn is for documents with sideways tables: a page that reads badly is tried in the other three directions and the best is kept.
--lang is the model for the words (mkd; eng for Albanian, which it reads without ë and ç). --tables is for budget tables: see kit/tables.py.
--lines is for a table with ruled lines and several lines of text in a cell: every cell is read by itself, one line of text per row.
Output: public/towns/<town>/documents/<slug>/pages.json  { meta, pages: [{n, text}] }
Needs: PyMuPDF (`npm run setup` installs it), tesseract, kit/models/mkd.traineddata (tessdata_best, downloaded once; see docs/ACCOUNTABILITY.md).
The OCR is a machine reading. It is never presented as the document itself: the site always links the original page beside it.
"""
import argparse, json, os, subprocess, tempfile, time
from concurrent.futures import ProcessPoolExecutor
import pymupdf as fitz  # PyMuPDF

HERE = os.path.dirname(os.path.abspath(__file__))
ENV = dict(os.environ, TESSDATA_PREFIX=os.path.join(HERE, 'models'))

def draw(pdf, n, dpi, img, angle=0):
    """One page as a grey picture, turned clockwise by `angle` degrees."""
    matrix = fitz.Matrix(dpi / 72, dpi / 72).prerotate(angle)
    fitz.open(pdf)[n - 1].get_pixmap(matrix=matrix, colorspace=fitz.csGRAY).save(img)

def read(img, psm):
    """The text of one picture, and a score: letters in words the engine is fairly sure of."""
    with tempfile.TemporaryDirectory() as d:
        base = os.path.join(d, 'out')
        subprocess.run(['tesseract', img, base, '-l', 'mkd', '--psm', str(psm), '-c', 'tessedit_create_tsv=1', '-c', 'tessedit_create_txt=1'], env=ENV, capture_output=True, timeout=300)
        text = open(base + '.txt', encoding='utf8').read() if os.path.exists(base + '.txt') else ''
        score = 0
        if os.path.exists(base + '.tsv'):
            for line in open(base + '.tsv', encoding='utf8').read().split('\n')[1:]:
                c = line.split('\t')
                if len(c) == 12 and float(c[10]) >= 70 and len(c[11]) >= 3:
                    score += len(c[11])
    return text, score

def ocr_page(args):
    pdf, n, dpi, psm, cache, turn = args
    out = os.path.join(cache, f'{n:04d}.txt')
    if os.path.exists(out):
        return n, open(out, encoding='utf8').read()
    img = os.path.join(cache, f'{n:04d}.png')
    if not os.path.exists(img):
        draw(pdf, n, dpi, img)
    text, score = read(img, psm)
    if turn:
        for angle in (90, 270, 180):
            if score >= 600:
                break
            turned = os.path.join(cache, f'{n:04d}-{angle}.png')
            draw(pdf, n, dpi, turned, angle)
            t2, s2 = read(turned, psm)
            os.remove(turned)
            if s2 > score * 1.2:
                text, score = t2, s2
    os.remove(img)
    open(out, 'w', encoding='utf8').write(text)
    return n, text

def mend(pages, fixes):
    """Puts in what the page picture shows where the engine misread it: kit/fixes/<town>-<slug>.json,
    a list of {page, read, picture}. `read` must stand exactly once on that page, so that a new
    reading cannot be changed by an old correction. Only what is printed on the page may be put in."""
    by_n = {p['n']: p for p in pages}
    for f in fixes:
        p = by_n[f['page']]
        if p['text'].count(f['read']) != 1:
            raise SystemExit(f"page {f['page']}: {p['text'].count(f['read'])} times: {f['read']!r}")
        p['text'] = p['text'].replace(f['read'], f['picture'])
    return len(fixes)

def table_page(args):
    import tables
    pdf, n, dpi, psm, cache, turn, lang, ruled = args
    out = os.path.join(cache, f'{n:04d}.json')
    if not os.path.exists(out):
        r = (tables.ruled_page if ruled else tables.sum_page)(pdf, n, dpi, psm, lang, turn)
        json.dump(r, open(out, 'w', encoding='utf8'), ensure_ascii=False)
    return n, json.load(open(out, encoding='utf8'))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('pdf'); ap.add_argument('slug'); ap.add_argument('title')
    ap.add_argument('--town', required=True)
    ap.add_argument('--psm', type=int, default=6); ap.add_argument('--dpi', type=int, default=200)
    ap.add_argument('--workers', type=int, default=3); ap.add_argument('--source', default=''); ap.add_argument('--turn', action='store_true')
    ap.add_argument('--lang', default='mkd'); ap.add_argument('--tables', action='store_true'); ap.add_argument('--lines', action='store_true')
    a = ap.parse_args()
    kind = 'tables' if a.tables else 'lines' if a.lines else ''
    if a.lang != 'mkd' and not kind:
        ap.error('--lang works together with --tables or --lines')
    cache = os.path.join(tempfile.gettempdir(), 'ocr-cache', a.town, a.slug, *([f'{kind}-{a.lang}-{a.dpi}'] if kind else []))
    os.makedirs(cache, exist_ok=True)
    t0 = time.time()
    n_pages = len(fitz.open(a.pdf))
    with ProcessPoolExecutor(a.workers) as ex:
        if kind:
            found = list(ex.map(table_page, [(a.pdf, n, a.dpi, a.psm, cache, a.turn, a.lang, a.lines) for n in range(1, n_pages + 1)]))
            res = [(n, r['text']) for n, r in found]
        else:
            res = list(ex.map(ocr_page, [(a.pdf, n, a.dpi, a.psm, cache, a.turn) for n in range(1, n_pages + 1)]))
    pages = [{'n': n, 'text': t.strip()} for n, t in sorted(res)]
    fixes = os.path.join(HERE, 'fixes', f'{a.town}-{a.slug}.json')
    fixed = mend(pages, json.load(open(fixes, encoding='utf8'))) if os.path.exists(fixes) else 0
    out_dir = os.path.join(HERE, '..', 'public', 'towns', a.town, 'documents', a.slug)
    os.makedirs(out_dir, exist_ok=True)
    meta = dict(slug=a.slug, title=a.title, source=a.source, pages=n_pages, engine='Tesseract 5 (mkd, tessdata_best)' if a.lang == 'mkd' else f'Tesseract 5 ({a.lang})', dpi=a.dpi, psm=a.psm, made=time.strftime('%Y-%m-%d'), seconds=round(time.time() - t0))
    if fixed:
        meta['fixed'] = fixed  # places corrected by comparing with the page picture
    if a.tables:
        for n, r in found:  # to be looked at: what was left out as a drawn line
            if r.get('dropped'):
                print(f'page {n}, left out:', ' / '.join(t[:60] for t in r['dropped']))
        rows = [row for _, r in found for row in r['rows']]
        good = sum(1 for row in rows if row['adds'])
        meta['rows'], meta['rowsAdd'] = len(rows), good  # rows of amounts, and those whose columns add up to the row's own total, as read, before kit/fixes
        print(f'{good} of {len(rows)} rows add up; the others are on pages', sorted({n for n, r in found for row in r['rows'] if not row['adds']}))
    json.dump(dict(meta=meta, pages=pages), open(os.path.join(out_dir, 'pages.json'), 'w', encoding='utf8'), ensure_ascii=False)
    print(f'{a.slug}: {n_pages} pages in {meta["seconds"]}s, {sum(len(p["text"]) for p in pages)} characters')

if __name__ == '__main__':
    main()
