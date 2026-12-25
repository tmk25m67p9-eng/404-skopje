#!/usr/bin/env python3
"""
Searchable, navigable transcripts of council sessions, kept up to date.
  python3 kit/transcripts.py collect            # list session videos on the municipality's site (WordPress API) -> data/<town>-sessions.json
  Add --town <town> to any command for a town other than karpos; the site's address comes from its card.json.
  python3 kit/transcripts.py fetch [--limit N]  # for each video without a transcript: fetch YouTube's automatic Macedonian captions (mk-orig),
                                                # merge into timed paragraphs, find agenda-item chapters -> public/towns/<town>/transcripts/<id>.json + index.json
  python3 kit/transcripts.py one <youtube-id>   # one video
  python3 kit/transcripts.py collect --page <slug>   # for a town that lists its recordings on one page ("title, then link")
Needs: yt-dlp and Node. No audio is downloaded by fetch and one: the captions are free, timed and already searchable.
It reads by the kit's shared rules (kit/lib/polite.mjs): where a robots.txt does not allow an address, nothing is fetched from it,
with one exception for the captions themselves (see ytdlp below).
Names of private people are removed before a transcript is shown. This tool does not remove them: a person reads one session, writes
<id>.checked.json with the names replaced, and names that id as checkedTranscript in the town's settings. Only that copy and the list
are published (scripts/prune-dist.mjs). The transcript files, the checked copy included, stay out of the repository.
The text is a machine transcript made by YouTube. It is never presented as minutes: the site says so, and links the video at the exact second.
"""
import json, os, re, subprocess, sys, tempfile, time, glob

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
TOWN = 'karpos'
if '--town' in sys.argv:
    i = sys.argv.index('--town'); TOWN = sys.argv[i + 1]; del sys.argv[i:i + 2]
OUT = os.path.join(ROOT, 'public', 'towns', TOWN, 'transcripts')
SITE = json.load(open(os.path.join(ROOT, 'src', 'towns', TOWN, 'card.json'), encoding='utf8'))['site']
SESSIONS = os.path.join(ROOT, 'data', f'{TOWN}-sessions.json')

# Every address is read by the kit's shared rules (kit/lib/polite.mjs): one request at a time, a pause between them, robots.txt obeyed,
# a plain user agent with no contact details. yt-dlp is given the same user agent and pause, and is not run where robots.txt says no.
POLITE = os.path.join(HERE, 'lib', 'polite-cli.mjs')
PAUSE = 1.1

def polite(*args):
    time.sleep(PAUSE)  # one run per address, so the pause between runs is kept here
    return subprocess.run(['node', POLITE, *args], capture_output=True, timeout=120)

def get(url):
    r = polite('get', url)
    if r.returncode: raise RuntimeError(r.stderr.decode('utf8', 'ignore').strip())
    return r.stdout.decode('utf8', 'ignore')

class Refused(Exception):
    pass

def require_allowed(*urls):
    for u in urls:
        if polite('allowed', u).returncode: raise Refused(f'robots.txt does not allow {u} (or it could not be read): nothing was fetched')

def yt_polite():
    ua = subprocess.run(['node', POLITE, 'ua'], capture_output=True, text=True, check=True).stdout
    return ['--user-agent', ua, '--sleep-requests', str(PAUSE), '--sleep-subtitles', '2']

