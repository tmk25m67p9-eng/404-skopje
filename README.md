# 404

An independent, unofficial, anonymous check of how municipal websites treat an ordinary citizen, with prototype tools that show how some of it could work. Everything is made from public pages and documents.

<!-- this site only -->
This copy covers the City of Skopje and its ten municipalities.

## What has and has not been checked

The findings were made with the help of an AI assistant. **Most have not been read by a person.** Each has a source and a date, so that anyone can check it. "Findings published" beside a municipality means only that its findings are on the site, not that a person has reviewed them.

Not every finding has saved evidence. Of the 529 findings that stand (28 December 2026), 367 have a saved picture of the cited page, 151 have only a technical record (address, date and the server’s answer) and 11 have nothing saved.
<!-- end -->

## Run it

You need [Node](https://nodejs.org) 22.12 or newer. In the project's folder:

```bash
npm install
npm run dev
```

Then open http://localhost:4470. `npm run build` puts the finished site in `dist/`: plain files for any web host, with no server or database behind them. Nothing in it follows visitors, and nothing they type is sent anywhere. The map in "Report a problem" loads its pictures from OpenStreetMap.

## Make one for your town

Any municipality in North Macedonia can be started from here. Elsewhere the laws, the procurement portal, the addresses and the language would need rewriting.

1. **Download the project as a ZIP** and unpack it. A code site's Fork button ties your copy to your account in public.
2. In its folder, make a separate copy for your town. Give its short name, its website and how it is written:

   ```bash
   node kit/create.mjs strumica https://strumica.gov.mk --mk="Струмица" --en="Strumica" --to ../404-strumica
   ```

   This reads the public website, writes a draft, and gives the copy a git history that does not carry your name.
3. See the draft:

   ```bash
   cd ../404-strumica
   npm run dev:town strumica
   ```

4. **Write the findings.** This is the real work: days, not minutes. [docs/NEW-TOWN.md](docs/NEW-TOWN.md) goes through it step by step. Until a person has done it, the built site says "no findings published yet".
5. **Before you publish,** follow [docs/ANONYMITY.md](docs/ANONYMITY.md) if you do not want to be named. Every git commit records a name, an e-mail address and a time zone, and a published one cannot be reliably taken back.

`npm test` goes through these steps for a town that does not exist. They were not tried on every operating system.

## The rules

Every finding has a public source, a date and one of three labels: **Mistake** (anyone can verify it), **Gap** (it should exist and does not) or **For information** (the municipality's own fact). No accusations of named people, no names of private people, no crests or logos. A wrong finding is corrected or withdrawn, and the change stays visible. The rest is in [docs/CHARTER.md](docs/CHARTER.md).

## What is where

| Folder | What it is |
|---|---|
| `site.json` | The list of places this site holds |
| `src/towns/<place>/` | Everything found about one place. Its evidence, photograph and data downloads are in `public/towns/<place>/` |
| `src/` | The site: React and TypeScript, built with Vite, on the NL Design System |
| `src/apps/`, `apps/` | The prototype tools, shown by `src/pages/ToolPage.tsx`, and the pages that lead their old addresses there |
| `kit/` | Tools that read a municipality's website: the draft, saved evidence, measurements, contracts |
| `scripts/` | Checks that run before a build, and the anonymity tools |
| `tests/` | `npm test` checks the data and the tools; `npm run test:pages` and `npm run test:style` open the built site |

Other documents: [the yardstick](docs/BENCHMARK.md) the websites are held to, [how pages look](docs/STYLE-GUIDE.md), [how the Macedonian is written](docs/WRITING-GUIDE.mk.md), and [the open source in use](docs/OPEN-SOURCE.md).

## Licences

The code is MIT ([LICENSE](LICENSE)). Our texts and data are CC0; what was captured from public websites stays its owners' ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
