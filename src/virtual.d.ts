declare module 'virtual:same-problem' {
  const groups: import('./elsewhere').Same[][]
  export default groups
}
/** The list of places this build holds, written by scripts/site.mjs. */
declare module 'virtual:site' {
  export const AREA: import('./town/types').Area
  /** The slug listed first (a capital city's own administration, for example); the rest are sorted by name. */
  export const FIRST: string | null
  /** More than one place: there is a chooser and every address names its place. */
  export const MULTI: boolean
  /** What the home page of the list says about all places together; null where the build holds one town or another list. */
  export const FACTS: import('./town/types').AreaFacts | null
  export const PLACES: import('./town/types').Place[]
}
