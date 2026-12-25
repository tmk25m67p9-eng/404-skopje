/**
 * A plain page for each place with findings, at an address of its own: /karpos/ in Macedonian and /en/karpos/ in English. The words are
 * written by src/placePage.ts from the same data as the site. For the list of places only, and only when site.json gives its address:
 * these pages exist for search engines, for people without JavaScript and for printing, and need full addresses.
 */
import { existsSync, readFileSync } from 'node:fs'
import { withTowns } from './towns.mjs'

export const LANGS = ['mk', 'en']
/** The folder of a place's page, from the top of the site. */
export const pathOf = (slug, lang) => `${lang === 'en' ? 'en/' : ''}${slug}/`
const upFrom = (lang) => (lang === 'en' ? '../../' : '../')
export const PAGE_CSS = 'assets/place-page.css'

const RANGE = {
  cyrillic: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
}
/** The style with the site's own font files; `fontFile` finds one by its name, such as "inter-cyrillic-400-normal". */
export function pageCss(fontFile) {
  const faces = Object.entries(RANGE).flatMap(([set, range]) => [400, 600, 700, 900].flatMap((weight) => {
    const file = fontFile(`inter-${set}-${weight}-normal`)
    return file ? [`@font-face { font-family: Inter; font-weight: ${weight}; font-display: swap; src: url(${file}) format("woff2"); unicode-range: ${range}; }`] : []
  }))
  return `${faces.join('\n')}\n${readFileSync('src/styles/place-page.css', 'utf8')}`
}

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

