# Tasks: the method, fixed before the results

`kit/tasks/<town>.json` lists what a visitor tries to do (for example: pay the property tax, report a street light, find out if the tap water is safe, and so on).
For every task it says, for the real site (`today`): where the visitor starts, which page or PDF holds the answer (`targets`), what text must
appear there (`answerText`), and what to type in the site's search box (`searchTerms`). The wording of the questions is the same as in the paper test kit.

## Why it is registered

Anyone can pick tasks that make their own version look good. To rule that out, the tasks are fixed first. `npm run tasks:register <town>` writes
`kit/tasks/<town>.registered.json`: the task file's SHA-256 hash (a fingerprint of its exact contents) and the date. **Commit that file before testing anything.**
The commit date is public proof that the questions, the answers and the success rules existed before any result did. If someone changes the task file later, the hash stops
matching and the register command refuses to overwrite the registration (unless `--replace` is given), so a change cannot be silent.

Check it yourself: `shasum -a 256 kit/tasks/<town>.json` must print the hash in the registered file; `git log --follow kit/tasks/<town>.registered.json` shows when it was first committed.

## Reading the task file

No place in this project has a task file yet: write `kit/tasks/<town>.json` first.

- `versions.today`: one object, or a list when a task spans several sites (the three schools; street-light reporting on two sites). Each is measured on its own.
- `targets`: a page, a section of a page (`#something`) or a PDF. A target counts as reached when a link to it is followed, even if it lies outside the site.
- `answerText`: the answer counts as found when the target's text contains at least one of these strings (any capitalisation). For a PDF the text is extracted; if there is none it is a scan.
- `"targets": []` with a `note`: the answer could not be found on that version. We do not invent a target.
- `timeSensitive: true`: the answer changes with time (a warning, a timetable); the date it was checked is recorded with every result.
- `yardstick`: the areas of the yardstick the task speaks to (B basics, C real services, N inclusion). These are a comparison, not findings.

## Measuring: the shortest path (`npm run tasks:path`)

`npm run tasks:path <town>` finds, for every task, the fewest clicks from the start to the answer, and writes them to `src/towns/<town>/usability.json` (key `path`).

How a click is counted (fixed here so the result can be repeated and argued with):
- The visitor is on a phone (375 px wide). A click is following a link; opening a menu behind a menu button counts as one extra click (shown as `☰ мени` in the path).
- A link inside a menu that is closed until the visitor opens it counts as needing that extra click.
- Only links count. Buttons that filter or page a list (for example "load more" or a category chip) are not followed, so an answer that can be reached only through such buttons shows as not reachable by links; read those results with that in mind.
- A `#section` address is a page of its own only if the main text it shows differs from the page's; this keeps sites whose sections are `#...` addresses from being undercounted, and others from being inflated.
- The search is cheapest-first up to 8 clicks and 1,500 pages per start. The answer counts when the target's text contains one of the task's `answerText` strings; a PDF's text is read (`pdf-text`); a PDF with no text or with garbled text is `pdf-scan`.
- Real sites are read one request at a time, at least 1 second apart, obeying robots.txt, with the plain user agent `404-kit/1.0` and no contact details. Images, video and fonts are not requested. Pages are cached in `kit/cache/` (not in git); `--fresh` ignores the cache.

    npm run tasks:path <town>

Needs Playwright's Chromium (`npx playwright install chromium`, about 100 MB, once) and Python with `pypdf` (`pip install pypdf`).

## Measuring: the site's own search (`npm run tasks:search`)

`npm run tasks:search <town>` types every task's `searchTerms` into each site's own search and writes the key `search` of `src/towns/<town>/usability.json`:
`{ task, version, site, term, search: "site" | "none" | "error", top3, position, results }`.

- Real sites: the results address (`searchUrl`) and the selector of the result titles (`searchResults`) are in `kit/sites/<town>.json`. A site with no `searchUrl` offers
  visitors no search box and is recorded as `"search": "none"` (the note says so and when it was checked). Only the first results page is read.
- `position` is the place of the first result that is one of the task's targets (by address). A result that only mentions the answer, or links on to it, does not count. Read the "not found" rows with that in mind: for tasks whose target is a PDF, a search that lists pages, not documents, cannot score.

## Measuring: usability proxies (part of `npm run check`)

`npm run check <town> -- --usability-only` measures the home page of every site of the town and every page that holds a task's answer, on the real sites, and writes
the key `proxies` of `src/towns/<town>/usability.json`. (A plain `npm run check <town>` runs the site audit first, then these.)

- **Phone layout (375 x 812, touch):** whether the page is wider than the screen (scrolls sideways or is shown zoomed out), and whether the main menu opens with a button (a tap on it brings up at
  least three links), is on the screen already (a group of at least four links near the top), or could not be opened. A cookie notice lying over the page is declined first (never accepted). Pages built from frames are not measured for the menu, and their
  other phone figures cover only the outer page. These are automatic rules: where a result surprises, open the page and look.
- **Tap targets:** buttons and links smaller than 24 x 24 CSS px, leaving out links inside a sentence (WCAG 2.5.8 exempts those). The spacing exception of 2.5.8 is not applied.
- **Text size:** the body's computed size, and the size most of the running text is set in.
- **Slow connection:** one load without cache at 1.6 Mbit/s down, 750 kbit/s up, 150 ms delay: when the largest piece of content appears (LCP), when the page finishes, how much is downloaded,
  at most 60 seconds.
- **Navigation:** top-level items of the main menu at 1280 px, and whether a search box is on the home page.
- **Readability (LIX)** of the main text of each answer page or PDF: average words per sentence plus the share of words over six letters. Under 30 very easy ... over 60 very hard.
  The bands were set for Swedish and Latin-script languages: for Macedonian use it to compare pages, not to grade them.
- **Consistency across the town's sites:** how many different navigation layouts, search boxes and ways of writing a phone number there are (home pages and contact pages).