def collect_page(slug):
    """Recordings listed on one page of the site, each title followed by its link."""
    from urllib.parse import quote
    d = json.loads(get(f'{SITE}/wp-json/wp/v2/pages?slug={quote(slug)}&_fields=link,content'))[0]
    text = re.sub(r'<[^>]+>', '\n', d['content']['rendered']).replace('&nbsp;', ' ')
    seen, title = {}, ''
    for line in (l.strip() for l in text.split('\n')):
        m = re.search(r'(?:watch\?v=|youtu\.be/|/live/)([\w-]{11})', line)
        if line.startswith('Седница'): title = re.sub(r'\s+', ' ', line)
        if m and title: seen.setdefault(m.group(1), dict(id=m.group(1), date='', title=title, post=d['link']))  # the page gives no posting date: the video's own is used
    os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
    out = list(seen.values())
    json.dump(out, open(SESSIONS, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(f'{len(out)} session videos')
    return out

def collect():
    seen = {}
    page = 1
    while True:
        try:
            posts = json.loads(get(f'{SITE}/wp-json/wp/v2/posts?search=%D1%81%D0%B5%D0%B4%D0%BD%D0%B8%D1%86%D0%B0&per_page=100&page={page}&_fields=id,date,title,link,content'))
        except Exception as e:
            if page == 1: sys.exit(f'the posts could not be read: {e}')
            break  # past the last page the API answers with an error
        if not posts: break
        for p in posts:
            html = p['content']['rendered']
            ids = list(dict.fromkeys(re.findall(r'youtube\.com/embed/([\w-]{11})', html) + re.findall(r'youtu\.be/([\w-]{11})', html)))
            for i in ids:
                seen.setdefault(i, dict(id=i, date=p['date'][:10], title=re.sub(r'<[^>]+>', '', p['title']['rendered']), post=p['link']))
        page += 1
        if len(posts) < 100: break
    os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
    out = sorted(seen.values(), key=lambda x: x['date'])
    json.dump(out, open(SESSIONS, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(f'{len(out)} session videos')
    return out

def ytdlp(vid, tmp):
    """One yt-dlp call: the video's info (title, duration, upload date) and the automatic Macedonian captions. No audio or video is downloaded."""
    # Captions are served from an address the video service's robots.txt does not allow, so a town must name the exception
    # (reading.json, see lib/polite.mjs). The page of the video is still checked, and requests stay one at a time with a pause.
    if polite('captions', TOWN).returncode: raise Refused(f'captions are not read: src/towns/{TOWN}/reading.json does not allow it ("captionsDespiteRobots": true, with the date and the reason)')
    require_allowed(f'https://www.youtube.com/watch?v={vid}')
    subprocess.run(['yt-dlp', *yt_polite(), '--skip-download', '--write-info-json', '--write-auto-subs', '--sub-langs', 'mk-orig', '--sub-format', 'json3', '-o', os.path.join(tmp, '%(id)s'), f'https://www.youtube.com/watch?v={vid}'], capture_output=True, text=True, timeout=400)
    jf = glob.glob(os.path.join(tmp, f'{vid}*.info.json'))
    info = json.load(open(jf[0], encoding='utf8')) if jf else {}
    files = glob.glob(os.path.join(tmp, f'{vid}*.json3'))
    return info, files[0] if files else None

MONTHS = {'јануари': 1, 'февруари': 2, 'март': 3, 'април': 4, 'мај': 5, 'јуни': 6, 'јули': 7, 'август': 8, 'септември': 9, 'октомври': 10, 'ноември': 11, 'декември': 12}

def held_from(title):
    """The session date, as written in the title ("... - 22 октомври 2026" or "11.06.2026"). Empty if the title has none."""
    m = re.search(r'(\d{1,2})\s+(јануари|февруари|март|април|мај|јуни|јули|август|септември|октомври|ноември|декември)\s+(20\d\d)', title, re.I)
    if m: return f'{m.group(3)}-{MONTHS[m.group(2).lower()]:02d}-{int(m.group(1)):02d}'
    m = re.search(r'(\d{1,2})\.(\d\d)[. ]\s?(20\d\d)', title)
    return f'{m.group(3)}-{m.group(2)}-{int(m.group(1)):02d}' if m else ''

WORDS = {'еден': 1, 'една': 1, 'два': 2, 'две': 2, 'три': 3, 'четири': 4, 'пет': 5, 'шест': 6, 'седум': 7, 'осум': 8, 'девет': 9, 'десет': 10, 'единаесет': 11, 'дванаесет': 12, 'тринаесет': 13, 'четиринаесет': 14, 'петнаесет': 15, 'шеснаесет': 16, 'седумнаесет': 17, 'осумнаесет': 18, 'деветнаесет': 19, 'дваесет': 20}
CHAP = re.compile(r'(?:^|\s)(?:по\s+)?точк[аи]та?\s+(?:под\s+)?(?:реден\s+)?(?:број\s+)?(\d{1,2}|' + '|'.join(WORDS) + r')\b', re.I)

def num(x):
    return int(x) if x.isdigit() else WORDS.get(x.lower(), 0)

def blocks_from(json3):
    ev = [e for e in json.load(open(json3, encoding='utf8')).get('events', []) if e.get('segs')]
    words, blocks, cur, start, last = 0, [], [], 0, 0
    for e in ev:
        t = e['tStartMs'] / 1000
        txt = ''.join(s.get('utf8', '') for s in e['segs']).replace('\n', ' ').strip()
        if not txt: continue
        if not cur: start = t
        gap = t - last
        cur.append(txt); words += len(txt.split()); last = t + e.get('dDurationMs', 0) / 1000
        if words >= 70 or (gap > 3 and words >= 25):
            blocks.append(dict(t=int(start), text=' '.join(cur))); cur, words = [], 0
    if cur: blocks.append(dict(t=int(start), text=' '.join(cur)))
    return blocks

VOTE = re.compile(r'(?:ја|го|ги)\s+ставам[е]?\s+(?:на\s+)?гласање|ставам\s+на\s+гласање|кој\s+е\s+за', re.I)

def chapters_from(blocks, duration):
    """Two robust markers instead of guessing the agenda: a chapter every 30 minutes (titled with the first words said there),
    and every place where the chair puts something to a vote ("ја ставам на гласање", "кој е за"): the moments where decisions are made."""
    step = 1800
    ch = []
    for s0 in range(0, int(duration or blocks[-1]['t']) + 1, step):
        inside = [b for b in blocks if s0 <= b['t'] < s0 + step]
        if inside: ch.append(dict(t=inside[0]['t'], n=None, title=' '.join(inside[0]['text'].split()[:12])))
    return ch

def votes_from(blocks):
    out, last = [], -999
    for b in blocks:
        m = VOTE.search(b['text'])
        if m and b['t'] - last > 45:
            before = b['text'][:m.start()].split()[-24:]
            out.append(dict(t=b['t'], text=' '.join(before + b['text'][m.start():].split()[:10])))
            last = b['t']
    return out

def one(vid, meta=None):
    with tempfile.TemporaryDirectory() as tmp:
        info, f = ytdlp(vid, tmp)
        if not f:
            print(f'{vid}: no automatic Macedonian captions'); return None
        blocks = blocks_from(f)
    dur = info.get('duration') or (blocks[-1]['t'] if blocks else 0)
    rec = dict(id=vid, title=(meta or {}).get('title') or info.get('title', ''), published=(meta or {}).get('date') or (info.get('upload_date') or '')[:4] + '-' + (info.get('upload_date') or '')[4:6] + '-' + (info.get('upload_date') or '')[6:8], held=held_from((meta or {}).get('title') or info.get('title', '')),
               post=(meta or {}).get('post', ''), url=f'https://www.youtube.com/watch?v={vid}', duration=dur, words=sum(len(b['text'].split()) for b in blocks),
               source='YouTube automatic captions (Macedonian), machine-made', made=time.strftime('%Y-%m-%d'), chapters=chapters_from(blocks, dur), votes=votes_from(blocks), blocks=blocks)
    os.makedirs(OUT, exist_ok=True)
    json.dump(rec, open(os.path.join(OUT, f'{vid}.json'), 'w', encoding='utf8'), ensure_ascii=False)
    print(f'{vid}: {rec["held"] or rec["published"]} {dur // 3600}h{dur % 3600 // 60:02d} {rec["words"]} words, {len(rec["chapters"])} chapters')
    return rec


MODEL = os.path.join(HERE, 'models', 'ggml-large-v3-turbo-q5_0.bin')

def whisper_one(vid, meta=None):
    """For videos YouTube has no usable Macedonian captions for: download the audio, transcribe it locally with whisper.cpp (about 6x real time on an M-series Mac),
    then delete the audio. Whisper's Macedonian drifts towards Bulgarian spelling, so the transcript says so."""
    with tempfile.TemporaryDirectory() as tmp:
        webm = os.path.join(tmp, 'a.webm'); wav = os.path.join(tmp, 'a.wav')
        require_allowed(f'https://www.youtube.com/watch?v={vid}')
        subprocess.run(['yt-dlp', *yt_polite(), '-q', '--no-progress', '-f', 'bestaudio', '--js-runtimes', 'node', '--remote-components', 'ejs:github', '-o', webm, f'https://www.youtube.com/watch?v={vid}'], timeout=3600)
        if not os.path.exists(webm):
            print(f'{vid}: audio not available'); return None
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', webm, '-ar', '16000', '-ac', '1', wav], timeout=3600)
        os.remove(webm)
        subprocess.run(['whisper-cli', '-m', MODEL, '-l', 'mk', '-t', '6', '-f', wav, '-oj', '-of', os.path.join(tmp, 'w')], capture_output=True, timeout=36000)
        data = json.load(open(os.path.join(tmp, 'w.json'), encoding='utf8'))['transcription']
    words, blocks, cur, start = 0, [], [], 0
    for seg in data:
        txt = seg['text'].strip()
        if not txt: continue
        if not cur: start = seg['offsets']['from'] // 1000
        cur.append(txt); words += len(txt.split())
        if words >= 70:
            blocks.append(dict(t=int(start), text=' '.join(cur))); cur, words = [], 0
    if cur: blocks.append(dict(t=int(start), text=' '.join(cur)))
    info = {}
    r = subprocess.run(['yt-dlp', *yt_polite(), '--skip-download', '--dump-single-json', f'https://www.youtube.com/watch?v={vid}'], capture_output=True, text=True, timeout=180)
    try: info = json.loads(r.stdout)
    except Exception: pass
    dur = info.get('duration') or (blocks[-1]['t'] if blocks else 0)
    title = (meta or {}).get('title') or info.get('title', '')
    up = info.get('upload_date') or ''
    rec = dict(id=vid, title=title, published=(meta or {}).get('date') or f'{up[:4]}-{up[4:6]}-{up[6:8]}', held=held_from(title), post=(meta or {}).get('post', ''), url=f'https://www.youtube.com/watch?v={vid}', duration=dur,
               words=sum(len(b['text'].split()) for b in blocks), source='Whisper large-v3-turbo (Macedonian), run locally: machine-made, spelling may drift towards Bulgarian', made=time.strftime('%Y-%m-%d'),
               chapters=chapters_from(blocks, dur), votes=votes_from(blocks), blocks=blocks)
    os.makedirs(OUT, exist_ok=True)
    json.dump(rec, open(os.path.join(OUT, f'{vid}.json'), 'w', encoding='utf8'), ensure_ascii=False)
    print(f'{vid}: whisper {dur // 3600}h{dur % 3600 // 60:02d}, {rec["words"]} words')
    return rec

def index():
    items = []
    for f in sorted(glob.glob(os.path.join(OUT, '*.json'))):
        if f.endswith('index.json'): continue
        r = json.load(open(f, encoding='utf8'))
        items.append({k: r.get(k, '') for k in ('id', 'title', 'published', 'held', 'post', 'url', 'duration', 'words', 'made')} | dict(chapters=len(r['chapters']), votes=len(r.get('votes', []))))
    items.sort(key=lambda x: x['held'] or x['published'], reverse=True)
    json.dump(items, open(os.path.join(OUT, 'index.json'), 'w', encoding='utf8'), ensure_ascii=False)
    print(f'index: {len(items)} transcripts')

if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'collect' and '--page' in sys.argv: collect_page(sys.argv[sys.argv.index('--page') + 1])
    elif cmd == 'collect': collect()
    elif cmd == 'one':
        try: one(sys.argv[2]); index()
        except Refused as e: sys.exit(str(e))
    elif cmd == 'whisper':
        # newest first, one at a time; resumable: finished ones are skipped. Usage: whisper [--limit N]
        limit = int(sys.argv[sys.argv.index('--limit') + 1]) if '--limit' in sys.argv else 10**9
        sessions = json.load(open(SESSIONS, encoding='utf8'))
        done = {os.path.basename(f)[:-5] for f in glob.glob(os.path.join(OUT, '*.json'))}
        todo = sorted([x for x in sessions if x['id'] not in done], key=lambda x: x['date'], reverse=True)[:limit]
        for x in todo:
            try: whisper_one(x['id'], x); index()
            except Refused as e: print(e); break
    elif cmd == 'rechapter':
        for f in glob.glob(os.path.join(OUT, '*.json')):
            if f.endswith('index.json'): continue
            r = json.load(open(f, encoding='utf8')); r['chapters'] = chapters_from(r['blocks'], r['duration']); r['votes'] = votes_from(r['blocks'])
            json.dump(r, open(f, 'w', encoding='utf8'), ensure_ascii=False)
        index()
    elif cmd == 'fetch':
        limit = int(sys.argv[sys.argv.index('--limit') + 1]) if '--limit' in sys.argv else 10**9
        sessions = json.load(open(SESSIONS, encoding='utf8')) if os.path.exists(SESSIONS) else collect()
        done = {os.path.basename(f)[:-5] for f in glob.glob(os.path.join(OUT, '*.json'))}
        todo = [s for s in sessions if s['id'] not in done][:limit]
        for x in todo:  # one at a time
            try: one(x['id'], x)
            except Refused as e: print(e); break
        index()
    else: print(__doc__)
