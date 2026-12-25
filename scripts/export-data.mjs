// Writes each listed place's register as open data: public/towns/<place>/data/, each file as .json and .csv. Runs before every build.
// By hand: npm run export
import { mkdirSync, writeFileSync } from 'node:fs'
import { listedWithData, withTowns } from './towns.mjs'
import { readSite } from './site.mjs'

const LABEL = { mistake: 'Mistake', gap: 'Gap', record: 'For information' }
const IMPORTANCE = { 1: 'substantial', 2: 'important', 3: 'small' }
const UNREAD = readSite(process.env.NODE_ENV).area.mostlyUnread ? ' The findings were made with the help of an AI assistant; most have not been read by a person.' : ''
const evidenceOf = (certainty) => (certainty >= 90 ? 'confirmed' : certainty >= 80 ? 'likely' : certainty == null ? '' : 'check again')
const both = (name, text) => ({ [`${name}_mk`]: text?.mk ?? '', [`${name}_en`]: text?.en ?? '' })

/** A text that starts like a formula (a contract's subject, copied from the portal) gets an apostrophe, so that a spreadsheet shows it and does not run it. */
const asText = (v) => (typeof v === 'string' && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v))
const cell = (v) => `"${asText(v).replace(/"/g, '""')}"`
/** The byte order mark at the start makes Excel read the Cyrillic. */
const csv = (rows) => { const columns = Object.keys(rows[0]); return `\ufeff${[columns.join(','), ...rows.map((r) => columns.map((c) => cell(r[c])).join(','))].join('\n')}\n` }

function findingRow({ n, item, group }, { TOWN, status, institutionsFor, sourceDate }) {
  const [topic, problem] = TOWN.classification?.[n] ?? ['', ''], severity = TOWN.severity?.[n], certainty = TOWN.certainty?.[n], context = TOWN.context?.[n]
  const institutions = institutionsFor(n, `${item.what.mk} ${item.what.en}`)
  return {
    number: n, status: status.get(n) ?? 'standing', topic, kind_of_problem: problem, importance: IMPORTANCE[TOWN.priority?.[n] ?? 2],
    certainty: certainty ?? '', evidence: evidenceOf(certainty), institution: institutions.join('|'), scope: institutions.length > 1 ? 'several' : 'one',
    ...both('headline', severity?.headline ?? TOWN.headlines?.[n]), ...both('why', severity?.why),
    legacy_kind: LABEL[item.kind] ?? '', area: TOWN.findings.areas?.[n] ?? '', group: group.id, service: item.station ?? '',
    ...both('finding', item.what), ...both('source', item.source), url: item.href ?? '', archive_url: TOWN.archive?.[item.href] ?? '',
    ...both('limits', TOWN.limits?.[n]), ...both('fix', TOWN.fixes?.[n]), ...both('context', context?.text), context_source: context?.source ?? '',
    source_date: sourceDate(item.source.en), register_checked: TOWN.checked,
  }
}

/** How sure each finding is, and what the latest second look said. */
function certaintyRow(row, recheck) {
  const second = recheck?.results?.[row.number]
  return {
    kind: 'finding', n: row.number, claim: row.finding_en.slice(0, 160), certainty: row.certainty, how_checked: row.source_en,
    double_check: second ? `${recheck.date}: ${second.state}${second.note ? `. ${second.note.en}` : ''}` : 'Not re-checked',
  }
}

const contractRow = (c) => ({
  notice_number: c.n ?? '',
  date: c.date,
  subject: c.subject,
  category: c.category,
  supplier: c.supplier,
  supplier_registry_number: c.reg,
  estimated_mkd: c.estimated ?? '',
  value_mkd: c.value ?? '',
  terminated: c.terminated ? 'yes' : '',
})

await withTowns(listedWithData(), async ({ slug, TOWN, load }) => {
  if (!TOWN.findings) { console.log(`export ${slug}: no findings written yet`); return }
  const [{ institutionsFor }, { numbered }, { repairs, disputes }, { sourceDate }] = await Promise.all(['/src/agencies.ts', '/src/town/numbered.ts', '/src/fixed.ts', '/src/sourceDate.ts'].map(load))
  // fixed | partly | disputed, or standing: the totals on the site leave out the fixed ones
  const status = new Map([...disputes(TOWN.changes), ...repairs(TOWN.changes)].map((x) => [x.finding, x.status]))
  const dir = `public/towns/${slug}/data`
  mkdirSync(dir, { recursive: true })
  const write = (name, json, rows, indent = 2) => { writeFileSync(`${dir}/${slug}-${name}.json`, JSON.stringify(json, null, indent)); writeFileSync(`${dir}/${slug}-${name}.csv`, csv(rows)) }

  // a finding that is now part of another keeps its number, but has no row of its own
  const findings = numbered(TOWN.findings).filter((e) => !e.item.mergedInto).map((e) => findingRow(e, { TOWN, status, institutionsFor, sourceDate }))
  write(
    'findings',
    {
      town: slug,
      checked: TOWN.checked,
      note: `Each row is one finding with a public source and a date.${UNREAD} Read docs/CHARTER.md for how findings are written. Licence: see the repository.`,
      findings,
    },
    findings,
  )
  if (TOWN.certainty) { const rows = findings.filter((r) => r.certainty !== '').map((r) => certaintyRow(r, TOWN.recheck)); write('certainty', rows, rows, 1) }
  const all = TOWN.contractsAll // written by kit/contracts.mjs
  if (all) { const contracts = all.contracts.map(contractRow); write('contracts', { town: slug, body: all.body, source: all.source, fetched: all.fetched, note: all.note, contracts }, contracts) }
  console.log(`export ${slug}: ${findings.length} findings${all ? `, ${all.contracts.length} contracts` : ''}`)
})
await import('./area-facts.mjs')
