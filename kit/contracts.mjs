#!/usr/bin/env node
/**
 * Fetches every contract a public body has concluded, from the national public procurement portal (e-nabavki.gov.mk, "Concluded contracts"),
 * and writes src/towns/<slug>/contracts.json: one row per contract with a plain category, so the contracts can be read, searched and totalled.
 * Public data, one request every 1.5 seconds, obeying robots.txt (kit/lib/polite.mjs). The portal holds contracts from 2023 onwards.
 * A supplier whose name carries no sign of being an organisation may be a person (or a sole trader), so its name and number are not stored.
 *
 *   node kit/contracts.mjs karpos "Општина Карпош"
 */
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs'
import { politeFetch } from './lib/polite.mjs'
import { categorize } from './lib/categories.mjs'
const slug = process.argv[2]; const name = process.argv[3]
if (!slug || !name) {
  console.error(
    'usage: node kit/contracts.mjs <town> "<exact institution name>"\n       node kit/contracts.mjs <town> --recategorize   (no network: re-sorts the saved contracts)',
  )
  process.exit(1)
}
// categories a person has corrected, by notice number or exact subject (src/towns/<town>/contract-categories.json); they win over the keywords
const HAND = `src/towns/${slug}/contract-categories.json`
const hand = existsSync(HAND) ? JSON.parse(readFileSync(HAND, 'utf8')).categories : {}
const categoryOf = (n, subject) => hand[n] ?? hand[subject] ?? categorize(subject)
if (name === '--recategorize') {
  const file = `src/towns/${slug}/contracts.json`
  const saved = JSON.parse(readFileSync(file, 'utf8'))
  saved.contracts.forEach((c) => { c.category = categoryOf(c.n, c.subject) })
  writeFileSync(file, JSON.stringify(saved, null, 1))
  report(saved.contracts)
  process.exit(0)
}
function report(rows) {
  const byCat = {}; rows.forEach((r) => { byCat[r.category] = (byCat[r.category] || 0) + (r.value || 0) })
  console.log(`${rows.length} contracts: ` + Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([c, v]) => `${c}: ${(v / 1e6).toFixed(1)}m`).join(', '))
}
const BASE = 'https://e-nabavki.gov.mk'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const get = async (url, options) => { const r = await politeFetch(url, { ms: 60000, ...options }); if (!r.ok) throw new Error(`HTTP ${r.status} from the portal`); return r.json() }

const lookup = await get(`${BASE}/Services/Select2Lookup.asmx/LookupContractingInstitutionsTotals`, {
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded; charset=UTF-8' },
  body: `q=${encodeURIComponent(name)}&page_limit=20&page=1`,
})
const inst = lookup.find((x) => x.text.trim() === name)
// never another body's contracts by accident
if (!inst) { console.error(`no institution is named exactly "${name}". The portal offers:\n  ${lookup.map((x) => x.text).join('\n  ') || '(nothing)'}`); process.exit(1) }
console.log('institution:', inst.text, inst.id)

const cols = [
  'DecisionNumber',
  'ContractingInstitutionName',
  'Subject',
  'TypeOfContract',
  'TypeOfProcedure',
  'ContractDate',
  'PersonInCharge',
  'ServiceCategoryName',
  'EstimatedPrice',
  'ContractPrice',
  'DatePublished',
  'BeneficialOwners',
  'Documents',
]
async function page(start) {
  const p = new URLSearchParams(); p.set('draw', '1')
  cols.forEach((c, i) => {
    p.set(`columns[${i}][data]`, c)
    p.set(`columns[${i}][name]`, '')
    p.set(`columns[${i}][searchable]`, 'true')
    p.set(`columns[${i}][orderable]`, 'true')
    p.set(`columns[${i}][search][value]`, '')
    p.set(`columns[${i}][search][regex]`, 'false')
  })
  p.set('order[0][column]', '5'); p.set('order[0][dir]', 'desc'); p.set('start', String(start)); p.set('length', '100'); p.set('search[value]', ''); p.set('search[regex]', 'false')
  p.set(
    'Discriminator',
    JSON.stringify({
      ContractingInstitutionName: { id: inst.id, text: inst.text },
      VendorMB: '',
      ProcessNumber: '',
      PeriodFrom: '',
      PeriodTo: '',
      DateContractFrom: '',
      DateContractTo: '',
      Subject: '',
      ProcureInChargePerson: null,
      TypeOfPublicContracts: '',
      TypeOfProcedure: '',
      TypeOfQuartalEvidenceContract: '',
      SpecialServicesCategory: '',
      OfferType: '',
      IsTerminated: '',
      BeneficialOwnerFullName: '',
      BeneficialOwnerStage: '',
      ShowQuartalEvidenceContracts: '0',
    }),
  )
  return get(`${BASE}/Services/Contracts.asmx/GetContractsGridData`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded; charset=UTF-8', 'x-requested-with': 'XMLHttpRequest' },
    body: p.toString(),
  })
}

