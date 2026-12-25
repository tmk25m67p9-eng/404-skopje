#!/usr/bin/env node
/**
 * Makes a separate copy of this project for one municipality:
 *   node kit/create.mjs strumica https://strumica.gov.mk --mk="Струмица" --en="Strumica" --to ../404-strumica
 *
 * The copy holds the kit, Karpoš as the worked example, and a draft of the new town from its public website. It gets a git history of its
 * own that does not carry your name. --no-install leaves out the installing.
 */
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isPublic } from './lib/public-files.mjs'
import { nameOf } from './municipalities.mjs'

const EXAMPLE = 'karpos'

const args = process.argv.slice(2)
const [slug, site] = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--to')
const toIdx = args.indexOf('--to')
if (!slug) {
  console.log('Usage: node kit/create.mjs <municipality> <address> --mk="name" --en="name" --to <new folder>\n  e.g. strumica https://strumica.gov.mk --mk="Струмица" --en="Strumica" --to ../404-strumica')
  process.exit(1)
}

const kitRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
if (!/^[a-z][a-z-]*$/.test(slug)) {
  console.error(`"${slug}" cannot be used: write the short name in small Latin letters, such as strumica.`)
  process.exit(1)
}
if (existsSync(join(kitRoot, 'src', 'towns', slug, 'town.ts'))) {
  console.error(`"${slug}" is already in this project. To see it: npm run dev:town ${slug}`)
  process.exit(1)
}
if (toIdx >= 0 && !args[toIdx + 1]) {
  console.error('Say where the copy goes after --to, such as --to ../404-strumica')
  process.exit(1)
}
const target = toIdx >= 0 ? resolve(args[toIdx + 1]) : resolve(kitRoot, '..', `404-${slug}`)
if (target === kitRoot || target.startsWith(kitRoot + sep)) {
  console.error('Choose a folder outside this project.')
  process.exit(1)
}
if (existsSync(target) && readdirSync(target).length) {
  console.error(`${target} already exists and isn't empty.`)
  process.exit(1)
}

console.log(`Copying the kit to ${target} …`)
// where there is git, it says which files belong to the project; a downloaded folder is walked, without what was installed or built in it
const git = spawnSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { cwd: kitRoot, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
const walk = (dir) => readdirSync(join(kitRoot, dir), { withFileTypes: true }).flatMap((e) => {
  const path = dir ? `${dir}/${e.name}` : e.name
  return e.isDirectory() ? (/^(node_modules|dist.*|\.\w+)$/.test(path) ? [] : walk(path)) : [path]
})
for (const file of git.status === 0 && git.stdout ? git.stdout.split('\0') : walk('')) if (isPublic(file) && existsSync(join(kitRoot, file))) cpSync(join(kitRoot, file), join(target, file))
const edit = (path, change) => { const f = join(target, path); if (existsSync(f)) writeFileSync(f, change(readFileSync(f, 'utf8'))) }
const editJson = (path, change) => edit(path, (text) => JSON.stringify(change(JSON.parse(text)), null, 2) + '\n')
// the worked example's correction address belongs to the project it came from, not to the copy
edit(`src/towns/${EXAMPLE}/town.ts`, (text) => text.replace(/^\s*corrections: '[^']*',\n/m, ''))
// nor do the reading rules set aside for it: whoever makes the copy decides that anew
rmSync(join(target, `src/towns/${EXAMPLE}/reading.json`), { force: true })

// Karpoš stays as the worked example; the other places go, with everything the tools keep about them.
for (const dir of [join(target, 'src', 'towns'), join(target, 'public', 'towns')]) for (const t of existsSync(dir) ? readdirSync(dir) : []) if (t !== EXAMPLE) rmSync(join(dir, t), { recursive: true })
for (const f of readdirSync(join(target, 'kit', 'sites'))) if (!f.startsWith(EXAMPLE)) rmSync(join(target, 'kit', 'sites', f))
for (const f of readdirSync(join(target, 'public'))) if (/^og-.*\.png$/.test(f)) rmSync(join(target, 'public', f)) // the picture of the site this was copied from
editJson('kit/registry.json', (reg) => (reg[EXAMPLE] ? { [EXAMPLE]: reg[EXAMPLE] } : {}))

const run = (cmd, a) => {
  const r = spawnSync(cmd, a, { cwd: target, stdio: 'inherit', shell: process.platform === 'win32' })
  if (r.status !== 0) { console.error(`\n"${cmd} ${a.join(' ')}" failed.`); process.exit(r.status ?? 1) }
}
// the new copy is a site for one town: its list holds only that town
// the words and the correction address in it belong to the area this was copied from, not to the copy
const town = nameOf(slug, args) ?? { mk: slug, en: slug }
const area = {
  name: town, scope: { mk: `сајтовите на Општина ${town.mk}`, en: `the websites of the Municipality of ${town.en}` },
  notPartOf: { mk: `Не е дел од Општина ${town.mk} и не е политичка партија.`, en: `Not part of the Municipality of ${town.en}, and not a political party.` },
  choose: { mk: 'Изберете општина', en: 'Choose a municipality' },
}
writeFileSync(join(target, 'site.json'), JSON.stringify({ area, first: slug, places: [slug] }, null, 2) + '\n')
editJson('package.json', (pkg) => ({ ...pkg, name: `404-${slug}`, scripts: Object.fromEntries(Object.entries(pkg.scripts).filter(([, command]) => !/docs\/wiki|public-copy/.test(command))) }))
edit('package-lock.json', (text) => text.replaceAll('"name": "404-skopje"', `"name": "404-${slug}"`))
// what these say about who read the findings, and how many there are, is about the site this was copied from
for (const doc of ['README.md', 'docs/CHARTER.md']) edit(doc, (text) => text.replace(/<!-- this site only -->[\s\S]*?<!-- end -->\n\n?/g, ''))
// the readings behind the accessibility law block hold every place: only the worked example's stay
editJson('data/law-reading.json', (reading) => ({ ...reading, places: { [EXAMPLE]: reading.places[EXAMPLE] } }))
// what was counted over the places of this site names them; `npm run export` writes both anew for the copy
for (const [file, empty] of [['src/areaFacts.json', {}], ['src/sameProblem.json', { list: [], groups: [] }]]) editJson(file, () => empty)
// npm leaves .gitignore out of a package. Without it a first commit would take in node_modules and unredacted originals.
if (!existsSync(join(target, '.gitignore'))) cpSync(join(target, 'kit', 'gitignore.txt'), join(target, '.gitignore'))
// before anything that can fail: a first commit made by hand would publish the person's own name, e-mail address and time zone
run('node', ['scripts/anon-git.mjs', 'setup', '--quiet'])
if (!args.includes('--no-install')) {
  console.log('Installing …')
  run('npm', ['install', '--no-audit', '--no-fund'])
}
run('node', ['kit/new-town.mjs', slug, ...(site ? [site] : []), ...args.filter((a) => /^--(mk|en)=/.test(a) || a === '--force')])

console.log(`\nDone. Next:\n  cd ${target}\n  npm run dev:town ${slug}`)
// at the end, so that it is what stays on the screen
run('node', ['scripts/anon-git.mjs'])
