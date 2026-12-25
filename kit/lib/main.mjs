import { realpathSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

/** Whether this file is the one that was started, and not one that another file imports. Also right in a folder whose path has spaces or Cyrillic letters. */
export const isMain = (url) => !!process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === url
