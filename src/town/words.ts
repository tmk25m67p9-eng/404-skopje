import type { T } from '../i18n'

/**
 * Shared sentences say "the municipality". The City of Skopje is not one, so it needs "the City" ("градот", which also
 * changes the verb and adjective endings in Macedonian). A place with "kind": "city" in its card.json gets the second wording.
 *
 *   t(byBody({ mk: 'Општината склучила…', en: 'The municipality concluded…' }, { mk: 'Градот склучил…', en: 'The City concluded…' }))
 *
 * The choice is made when the text is read, not when the file is loaded, so it also works in lists written once per file.
 * This module imports nothing from the town, to stay out of import circles; openPlace() sets the kind.
 */
let city = false
export const setBodyKind = (kind?: 'city') => { city = kind === 'city' }
export const byBody = (municipality: T, forCity: T): T => ({
  get mk() { return (city ? forCity : municipality).mk },
  get en() { return (city ? forCity : municipality).en },
})