/** One whole page. `site` is readSite(), `base` the full address of the site, `policy` the protective rules, `share` the share picture. */
function wholePage({ site, base, policy, share, slug, lang, css }, page) {
  const up = upFrom(lang), url = base + pathOf(slug, lang), other = lang === 'mk' ? 'en' : 'mk', area = site.area.name[lang]
  const home = `${up}${lang === 'en' ? '?lang=en' : ''}`
  const table = (type, ext) => ({ '@type': 'DataDownload', encodingFormat: type, contentUrl: `${base}towns/${slug}/data/${slug}-findings.${ext}` })
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: page.title, description: page.description, inLanguage: lang, dateModified: page.updated, isPartOf: { '@id': `${base}#site` }, about: { '@type': 'GovernmentOrganization', name: page.name, url: page.site } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: `404 ${area}`, item: base }, { '@type': 'ListItem', position: 2, name: page.name, item: url }] },
      { '@type': 'Dataset', name: page.title, description: page.description, url, inLanguage: ['mk', 'en'], isAccessibleForFree: true, license: 'https://creativecommons.org/publicdomain/zero/1.0/', creator: { '@type': 'Organization', name: `404 ${area}` }, distribution: [table('text/csv', 'csv'), table('application/json', 'json')] },
    ],
  }
  const words = lang === 'mk'
    ? { skip: 'Прескокнете до содржината', other: 'English', unofficial: 'Независно и неофицијално.', method: 'Како е проверено', privacy: 'Приватност и услови' }
    : { skip: 'Skip to content', other: 'Македонски', unofficial: 'Independent and unofficial.', method: 'How it was checked', privacy: 'Privacy and terms' }
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
${policy ? `<meta http-equiv="Content-Security-Policy" content="${policy}" />\n` : ''}<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}" />
<link rel="canonical" href="${url}" />
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${base}${pathOf(slug, l)}" />`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${base}${pathOf(slug, 'mk')}" />
<meta property="og:type" content="article" />
<meta property="og:title" content="${esc(page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:locale" content="${lang === 'mk' ? 'mk_MK' : 'en_GB'}" />
${share}
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" type="image/svg+xml" href="${up}favicon.svg" />
<link rel="stylesheet" href="${css}" />
<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">${words.skip}</a>
<header class="head"><div class="in"><a class="logo" href="${home}"><span class="mark">404</span>${esc(area)}</a><a class="lang" href="${up}${pathOf(slug, other)}" hreflang="${other}" lang="${other}">${words.other}</a></div></header>
<main id="main" class="in">
${page.main}
</main>
<footer class="foot"><div class="in"><p><strong>${words.unofficial}</strong> ${esc(site.area.notPartOf[lang])}</p><p><a href="${home}#/${slug}/za-proektot/metod">${words.method}</a> · <a href="${home}#/${slug}/privatnost">${words.privacy}</a></p></div></footer>
</body>
</html>
`.replace(/\n{2,}/g, '\n')
}

/** Other spellings of a place's name (card.json, "spellings"), each with the address it leads to: [['/karposh', '/karpos/'], …]. */
export function redirectsOf(site) {
  const places = site.places.filter((p) => p.hasData), used = new Set(places.map((p) => p.slug))
  return places.flatMap((p) => (p.spellings ?? []).flatMap((s) => {
    if (used.has(s) || !/^[a-z-]+$/.test(s)) throw new Error(`The spelling "${s}" of ${p.slug} is already used, or is not in small Latin letters.`)
    used.add(s)
    return LANGS.flatMap((l) => { const from = `/${pathOf(s, l)}`, to = `/${pathOf(p.slug, l)}`; return [[from.slice(0, -1), to], [from, to]] })
  }))
}

/** Refuses a place whose name is also a folder of the site: one would hide the other. */
function checkNames(slugs) {
  const taken = slugs.filter((s) => ['en', 'apps', 'assets', 'towns', 'laws'].includes(s) || existsSync(`public/${s}`))
  if (taken.length) throw new Error(`A place cannot have the address /${taken[0]}/: the site already uses it.`)
}

/** All pages for the build, as [{ slug, lang, path, updated, html }]. */
export async function placePages(options) {
  const slugs = options.site.places.filter((p) => p.hasData).map((p) => p.slug), pages = []
  checkNames([...slugs, ...options.site.places.flatMap((p) => p.spellings ?? [])])
  // one list for all of them: each page links to the others
  await withTowns(slugs, async ({ slug, TOWN, load }) => {
    if (!TOWN.findings) return
    const { placePage } = await load('/src/placePage.ts')
    for (const lang of LANGS) {
      const page = placePage(lang, upFrom(lang), (s) => pathOf(s, lang))
      pages.push({ slug, lang, path: pathOf(slug, lang), updated: page.updated, html: wholePage({ ...options, slug, lang, css: `${upFrom(lang)}${PAGE_CSS}` }, page) })
    }
  })
  return pages
}

/** The same pages while developing, made anew at each visit. */
export function servePlacePages(server, optionsNow) {
  server.middlewares.use(async (req, res, next) => {
    const path = (req.url ?? '').split(/[?#]/)[0]
    if (path === `/${PAGE_CSS}`) {
      res.setHeader('Content-Type', 'text/css; charset=utf-8')
      res.end(pageCss((name) => `/node_modules/@fontsource/inter/files/${name}.woff2`))
      return
    }
    const [, en, slug, slash] = path.match(/^\/(en\/)?([a-z-]+)(\/?)$/) ?? []
    const options = slug && optionsNow()
    const right = options && redirectsOf(options.site).find(([from]) => from === path)
    if (right) { res.writeHead(302, { Location: right[1] }).end(); return }
    if (!options || !options.site.places.some((p) => p.slug === slug && p.hasData)) { next(); return }
    if (!slash) { res.writeHead(302, { Location: `${path}/` }).end(); return }
    try {
      const lang = en ? 'en' : 'mk'
      const towns = await server.ssrLoadModule('/src/town/index.ts'), { placePage } = await server.ssrLoadModule('/src/placePage.ts')
      await towns.openPlace(slug)
      if (!towns.TOWN.findings) { next(); return }
      const page = placePage(lang, upFrom(lang), (s) => pathOf(s, lang))
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.end(wholePage({ ...options, slug, lang, css: `/${PAGE_CSS}` }, page))
    } catch (error) { next(error) }
  })
}
