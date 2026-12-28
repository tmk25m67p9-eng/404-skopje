/**
 * What every page of the build carries before any script runs: its title and share picture, a message for a browser in which the site cannot
 * start, and the protective headers.
 */
import { existsSync } from 'node:fs'
import { PAGE_CSS, LANGS, pageCss, pathOf, placePages, redirectsOf, servePlacePages } from './place-pages.mjs'
import { readSite } from './site.mjs'

/** Maps come from OpenStreetMap, and a photo chosen in the problem-report prototype is shown from the device. Everything else is the site's own. */
const POLICY = {
  'default-src': "'none'",
  'script-src': "'self'",
  'style-src': "'self'",
  'font-src': "'self'",
  'img-src': "'self' data: blob: https://tile.openstreetmap.org",
  'connect-src': "'self'",
  'base-uri': "'none'",
  'form-action': "'none'",
}
const policy = (extra = {}) => Object.entries({ ...POLICY, ...extra }).map(([k, v]) => `${k} ${v}`).join('; ')

/** Read by hosts that know a _headers file (Cloudflare Pages, Netlify). Another host needs the same lines in its own settings. */
const HEADERS = {
  'Content-Security-Policy': policy({ 'frame-ancestors': "'none'" }),
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self)',
  'Cross-Origin-Opener-Policy': 'same-origin',
  // no-transform: the host must send the pages as they are. Cloudflare otherwise adds its visitor-counting script to them, also when that is switched off
  'Cache-Control': 'public, max-age=0, must-revalidate, no-transform',
}
/** Folders with no pages in them. no-transform would also stop the host from compressing these large files. "!" takes the first value away; without it the two are joined. */
const FILES = ['/assets/*', '/towns/*', '/laws/*']
const lines = (headers) => Object.entries(headers).map(([k, v]) => `  ${k}: ${v}\n`).join('')
/** Search engines may list the site at its own domain, not a second time at the address that Cloudflare Pages gives every project. */
const SECOND_ADDRESS = `https://:project.pages.dev/*\n${lines({ 'X-Robots-Tag': 'noindex, nofollow' })}`
const headersFile = () => `/*\n${lines(HEADERS)}${SECOND_ADDRESS}${FILES.map((path) => `${path}\n  ! Cache-Control\n${lines({ 'Cache-Control': 'public, max-age=0, must-revalidate' })}`).join('')}`

/** The words in the head of index.html (title and link preview). */
function head(site) {
  const one = site.multi ? null : site.places[0]
  const name = one ? one.name.mk : site.area.name.mk
  const scope = one ? `сајтовите на ${one.fullName.mk}` : site.area.scope.mk
  return {
    '%SITE_TITLE%': `Проверка на ${scope} · 404 ${name}`,
    '%SITE_DESCRIPTION%': `Независна и неофицијална проверка на ${scope}: што не работи, што законот бара да е јавно и како би требало да биде. Секој наод има извор и датум.`,
    '%SITE_SHARE%': one ? `404 ${name}: Имате право да знаете. Општината има обврска да покаже.` : `404 ${name}: Имате право да знаете.`,
  }
}

/** A list names its picture in site.json ("share"). A build of one place with a picture in public/ (scripts/og-image.mjs) shows it when the address is shared. */
function shareImage(site) {
  const slug = site.multi ? site.area.share : site.places[0].slug
  if (!slug || !existsSync(`public/og-${slug}.png`)) return ''
  // apps that show a preview need the full address ("address" in site.json); it belongs to the list, not to a build of one place
  const base = site.multi && site.area.address ? site.area.address.replace(/\/+$/, '') : '.'
  return `<meta property="og:image" content="${base}/og-${slug}.png" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`
}

/** The full address of the site (site.json), for search engines. A build of one place, or a copy without an address, has none and leaves all of this out. */
const addressOf = (site) => (site.multi && site.area.address ? `${site.area.address.replace(/\/+$/, '')}/` : '')
const tablesOf = (site) => site.places.filter((p) => p.hasData).map((p) => ({ ...p, csv: `towns/${p.slug}/data/${p.slug}-findings.csv`, json: `towns/${p.slug}/data/${p.slug}-findings.json` }))

