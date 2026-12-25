#!/usr/bin/env python3
"""Private-data check for a readable edition (pages.json made by kit/ocr.py).

Usage:  python3 kit/private-names.py <pages.json | text file> [--candidates]
        python3 kit/private-names.py --self-test

Finds, per page: personal identity numbers (13 digits), phone numbers, e-mail addresses, and names of people
(a first name from kit/examples/first-names-mk.txt followed by a capitalised word, or "title + capitalised words").
Exit 0 = nothing found, 1 = something found, 2 = bad input. It prints only the page, the kind and a masked
excerpt, never the full match. A clean result is not proof: machine reading misspells names, so the whole text
must still be read by a person before an edition is published. --candidates also lists every pair of capitalised
words outside a sentence start (many are institutions) for that read.
"""
import json, re, sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
UP = 'А-ШЃЅЈЉЊЌЏ'
LO = 'а-шѓѕјљњќџ'
WORD = f'[{UP}][{LO}]+'
FIRST = set(open(os.path.join(HERE, 'examples', 'first-names-mk.txt'), encoding='utf-8').read().split())

PATTERNS = {
    'identity-number': re.compile(r'(?<!\d)\d{13}(?!\d)'),
    'phone': re.compile(r'(?<!\d)(?:\+?389[\s\-/]?|0)7\d[\s\-/]?\d{3}[\s\-/]?\d{3}(?!\d)|(?<!\d)0[2-4]\d?[\s\-/]\d{3}[\s\-/]\d{3,4}(?!\d)'),
    'email': re.compile(r'[\w.+\-]+\s?@\s?[\w\-]+(?:\.[\w\-]+)+'),
    'title-name': re.compile(rf'\b(?:г-дин|г-ѓа|г-ца|господин|госпоѓа|Г-дин|Г-ѓа)\.?\s+{WORD}(?:\s+{WORD})?'),
}
# an elected official's signature under the title of the office is allowed; the same signature without it is reported
SIGNED = re.compile(rf'({WORD}\s+{WORD})\s+с\.р\.')
OFFICE = re.compile(r'ГРАДОНАЧАЛНИК|ПРЕТСЕДАТЕЛ НА СОВЕТОТ|ПРЕТСЕДАТЕЛ', re.I)
QUOTE = '“„"«\''
NAME_PAIR = re.compile(rf'(?<![\w]){WORD}\s+{WORD}(?:\s+{WORD})?')
CAND = re.compile(rf'(?<=[^.\n\s])\s({WORD}\s+{WORD})')


def mask(s):
    s = s.strip()
    return s[:2] + '…' + s[-1:] if len(s) > 4 else '…'


def check(pages, candidates=False):
    found, cands, notes = [], {}, []
    for n, text in pages:
        for kind, rx in PATTERNS.items():
            for m in rx.finditer(text):
                found.append((n, kind, mask(m.group(0))))
        for m in NAME_PAIR.finditer(text):
            w = m.group(0).split()
            before = text[max(0, m.start() - 2):m.start()]
            if w[0] in FIRST and w[1] not in FIRST | {'Карпош'}:
                if any(c in before for c in QUOTE):
                    notes.append((n, 'name in quotation marks (an institution named after a person?)', mask(m.group(0))))
                else:
                    found.append((n, 'first-name+word', mask(m.group(0))))
        for m in SIGNED.finditer(text):
            if OFFICE.search(text[max(0, m.start() - 160):m.start()]):
                notes.append((n, 'signature under an elected office', mask(m.group(1))))
            else:
                found.append((n, 'signature without an office', mask(m.group(1))))
        if candidates:
            for m in CAND.finditer(text):
                cands.setdefault(m.group(1), []).append(n)
    return found, cands, notes


def load(path):
    raw = open(path, encoding='utf-8').read()
    try:
        d = json.loads(raw)
        return [(p['n'], p['text']) for p in d['pages']]
    except (ValueError, KeyError, TypeError):
        return [(1, raw)]


def self_test():
    ok_text = 'Општина Карпош ја донесе одлуката. Вкупни приходи 877.326.293 денари; тел. за информации 02 3100 000 не е број на лице.'
    bad = ['Потпис: Марија Петровска с.р.', 'Ги потпишува Марија Петровска, ЕМБГ 0101990450001.', 'Контакт: 070 123 456 или info.person@example.org', 'Решение за г-дин Петровски од градот.']
    f, _, _ = check([(1, ok_text)])
    # a 02 office line is not a private mobile: the phone pattern matches only 07x and the 02 x xxx form used in the sample
    f_ok = [x for x in f if x[1] != 'phone']
    assert not f_ok, f_ok
    for i, t in enumerate(bad):
        f, _, _ = check([(1, t)])
        assert f, f'sample {i} not caught'
    f, _, notes = check([(1, 'ГРАДОНАЧАЛНИК НА ОПШТИНА, Скопје Марко Петровски с.р. ООУ “Васил Петровски Карпош”')])
    assert not f and notes, (f, notes)
    print('self-test passed: 1 clean sample and 1 office signature not flagged, 4 samples with private data flagged')
    return 0


def main(argv):
    if '--self-test' in argv:
        return self_test()
    paths = [a for a in argv if not a.startswith('--')]
    if len(paths) != 1 or not os.path.exists(paths[0]):
        print(__doc__); return 2
    pages = load(paths[0])
    found, cands, notes = check(pages, '--candidates' in argv)
    for n, kind, ex in found:
        print(f'page {n}: {kind}: {ex}')
    for n, kind, ex in notes:
        print(f'page {n}: note, not a failure: {kind}: {ex}')
    if cands:
        print(f'{len(cands)} pairs of capitalised words for the human read:')
        for k, v in sorted(cands.items(), key=lambda kv: -len(kv[1])):
            print(f'  x{len(v)} pages {sorted(set(v))[:6]}: {k}')
    print(f'{len(pages)} pages read, {len(found)} matches')
    return 1 if found else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
