// The picture shown when the home page is shared: public/og-<name>.png, 1200×630, with the name and headline in site.json
// (`area.share` is the name of the file). Run by hand after the headline or colours change:
//   node scripts/og-image.mjs
import { readFileSync } from 'node:fs'
import { launchBrowser } from '../kit/lib/browser.mjs'

const { area } = JSON.parse(readFileSync('site.json', 'utf8'))
if (!area.share || !area.title) { console.error('site.json needs `area.share` (a short name for the file) and `area.title` (the headline).'); process.exit(1) }
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:64px 80px;background:#fff;color:#14151a;font-family:Inter,system-ui,sans-serif;display:flex;flex-direction:column;justify-content:space-between}
.brand{display:flex;align-items:center;gap:24px;font-size:44px;font-weight:700}
.mark{background:rgb(51,72,244);color:#fff;border-radius:14px;padding:8px 20px;box-shadow:rgb(82,251,145) 8px 8px 0 0;font-weight:900}
h1{margin:0;font-size:76px;line-height:1.12;font-weight:900;letter-spacing:-1px;max-width:1040px}
.foot{align-self:flex-start;background:#0d0e12;color:rgb(82,251,145);font-size:32px;font-weight:700;padding:12px 24px;border-radius:10px}
</style><div class="brand"><span class="mark">404</span>${area.name.mk}</div><h1>${area.title.mk}</h1><div class="foot">Неофицијално</div>`

const browser = await launchBrowser()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.screenshot({ path: `public/og-${area.share}.png` })
console.log(`wrote public/og-${area.share}.png`)
await browser.close()
