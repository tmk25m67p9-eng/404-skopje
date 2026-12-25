import { useEffect, useState } from 'react'

/** Files already fetched: coming back to a page shows it at once. */
const seen = new Map<string, unknown>()

/** Fetches a static JSON file once. `null` while loading, `false` when it does not exist. */
export function useJson<T>(url: string): T | null | false {
  const [d, setD] = useState<T | null | false>(() => (seen.get(url) as T) ?? null)
  useEffect(() => {
    let live = true
    if (seen.has(url)) { setD(seen.get(url) as T); return }
    setD(null)
    fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))).then((j) => { seen.set(url, j); if (live) setD(j as T) }).catch(() => live && setD(false))
    return () => { live = false }
  }, [url])
  return d
}
