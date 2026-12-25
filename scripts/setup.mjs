// One command that gets a fresh checkout ready:  npm run setup
//   1. npm install                                   (the site and the kit)
//   2. Playwright's own Chromium                     (for the usability measurements; about 100 MB, once)
//   3. a Python virtual environment in .venv         (Pillow and pypdf from requirements.txt; leaves your system Python alone)
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { pythonCommand } from './py.mjs'

const run = (cmd, args, label) => {
  console.log(`\n=== ${label}\n$ ${cmd} ${args.join(' ')}`)
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' })
  if (r.status !== 0) { console.error(`\nFailed at: ${label}`); process.exit(r.status ?? 1) }
}
const [major, minor] = process.versions.node.split('.').map(Number)
if (major < 22 || (major === 22 && minor < 12)) { console.error(`Node 22.12 or newer is needed (this is ${process.versions.node}).`); process.exit(1) }

run('npm', ['install'], '1/3 npm install')
run('npx', ['playwright', 'install', 'chromium'], '2/3 Playwright Chromium')
const sys = (() => {
  for (const p of ['python3', 'python']) if (spawnSync(p, ['--version'], { stdio: 'ignore' }).status === 0) return p
  console.error('Python 3.9 or newer was not found. Install it from python.org and run `npm run setup` again.')
  process.exit(1)
})()
if (!existsSync('.venv')) run(sys, ['-m', 'venv', '.venv'], '3/3 Python virtual environment')
run(pythonCommand(), ['-m', 'pip', 'install', '--quiet', '-r', 'requirements.txt'], '3/3 Python packages')
console.log('\nDone. Start with:  npm run dev   (http://localhost:4470)')

// whoever sets the project up is about to work in it: say this before their first commit, not after
const { warning } = await import('./anon-git.mjs')
console.log(warning())