const clean = (v) => String(v ?? '').replace(/Друштво за |ДООЕЛ|ДОО/g, '').replace(/\s+/g, ' ').trim()

const ORGANISATION = /друштв|претпријати|дооел|доо(?![а-шѓќљњџѕј])|(?<![а-шѓќљњџѕј])(ад|јп|јзу|ту|дпту|дпту)(?![а-шѓќљњџѕј])|акционерск|здружени|фондаци|сојуз|комора|задруга|институт|универзитет|факултет|агенција|министерство|општина|завод|центар|банка|компанија|\b(doo|dooel|ltd|gmbh|d\.o\.o|inc|llc)\b/i
const SOLE = /трговец поединец|(?<![а-шѓќљњџѕј])тп(?![а-шѓќљњџѕј])/i
const HIDDEN = 'Физичко лице или самостоен вршител (името не се чува)'
let hidden = 0
const supplier = (r) => {
  const raw = String(r.VendorName ?? '')
  if (raw && (SOLE.test(raw) || !ORGANISATION.test(raw))) {
    hidden += 1
    return { supplier: HIDDEN, reg: '' }
  }
  return { supplier: clean(raw), reg: r.VendorMB || '' }
}

const all = []; let total = 1
for (let s = 0; s < total; s += 100) {
  const j = await page(s)
  total = j.recordsFiltered
  all.push(...j.data)
  console.log(`  ${all.length}/${total}`)
  await sleep(Number(process.env.KIT_GAP_MS) || 4500)
}
const rows = all
  .map((r) => ({
    n: r.DecisionNumber,
    date: r.ContractDate.slice(0, 10),
    subject: r.Subject.trim(),
    ...supplier(r),
    estimated: r.EstimatedPrice ?? null,
    value: r.ContractPrice ?? null,
    category: categoryOf(r.DecisionNumber, r.Subject.trim()),
    ...(r.IsTerminated === 1 ? { terminated: true } : {}), // the list looks the same for a terminated contract; only this field and its own page say so
  }))
  .sort((a, b) => b.date.localeCompare(a.date))
mkdirSync(`src/towns/${slug}`, { recursive: true })
writeFileSync(
  `src/towns/${slug}/contracts.json`,
  JSON.stringify(
    {
      body: inst.text,
      source: `${BASE}/PublicAccess/home.aspx#/contracts/0`,
      fetched: new Date().toISOString().slice(0, 10),
      terminatedChecked: new Date().toISOString().slice(0, 10),
      note: 'Contract value as shown by the portal, in denars; VAT treatment not checked. Category is assigned by keywords in the subject and may be wrong.',
      contracts: rows,
    },
    null,
    1,
  ),
)
console.log(`wrote src/towns/${slug}/contracts.json: ${rows.length} contracts, total ${Math.round(rows.reduce((s, r) => s + (r.value || 0), 0)).toLocaleString('en')} MKD`)
console.log(`${hidden} rows have a supplier that may be a person: name and number not stored`)
report(rows)
