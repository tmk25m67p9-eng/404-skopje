# Staying anonymous: what this repository already does, and what is up to you

**Honest scope.** These steps make identification harder. They do not make it impossible: a determined party (the municipality's IT staff, the police acting through a court, a host or registrar served with a legal request) may still find a person. Choose with eyes open. This file lists practical hygiene only; it is not legal advice.

## The steps, in order

1. Work in a downloaded ZIP or in a copy made with `kit/create.mjs`, not in a fork made with a code site's button.
2. `npm run anon:setup` gives the folder a git history of its own with a neutral name, and stops any commit that would carry your name, e-mail address or time zone. (`kit/create.mjs` has already done this.)
3. In your home folder, **not in this one**, make the text file `404-my-names.txt`. Write one per line: first name, surname, nicknames, account names, e-mail addresses, telephone, employer; each in Latin and in Cyrillic letters. One name on each line: a line with several is looked for only as a whole.
4. `npm run anon:check` searches the files, the built site and the history for them. It must end with “Nothing was found in what was checked”. It also lists what it cannot check: read that part.
5. `npm run anon:commit -- "First version"` checks again and saves, with the neutral name, in UTC and without the hour. Use it every time instead of `git commit`, an editor's commit button or a code site's own editor.
6. `npm run build`, then `npm run anon:check` once more: now it reads `dist/` too. Upload `dist/` from an account and an e-mail address made only for this.

If you already committed with your own name, do not publish that history: copy the files without the `.git` folder into a new folder and start again from step 2.

These tools were not tried on every operating system.

## What the repository itself does

| Item | State |
|---|---|
| Git history | The published copy is made as a single first commit under a generic author name and a non-working address (`noreply.invalid`), in UTC, with no co-author lines. In your own copy this holds only if you follow the steps above. |
| Your identity in the files | `npm run anon:check` learns your user name, computer name, home folder and git name and e-mail from your machine, and your other names from a private list you write in your home folder (`404-my-names.txt`). It fails if any of them appears in a file, a file name, the built site or the history; if a commit carries another name or a time zone; and if it checked nothing or could not finish. It prints what it checked and what it cannot check. **A pass means only that nothing was found in what it read, never that you cannot be found.** Run it before every push. |
| Personal e-mail addresses | The captured data keeps only the institutions' own mailboxes (listed in `kit/anon-allow.txt`). Addresses of individuals (councillors, staff) are replaced by `[приватна е-пошта]`. |
| Accounts and hosting | No link to any chat, artifact or hosting account is built in. The one link to a code account is `code` in `site.json`, the address of the public code: that account’s name is public. A copy for another town starts without it. |
| Third parties | Fonts are served from the site itself, not from a font service; there is no analytics, no tracker, no cookie. One thing comes from elsewhere, only when used: map pictures from OpenStreetMap in the reporting tool. |
| Photographs | The reporting tool keeps a visitor's photo in the visitor's own browser, redrawn so that camera data is dropped. |
| Official symbols | No coat of arms or institution logo is bundled; every tool says it is not official. |

## What is up to you before you publish

1. **A separate, pseudonymous account** on the code host, created with a new alias e-mail, a password manager and an authenticator app (not a phone number), in a clean browser profile or over a privacy-preserving connection.
2. **Commit as the project, not as yourself.** Every commit records a name, an e-mail address, the time and the time zone. **Before the first one** run `npm run anon:setup`: it sets a neutral name for this folder only and stops commits that would carry yours. Then save with `npm run anon:commit -- "What changed"`, which runs the check first and writes the day in UTC, without the hour. By hand the same is `git config user.name "404 contributors"`, `git config user.email "contributors@noreply.invalid"`, `git config commit.gpgsign false`, then `TZ=UTC git commit` (macOS and Linux); the hour stays visible. A commit already made with your name stays in the history: do not publish that history, start a new one from the files.
3. **Hosting.** Prefer a free static host on the host's own domain, so there is no domain to register and no payment tied to you. If you run your own server, rent and register it through the same pseudonym and turn off access logs.
4. **File metadata.** Headless Chrome writes your browser's full description into every PDF it prints, and cameras and screenshots can carry EXIF. After adding any screenshot, image or PDF run `npm run anon:strip` (it clears the creator, producer, author and EXIF under `public/`). `npm run anon:check` sees only plain letters inside such files, not what a picture shows or what is packed inside a PDF. A screenshot taken by hand can show a mouse pointer, a menu or a window, which tell what kind of computer you use: look at each one.
5. **Writing style.** Anonymous writing can be matched to named writing. Keep the voice impersonal and plain; do not reuse text, images or code from your own named projects.
6. **Separation.** Do not link, star, follow, fork or mention this project from any account, site or profile that is yours. Do not reuse hosting or payment accounts from other projects.
7. **Timing and devices.** Publish days, not hours: an exact time shows when you work, and a website's owner can match it with a visit in the server's log. Avoid publishing in patterns that match your routine; do not create accounts from a device or network tied to you.
8. **Say less.** The site does not say who made it, from where, or how many people are behind it. Do not say it in a commit message, a comment or a reply either. It gives one address for corrections: use an alias made only for this, and remember that the mail service knows who owns it.
9. **What you cannot control:** the municipality may guess who it is from what is known (who works in this field, who asked for which documents). Plan for being guessed.
