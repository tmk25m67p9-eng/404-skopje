# The yardstick: what a citizen should expect of a municipality's online presence

**Purpose.** Judge every website the municipality owns, maintains or is responsible for against what a citizen of a country with strong digital-government law would expect
(the standard in, for example, the EU and the UK), not against local habit. A finding is a gap between what the site does and what such a citizen would reasonably expect.
**Status:** a framework, not yet fully run. "Verify" means that nobody has confirmed the exact local legal basis; check it before citing it as law. Findings must always be worded as
observable facts, never as legal conclusions.

| # | Area | A citizen should be able to... | Reference to check against (verify local law) | How we test, in public |
|---|---|---|---|---|
| A | Accessibility | use every page with a screen reader, keyboard, zoom; read an accessibility statement and report a barrier | WCAG 2.2 AA; EU Web Accessibility Directive 2016/2102 (statement and feedback route) | axe-core on every page; manual keyboard and contrast checks; alt text, captions, PDF tagging |
| B | The basics work | follow a link and arrive; find current content; use a phone; get a page in reasonable time | Basic quality; mobile and Core Web Vitals | link crawl, mobile check, speed check, search test |
| C | Real online services | complete a service online end to end, pay, and track it, without printing a form | Digital-first and once-only principles; e-ID | follow a service from start to receipt; count printable-form-only services |
| D | Information rights | find the list of public information, the information officer, the FOI route, annual FOI statistics | Macedonia's free-access law (verify), proactive publication norms | locate and read each item; time a test request |
| E | Money and procurement | see the budget in a machine-readable form, how it was spent, every contract, plans, who owns the winning companies | Open Contracting Data Standard; budget transparency norms; beneficial-maintainership data | budget file formats; procurement page; e-nabavki cross-check |
| F | Decisions | read agendas, minutes, decisions and votes before and after council sessions; watch with captions; take part in consultations with notice | Open meetings and consultation norms | compare published notice to meeting date; check minutes, votes, captions |
| G | Accountability | reach officials by an official address, see who is responsible for what, and complain | Official-contact and complaints norms | check contact lists for official domains; look for an org chart and complaints route |
| H | Privacy | know what data is collected, by whom, and refuse trackers | Personal data protection law (verify), cookie and tracker rules | scan for third-party requests, analytics, social pixels, cookie banner, privacy notice |
| I | Security hygiene | trust that the site is who it says and is safe | HTTPS and HSTS, security headers, patched software, mail authentication | HTTPS and certificate checks, CMS version, exposed login pages, SPF and DMARC records |
| J | Content quality | read accurate, current, plain-language content in the right language | Plain-language and content-governance norms | placeholder text, wrong language, dates, spelling |
| K | Documents and data | open a document, search it, reuse the data | Machine-readable and open-format norms | scanned PDF check, formats, licence, stable URLs |
| L | Who runs the sites | know who built and maintains each site, what it costs and where it is hosted | Procurement and maintainership transparency | e-nabavki search; footers; WHOIS and hosting records (public) |
| M | Emergencies | get alerts and outage notices through more than one channel | Public-warning norms | look for alerts, outage notices, contact numbers |
| N | Inclusion | still get served if you are old, offline, in a village, or have no smartphone | Assisted-digital and equality norms | low-bandwidth test, alternatives to online-only routes |


## The legibility standard (cross-cutting: areas E money, F decisions, K documents)
This is the project's own standard, not a law. It asks one thing of anything the municipality publishes: **can an ordinary citizen find out what it says, in seconds?** Whether a failure comes from omission, ignorance or malice cannot be known and is never claimed; only the failure is recorded. A fork may change the numbers.
| Test | Passes when |
|---|---|
| **T1 Outcome in 30 seconds** | A person who has never seen the site can find what was decided, or what the document says, within 30 seconds, without opening a video or a long file |
| **T2 Real text** | The document is searchable, selectable and copyable. A scan or an image-only PDF fails. (Measured by extracting the text layer and checking it is readable words) |
| **T3 Broken down** | There is a plain-language summary and the numbers are available as structured data (a table, CSV or JSON), not only as pages of print |
| **T4 Navigable** | Headings or an index, a search, links to any part, stable addresses. A meeting longer than 30 minutes has a transcript or timed outcomes a person can jump through |
| **T5 Timely** | The outcome of a meeting is published within 2 working days, in front of the full record, not after it |
Applies to: council sessions and decisions; the budget and the final accounts; the official gazette; procurement plans and contracts; large projects (any single contract above 10 million denars, and anything the municipality calls a project); public hearings; freedom-of-information registers.
| **T6 Older reader** | Body text 20 px or larger; one idea per screen; the same layout every time; status as word + symbol + colour; touch targets at least 48 px; nothing moves; every claim links to its exact source |

## How findings are written (defaults that protect the writer and the reader)
- Describe what is visible: the page, the date, what happens. No intent, no motive, no "illegal", no "corrupt".
- One public source and one date per finding, and a way to repeat the check.
- A "gap against the yardstick" is always phrased as "does not meet the expectation in area X", never as "breaks law Y".
- Archive the evidence (page copy and screenshot) at the time of checking.
- If a finding turns out wrong, correct or remove it in the open and say so.

## How the technical areas are run (kit/check.mjs, added 23 Nov 2026)
`npm run check <town>` opens every site listed in `kit/sites/<town>.json` in a real browser (Chrome) and, for the home page and up to four more pages per site, records:
- **A accessibility:** axe-core (WCAG 2.0 to 2.2 A and AA plus best practice): which rules fail and on how many elements.
- **H privacy:** every request to another domain (fonts, scripts, embeds), known tracker hosts, cookies set on arrival, whether a privacy or cookie notice is linked.
- **I security hygiene:** HTTPS reachable, whether plain http redirects, HSTS, CSP, frame and sniffing protection, certificate validity and expiry, SPF and DMARC records, exposed server and PHP versions, a security.txt.
- **M emergencies:** whether the home page carries any warning, emergency or outage wording or a number such as 112.
- **N inclusion:** page language, viewport meta, whether the page overflows on a phone, page weight and heavy images, other-language links.
The output (kit/audits/<town>-checks.json) is measurements, not findings. A person should read them, verify them on the page, and write findings under the writing rules.
`npm run evidence <town>` then archives every page a finding cites.

## What to do next
Keep the technical areas current by re-running the two commands; deepen E, F, K, L by hand (contracts, budgets, council records). Each run produces dated findings in the same register.
