#!/usr/bin/env node
/**
 * The shared reading rules (polite.mjs) for tools not written in JavaScript:
 *   node kit/lib/polite-cli.mjs get <url>       prints the page's body; exit 2 if robots.txt does not allow it, 1 on any other failure
 *   node kit/lib/polite-cli.mjs allowed <url>   exit 0 if robots.txt allows the address, 2 if not
 *   node kit/lib/polite-cli.mjs captions <town> exit 0 if the town's reading.json allows captions against robots.txt, 2 if not
 *   node kit/lib/polite-cli.mjs ua              prints the user agent
 * Pacing holds within one run. A caller that starts one run per address waits between runs itself.
 */
import { UA, exceptionsOf, politeFetch, robotsOk } from './polite.mjs'

const [cmd, url] = process.argv.slice(2)
try {
  if (cmd === 'ua') process.stdout.write(UA)
  else if (cmd === 'allowed') process.exit((await robotsOk(url)) ? 0 : 2)
  else if (cmd === 'captions') process.exit(exceptionsOf(url).captionsDespiteRobots ? 0 : 2)
  else if (cmd === 'get') {
    const r = await politeFetch(url, { ms: 60000 })
    if (!r.ok) { console.error(`HTTP ${r.status} ${url}`); process.exit(1) }
    process.stdout.write(Buffer.from(await r.arrayBuffer()))
  } else { console.error('usage: polite-cli.mjs get|allowed <url> | captions <town> | ua'); process.exit(1) }
} catch (e) { console.error(String(e.message)); process.exit(e.robots ? 2 : 1) }
