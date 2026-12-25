// Shows one place alone while you work on it, its unpublished draft included:  npm run dev:town strumica
// (It sets VITE_TOWN and VITE_UNREVIEWED here, because each kind of command window has its own way to set them.)
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'

const [slug, ...rest] = process.argv.slice(2)
if (!slug || !existsSync(`src/towns/${slug}/town.ts`)) { console.error(slug ? `No data for ${slug} in src/towns.` : 'Usage: npm run dev:town <place>'); process.exit(1) }
spawn(process.execPath, ['node_modules/vite/bin/vite.js', ...rest], { stdio: 'inherit', env: { ...process.env, VITE_TOWN: slug, VITE_UNREVIEWED: slug } }).on('exit', (code) => process.exit(code ?? 1))