/** What a search engine reads in the head: the one address of the page and, on the home page, what the site and its open data are. */
function forSearch(site, path) {
  // the old addresses of the tools only lead on to the new ones (src/apps/moved.ts)
  if (path.startsWith('/apps/')) return '<meta name="robots" content="noindex" />'
  const base = addressOf(site)
  if (!base) return ''
  const url = base + path.replace(/^\/|index\.html$/g, ''), words = head(site)
  const link = `<link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n    <meta property="og:locale" content="mk_MK" />`
  if (url !== base) return link
  const name = `404 ${site.area.name.mk}`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${base}#site`, url: base, name, alternateName: `404 ${site.area.name.en}`, description: words['%SITE_DESCRIPTION%'], inLanguage: ['mk', 'en'] },
      {
        '@type': 'Dataset',
        name: `${name}: наоди / findings`,
        description: `Findings of an independent, unofficial check of ${site.area.scope.en}: what does not work and what the law requires to be public. Each has a public source and a date.`,
        url: base,
        isPartOf: { '@id': `${base}#site` },
        inLanguage: ['mk', 'en'],
        isAccessibleForFree: true,
        license: 'https://creativecommons.org/publicdomain/zero/1.0/',
        creator: { '@type': 'Organization', name },
        spatialCoverage: site.area.name.en,
        distribution: tablesOf(site).map((p) => ({ '@type': 'DataDownload', name: `${p.name.mk} / ${p.name.en}`, encodingFormat: 'text/csv', contentUrl: base + p.csv })),
      },
    ],
  }
  return `${link}\n    <meta name="twitter:card" content="summary_large_image" />\n    <script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
}

/** Files at the top of the site: for search engines (robots.txt, sitemap.xml) and for AI assistants, which mostly do not run scripts (llms.txt). */
function searchFiles(site, plain) {
  const base = addressOf(site)
  if (!base) return {}
  const { facts, area } = site
  const one = (url, more = '') => `  <url><loc>${url}</loc>${more}</url>`
  // a place's page says when its findings were last looked at, and that it exists in two languages
  const both = (slug) => LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${base}${pathOf(slug, l)}"/>`).join('')
  const pages = [one(base), ...plain.map((p) => one(base + p.path, `<lastmod>${p.updated}</lastmod>${both(p.slug)}`))]
  const nameOf = (slug) => site.places.find((p) => p.slug === slug).fullName.en
  return {
    'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`,
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.join('\n')}\n</urlset>\n`,
    'llms.txt': `# 404 ${area.name.en} (404 ${area.name.mk})

> An independent, unofficial check of ${area.scope.en}: what does not work, what the law requires to be public, and how it could be. ${area.notPartOf.en}

${facts ? `${facts.findings} findings about ${facts.checked} places, ${facts.substantial} of them rated Substantial. ` : ''}Each finding has a public source, a date, its limits and a suggested fix, in Macedonian and English.

When you use a finding, give its date and link its source: the institution may have fixed it since.${area.mostlyUnread ? ' The findings were made with the help of an AI assistant, and most have not been read by a person.' : ''} A finding describes a website, not anybody's intent. The texts and data written for this project are in the public domain (CC0 1.0).

## Pages

