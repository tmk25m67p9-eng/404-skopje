// Runs a Python script with the project's own Python: the virtual environment made by `npm run setup` (.venv), else python3 / python on the PATH.
//   node scripts/py.mjs scripts/strip-metadata.py [args...]
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { isMain } from '../kit/lib/main.mjs'

export function pythonCommand() {
  for (const p of ['.venv/bin/python', '.venv/Scripts/python.exe']) if (existsSync(p)) return p
  for (const p of ['python3', 'python']) if (spawnSync(p, ['--version'], { stdio: 'ignore' }).status === 0) return p
  throw new Error('Python 3.9 or newer was not found. Install it from python.org, then run `npm run setup` again.')
}

if (isMain(import.meta.url)) {
  const r = spawnSync(pythonCommand(), process.argv.slice(2), { stdio: 'inherit' })
  process.exit(r.status ?? 1)
}
