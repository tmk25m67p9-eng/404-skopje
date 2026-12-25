"""
Reading scanned tables, for kit/ocr.py (--tables and --lines). Two ways:

sum_page (--tables): a budget page, where every row ends in amounts and the last amount is the sum of the columns before it. The words are read once.
The amounts are read several times: with the words, with a second model, and column by column with a reader that knows only digits, at five sizes.
For each row the readings that add up to the row's own total are kept; if none do, the most frequent reading, and the row ends in “(?)”. An amount that no reading gave is
never written, and nothing is worked out from the sum. A reading of 1 to 99 is taken for a smudged zero and not used; a cell with no reading is “…”.
The columns before the last six (last year’s budget) are outside the sum: there only the most frequent reading counts. `rows` says for each row whether it adds up.

ruled_page (--lines): a table with ruled lines. The lines are found on the picture and every cell is read by itself; a row becomes one line of text.
"""
import itertools, os, re, subprocess, tempfile
from collections import Counter
import pymupdf

HERE = os.path.dirname(os.path.abspath(__file__))
AMOUNT = re.compile(r'\d{1,3}(?:[.,]\d{3})+|\d{1,3}')

def tesseract(img, lang, psm, digits=False):
    env = dict(os.environ, OMP_THREAD_LIMIT='1')
    if lang == 'mkd':
        env['TESSDATA_PREFIX'] = os.path.join(HERE, 'models')
    more = ['-c', 'tessedit_char_whitelist=0123456789.,'] if digits else []
    r = subprocess.run(['tesseract', img, '-', '-l', lang, '--psm', str(psm), *more, '-c', 'tessedit_create_tsv=1'], env=env, capture_output=True, text=True, timeout=300)
    words = []
    for row in r.stdout.split('\n')[1:]:
        c = row.split('\t')
        if len(c) == 12 and c[11].strip():
            x, y, w, h = map(int, c[6:10])
            words.append(dict(line=tuple(c[2:5]), x0=x, x1=x + w, y=y + h / 2, h=h, sure=float(c[10]), t=c[11].strip()))
    return words

def score(words):
    return sum(len(w['t']) for w in words if w['sure'] >= 70 and len(w['t']) >= 3)

def picture(page, dpi, angle):
    return page.get_pixmap(matrix=pymupdf.Matrix(dpi / 72, dpi / 72).prerotate(angle), colorspace=pymupdf.csGRAY)

def part(pix, x0, y0, x1, y1, margin=0):
    """A piece of a picture, on a white ground with a margin."""
    box = pymupdf.IRect(max(0, int(x0)), max(0, int(y0)), min(pix.width, int(x1)), min(pix.height, int(y1)))
    pix.set_origin(0, 0)
    out = pymupdf.Pixmap(pymupdf.csGRAY, pymupdf.IRect(box.x0 - margin, box.y0 - margin, box.x1 + margin, box.y1 + margin))
    out.clear_with(255)
    out.copy(pix, box)
    out.set_origin(0, 0)
    return out

def upright(page, dpi, psm, lang, turn, d):
    """The picture of the page the right way up, and its words."""
    best = None
    for angle in (0, 90, 270, 180) if turn else (0,):
        pix, img = picture(page, dpi, angle), os.path.join(d, f'{angle}.png')
        pix.save(img)
        words = tesseract(img, lang, psm)
        if best is None or score(words) > best[0] * 1.2:
            best = (score(words), angle, img, pix, words)
        if best[0] >= 600:
            break
    return best[1:]