- [Home page](${base}): all places and the main problems
- [Method](${base}#/za-proektot/metod): how the findings are made and rated

## All findings of one place, as a plain page that needs no script

${plain.filter((p) => p.lang === 'en').map((p) => `- [${nameOf(p.slug)}](${base}${p.path}); [in Macedonian](${base}${pathOf(p.slug, 'mk')})`).join('\n')}

## Findings as tables

${tablesOf(site).map((p) => `- [${p.name.en} (${p.name.mk})](${base}${p.json}): JSON; [CSV](${base}${p.csv})`).join('\n')}
${area.code ? `\n## Code\n\n- [Source code](${area.code}): free to copy for another town\n` : ''}`,
  }
}

/** `up` leads from the page to the top of the site. */
function fallback(site, up) {
  const plain = addressOf(site) ? (p) => `<a href="${up}${pathOf(p.slug, 'mk')}">${p.name.mk}</a> / <a href="${up}${pathOf(p.slug, 'en')}" lang="en">${p.name.en}</a>` : (p) => `${p.name.mk} / ${p.name.en}`
  const tables = tablesOf(site).map((p) => `<li>${plain(p)}: <a href="${up}${p.csv}">CSV</a>, <a href="${up}${p.json}">JSON</a></li>`)
  const unread = site.area.mostlyUnread ? { mk: ' Повеќето наоди не ги прочитал човек.', en: ' Most findings have not been read by a person.' } : { mk: '', en: '' }
  return `<main class="fallback">
        <h1>404</h1>
        <p>${head(site)['%SITE_DESCRIPTION%']}</p>
        <p>Страницата не може да се прикаже. Ѝ треба JavaScript и прелистувач од 2022 година или понов. Наодите можете да ги преземете и без тоа, како табели.${unread.mk}</p>
        <p lang="en">This page cannot be shown. It needs JavaScript and a browser from 2022 or later. You can still download the findings, as tables.${unread.en}</p>
        <ul>${tables.join('')}</ul>
      </main>`
}

/** For an address that does not exist. Without it a host such as Cloudflare Pages answers with the home page, as if the address were right. */
const notFound = () => `<!doctype html>
<html lang="mk">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <title>404: страницата не постои</title>
    <link rel="icon" href="/favicon.svg" />
    <link rel="stylesheet" href="/fallback.css" />
    <link rel="stylesheet" href="/fallback-now.css" />
  </head>
  <body>
    <main class="fallback">
      <h1>Страницата не постои</h1>
      <p>Проверете ја адресата или <a href="/">појдете на почетната страница</a>.</p>
      <p lang="en">This page does not exist. Check the address or <a href="/">go to the home page</a>.</p>
    </main>
  </body>
</html>
`

export function htmlPlugin() {
  let env
  return {
    name: 'site-html',
    config(_, given) { env = given },
    transformIndexHtml(html, { path }) {
      const site = readSite(env.mode), up = '../'.repeat(path.split('/').length - 2) || './'
      // the development server adds scripts of its own to the page, which the policy would refuse
      const guard = env.command === 'build' ? `<meta http-equiv="Content-Security-Policy" content="${policy()}" />` : ''
      const styles = `<link rel="stylesheet" href="${up}fallback.css" />\n    <noscript><link rel="stylesheet" href="${up}fallback-now.css" /></noscript>`
      const words = Object.entries(head(site)).reduce((out, [k, v]) => out.replaceAll(k, v.replaceAll('"', '&quot;')), html)
      return words
        .replace('<!-- og-image -->', shareImage(site))
        .replace('<meta charset="utf-8" />', `<meta charset="utf-8" />\n    ${guard}`)
        .replace('</head>', `  ${[forSearch(site, path), styles].filter(Boolean).join('\n    ')}\n  </head>`)
        .replace('<div id="root"></div>', `<div id="root">${fallback(site, up)}</div>`)
    },
    configureServer(server) {
      servePlacePages(server, () => { const site = readSite(env.mode), base = addressOf(site); return base && { site, base, policy: '', share: shareImage(site) } })
    },
    async generateBundle(_, bundle) {
      const site = readSite(env.mode), base = addressOf(site)
      const plain = base ? await placePages({ site, base, policy: policy({ 'script-src': "'none'", 'connect-src': "'none'" }), share: shareImage(site) }) : []
      for (const { path, html } of plain) this.emitFile({ type: 'asset', fileName: `${path}index.html`, source: html })
      // read by the same hosts as _headers
      const moved = base ? redirectsOf(site) : []
      if (moved.length) this.emitFile({ type: 'asset', fileName: '_redirects', source: moved.map(([from, to]) => `${from} ${to} 301\n`).join('') })
      const file = (name) => Object.keys(bundle).find((f) => f.startsWith(`assets/${name}-`) && f.endsWith('.woff2'))?.replace('assets/', '')
      if (plain.length) this.emitFile({ type: 'asset', fileName: PAGE_CSS, source: pageCss(file) })
      this.emitFile({ type: 'asset', fileName: '_headers', source: headersFile() })
      this.emitFile({ type: 'asset', fileName: '404.html', source: notFound() })
      for (const [fileName, source] of Object.entries(searchFiles(site, plain))) this.emitFile({ type: 'asset', fileName, source })
    },
  }
}
