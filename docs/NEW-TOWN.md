# From a draft to a finished town

`node kit/create.mjs …` (see the README) or, inside this project, `npm run new-town strumica -- https://strumica.gov.mk --mk="Струмица" --en="Strumica"` leaves a draft in `src/towns/strumica/`. `npm run dev:town strumica` shows it on your computer. This page is about the rest. `src/towns/karpos/` is the worked example for every step.

## 1. Read what the tool wrote

The tool reads only public pages, one request at a time, and obeys `robots.txt`. On WordPress sites (most municipal ones) it uses the public API; elsewhere it reads the home page. It looks for images without descriptions, a wrong page language, private mailboxes, demo pages and filler text left behind, broken links on the home page, words that mix Latin and Cyrillic letters, council posts that are only a video, the newest budget and gazette, and request forms.

Its results are in `town.ts`, and the raw ones in `kit/audits/strumica.json`. Open each one on the live site before you keep it. Pages that look empty to a program can still show a map or a file, so the tool only lists them at the top of `town.ts` for you to open.

## 2. Write the findings

Rename `findings.example.ts` to `findings.ts` and add the two lines it shows to `town.ts`. The example then shows on the site; replace it with your own findings. Each needs:

- its own number, never used again, also when the finding is withdrawn;
- what you saw, in both languages, without judging anyone;
- a source with the date, and the address;
- a topic and a kind of problem (the lists are in `src/taxonomy.ts`), and a short headline.

Then answer the questions in `checklist.json`. They are the same for every town and start as "unchecked".

## 3. Publish the findings

Delete `"reviewed": false` from `card.json`. Then:

```bash
npm test
npm run build
```

`dist/` is the site. If you publish your code too, put its address in `site.json` as `area.code`; until then the pages say that it is not published. A list of several places can also have the site’s own address there, as `area.address`: then the build adds a site map and, for each place, a plain page with all its findings (`/<place>/`) that search engines can list. Until `findings.ts` exists and that line is gone, the site says "no findings published yet" for the town.

## 4. Add more, if you want to

Each of these is a field in `town.ts`. The part of the site that needs it stays hidden until it is there. Those marked with a name must also be added to `ready`.

| Field | What it adds | In `ready` |
|---|---|---|
| `reporting` | The tool for reporting a problem: map centre, boundary, who handles what | |
| `budget` | The budget by area, copied from the published file. The totals must add up | `budzet` |
| `council` | A session's decisions, one plain sentence each. Never the names of private people | `sovet` |
| `paperTrail` | One real service, step by step from its form | `hartija` |
| `notices` | Real notices from the municipality's site | `vesti` |
| `recheck` | The result of a second look at every finding | |
| `changes` | What was fixed, disputed or corrected since publication | |

The photograph on the home page is `photo.json` with its licence, and two files in `public/towns/<town>/photos/`. The picture shown when the site is shared is made with `node scripts/og-image.mjs`, after `area.share` and `area.title` are set in `site.json`.

## 5. Tools for evidence and measurements

These need `npm run setup` first: it adds a browser (about 100 MB) and a Python environment in `.venv`.

| Command | What it does |
|---|---|
| `npm run evidence strumica` | Saves a small picture, with its photographs hidden, and a text fingerprint of every page a finding cites |
| `npm run check strumica` | Measures accessibility, privacy, security and more on every site in `kit/sites/strumica.json`. It starts with the municipality's own; add its others. These are measurements, not findings |
| `npm run contracts strumica "Општина Струмица"` | Fetches the body's published contracts from the national procurement portal |
| `npm run tasks:path strumica` | Counts the steps to an answer; first read [kit/tasks/README.md](../kit/tasks/README.md) |

A town can set a reading rule aside only in its own `reading.json`, with the date and the reason, and the site then says so.