def tilt(words):
    """How much the lines climb per point across the page, from the words of every long line: a sheet is rarely laid quite straight."""
    slopes = []
    for k in {w['line'] for w in words}:
        l = sorted((w for w in words if w['line'] == k and len(w['t']) > 2), key=lambda w: w['x0'])
        if len(l) >= 4 and l[-1]['x0'] - l[0]['x0'] > 400:
            slopes.append((l[-1]['y'] - l[0]['y']) / (l[-1]['x0'] - l[0]['x0']))
    return sorted(slopes)[len(slopes) // 2] if slopes else 0

def value(t):
    return int(re.sub(r'[.,]', '', t))

def amount(t):
    a = clean(t)
    return a if a and not 0 < value(a) < 100 else None

def clean(t):
    t = t.strip('|!:;_-—=\'"‘’“”`~°*. ,(){}[]\\/')
    return t if AMOUNT.fullmatch(t) else None

def columns(words, width):
    """Where the columns of amounts end: right edges that many amounts share. Amounts are printed flush right."""
    edges = sorted((w['x1'], w['x1'] - w['x0']) for w in words if (a := clean(w['t'])) and ('.' in a or ',' in a or a == '0'))
    groups = []
    for x, w in edges:
        if groups and x - groups[-1][-1][0] < width * 0.008:
            groups[-1].append((x, w))
        else:
            groups.append([(x, w)])
    kept = []
    for g in sorted((g for g in groups if len(g) >= 3), key=len, reverse=True):  # two edges closer than a column is wide are one column, smudged
        if all(abs(g[0][0] - k[0][0]) > width * 0.035 for k in kept):
            kept.append(g)
    groups = sorted(kept)
    return [(sorted(x for x, _ in g)[len(g) // 2], max(w for _, w in g)) for g in groups]

def choose(cells):
    """cells: for each column a Counter of readings. Returns the row and whether it adds up."""
    best = [c.most_common(1)[0][0] if c else None for c in cells]
    if len(cells) < 6 or not all(cells[-6:]):
        return best, False
    top = [c.most_common(4) for c in cells[-6:]]
    fits = [(sum(n for _, n in combo), [v for v, _ in combo]) for combo in itertools.product(*top) if sum(v for v, _ in combo[:-1]) == combo[-1][0]]
    if not fits:
        return best, False
    return best[:-6] + max(fits, key=lambda f: f[0])[1], True

def sum_page(pdf, n, dpi, psm, lang, turn):
    page = pymupdf.open(pdf)[n - 1]
    with tempfile.TemporaryDirectory() as d:
        angle, img, pix, words = upright(page, dpi, psm, lang, turn, d)
        words = [w for w in words if w['x1'] > pix.width * 0.015 and w['x0'] < pix.width * 0.99]  # the edge of the sheet, not print
        readings = [words, tesseract(img, 'eng', psm) if lang != 'eng' else []]
        cols = columns(words + readings[1], pix.width)
        lines = {}
        for w in words:
            lines.setdefault(w['line'], []).append(w)
        plain = '\n'.join(' '.join(w['t'] for w in l) for l in lines.values())
        if len(cols) < 5:
            return dict(text=plain, rows=[])
        mark = Counter(ch for w in words if clean(w['t']) for ch in w['t'].strip('.,') if ch in '.,').most_common(1)[0][0]
        lefts = [cols[0][0] - cols[0][1] * 1.1] + [x + pix.width * 0.006 for x, _ in cols[:-1]]
        strips, big = [], {}
        for size in (0.67, 0.8, 1, 1.2, 1.5):
            big[size] = picture(page, dpi * size, angle)
            for i, (x, _) in enumerate(cols):
                f = os.path.join(d, 'strip.png')
                part(big[size], lefts[i] * size, 0, (x + pix.width * 0.006) * size, big[size].height, 20).save(f)
                strips += [dict(w, col=i, y=(w['y'] - 20) / size, h=w['h'] / size) for w in tesseract(f, 'eng', 6, digits=True)]
        for r in readings:
            for w in r:
                w['col'] = next((i for i, (x, _) in enumerate(cols) if lefts[i] - 4 <= w['x0'] and w['x1'] <= x + pix.width * 0.02), None)
        climb = tilt(words)
        level = lambda w: w['y'] - climb * ((cols[w['col']][0] if 'col' in w and w['col'] is not None else w['x0']))
        out, rows, dropped = [], [], []
        for line in lines.values():
            ys = sorted(level(w) for w in line if len(w['t']) > 1) or [level(line[0])]
            y, tall = ys[len(ys) // 2], sorted(w['h'] for w in line)[len(line) // 2]
            near = lambda w: abs(level(w) - y) < max(tall, 8) * 0.6
            cells, seen = [Counter() for _ in cols], 0
            for i in range(len(cols)):
                for r in readings:
                    got = sorted((w for w in r if w['col'] == i and near(w)), key=lambda w: w['x0'])
                    if a := amount(''.join(w['t'] for w in got)):
                        cells[i][value(a)] += 1
                        seen += 1
                for w in strips:
                    if w['col'] == i and near(w) and (a := amount(w['t'])):
                        cells[i][value(a)] += 1
            amounts = sum(1 for c in cells if c)
            own = sum(1 for w in line if w['col'] is not None and amount(w['t']))
            word = any(w['sure'] >= 50 and len(w['t']) >= 4 and w['t'].strip(':').isalpha() for w in line)
            if own < 2 and not word and sum(w['sure'] for w in line) < 35 * len(line):  # a drawn line taken for letters
                dropped.append(' '.join(w['t'] for w in line))
                continue
            if amounts < 5 or seen < 5 or own < 2:
                out.append(' '.join(w['t'] for w in line))
                continue
            row, adds = choose(cells)
            again = range(len(cols)) if not adds else range(len(cols) - 6)
            if again:  # read these cells again, each by itself
                for i in again:
                    x = cols[i][0]
                    for size, way in [(0.8, 7), (1, 7), (1.5, 7)] + [(0.67, 7), (1.2, 7), (1, 13), (1.5, 13), (0.8, 13)] * (not adds):
                        middle = (y + climb * x) * size
                        f = os.path.join(d, 'cell.png')
                        part(big[size], lefts[i] * size, middle - tall * 0.8 * size, (x + pix.width * 0.006) * size, middle + tall * 0.8 * size, 20).save(f)
                        if a := amount(''.join(w['t'] for w in tesseract(f, 'eng', way, digits=True))):
                            cells[i][value(a)] += 1
                row, adds = choose(cells)
            rows.append(dict(adds=adds, y=round(y), row=row))
            label = [w for w in line if w['col'] is None and w['x0'] < cols[0][0]]
            code = [w for w in readings[1] if near(w) and re.fullmatch(r'[A-Z][A-Z0-9][A-Z0-9]', w['t'])]
            if label and len(label[0]['t']) <= 4 and not label[0]['t'].isdigit():  # the code of a programme is printed in Latin
                label[0]['t'] = next((w['t'] for w in code if abs(w['x0'] - label[0]['x0']) < 15), label[0]['t'])
            text = ' '.join(w['t'] for w in label)
            out.append('  '.join([text.strip(' |')] * bool(text.strip(' |')) + [f'{v:,}'.replace(',', mark) if v is not None else '…' for v in row] + ['(?)'] * (not adds)))
    return dict(text='\n'.join(out), rows=rows, dropped=dropped)

DARK = bytes(1 if v < 150 else 0 for v in range(256))

def ruled(pix, share, x0=0, x1=None, y0=0, y1=None, across=True):
    """Where dark lines run across (or down) at least `share` of the box; a line a few points thick is one line."""
    x1, y1 = x1 or pix.width, y1 or pix.height
    data, step = pix.samples, pix.stride
    found = []
    for k in range(y0, y1) if across else range(x0, x1):
        strip = data[k * step + x0:k * step + x1] if across else data[y0 * step + k:y1 * step + k:step]
        if strip.translate(DARK).count(1) >= share * len(strip):
            if found and k - found[-1][-1] <= 6:
                found[-1].append(k)
            else:
                found.append([k])
    return [(f[0], f[-1]) for f in found]

def ruled_page(pdf, n, dpi, psm, lang, turn):
    page = pymupdf.open(pdf)[n - 1]
    with tempfile.TemporaryDirectory() as d:
        _, img, pix, words = upright(page, dpi, psm, lang, turn, d)
        text = lambda ws: '\n'.join(' '.join(w['t'] for w in g) for g in [[w for w in ws if w['line'] == k] for k in dict.fromkeys(w['line'] for w in ws)])
        level = ruled(pix, 0.45)
        if len(level) < 3:
            return dict(text=text(words), rows=[])
        top, bottom = level[0][0], level[-1][1]
        upright_lines = ruled(pix, 0.6, y0=top, y1=bottom, across=False)
        out = [text([w for w in words if w['y'] < top])]
        f = os.path.join(d, 'cell.png')
        for (_, a), (b, _) in zip(level, level[1:]):
            if b - a < dpi / 12:
                continue
            row = []
            for (_, x0), (x1, _) in zip(upright_lines, upright_lines[1:]):
                if x1 - x0 < dpi / 12:
                    continue
                inside = part(pix, x0 + 9, a + 9, x1 - 8, b - 8)
                if inside.samples.translate(DARK).count(1) < dpi / 6:  # an empty cell
                    row.append('')
                    continue
                part(pix, x0 + 3, a + 3, x1 - 2, b - 2, 25).save(f)
                row.append(' '.join(w['t'] for w in tesseract(f, lang, psm)).strip(' |'))
            out.append(' | '.join(row).rstrip(' |'))
        out.append(text([w for w in words if w['y'] > bottom]))
    return dict(text='\n'.join(t for t in out if t), rows=[])
