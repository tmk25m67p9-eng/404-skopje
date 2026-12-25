// Registers the task file of a town: writes kit/tasks/<town>.registered.json with the file's SHA-256 hash and today's date.
//   npm run tasks:register karpos
// Commit that file BEFORE running any test. The commit date is public proof that the tasks (the questions, where the answers are, what counts as success)
// were fixed before the results existed. If the task file is changed afterwards, the hash no longer matches and `npm run tasks:register` refuses to
// overwrite the registration unless you add --replace (the old registration stays in git history, so a change is visible, never silent).
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const town = process.argv[2]
if (!town) { console.error('usage: npm run tasks:register <town>   (reads kit/tasks/<town>.json)'); process.exit(1) }
const file = `kit/tasks/${town}.json`
if (!existsSync(file)) { console.error(`no task file: ${file}`); process.exit(1) }
const bytes = readFileSync(file)
const doc = JSON.parse(bytes.toString('utf8'))
const hash = createHash('sha256').update(bytes).digest('hex')
const out = `kit/tasks/${town}.registered.json`
const today = new Date().toISOString().slice(0, 10)
if (existsSync(out)) {
  const old = JSON.parse(readFileSync(out, 'utf8'))
  if (old.sha256 === hash) { console.log(`already registered on ${old.registered} (same hash ${hash.slice(0, 12)}…). Nothing to do.`); process.exit(0) }
  if (!process.argv.includes('--replace')) {
    console.error(`${file} has changed since it was registered on ${old.registered}.\nThe registration is the proof that the tasks were fixed before the results; changing it afterwards must be visible.\nIf you really mean to register a new version, run again with --replace and say why in the commit message.`)
    process.exit(1)
  }
}
const registration = {
  town,
  file,
  sha256: hash,
  registered: today,
  tasks: doc.tasks.map((t) => t.id),
  note: 'Commit this file before testing. How to check: `shasum -a 256 ' + file + '` must print the hash above; `git log --follow ' + out + '` shows when it was first committed.',
}
writeFileSync(out, JSON.stringify(registration, null, 2) + '\n')
console.log(`registered ${doc.tasks.length} tasks for ${town} on ${today}\nsha256 ${hash}\nwrote ${out}. Commit it before any test.`)
