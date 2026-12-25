import { TOWN } from './town'
import type { CalloutRow } from './town/types'

/** The town's public documents that do not open, cannot be read or are late (src/towns/<town>/callouts.json). Undefined for a town that has no such list yet. */
export type Row = CalloutRow
export const CALLOUTS = TOWN.callouts
