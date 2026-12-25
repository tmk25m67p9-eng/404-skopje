
/** The address of the letter writer with the request already filled in. `back` is the page it starts from: one that src/askedFrom.ts knows. */
export function askHref(question: string, back?: string, to?: string) {
  const q = new URLSearchParams({ q: question })
  if (to) q.set('to', to)
  if (back) q.set('back', back)
  return `#/prashaj?${q.toString()}`
}
