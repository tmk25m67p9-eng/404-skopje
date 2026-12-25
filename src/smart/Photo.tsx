import { useEffect, useRef, useState } from 'react'
import { townFile } from '../town'
import { useT } from '../i18n'
import type { TownPhoto } from '../town/types'

/** The licence's own page, from its short name; where the name is not a known one, the picture's page. */
function licenceUrl(name: string, page: string) {
  if (name === 'CC0') return 'https://creativecommons.org/publicdomain/zero/1.0/'
  const m = name.match(/^CC (BY(?:-SA)?) (\d\.\d)$/)
  return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/` : page
}

/**
 * The picture with its credit, as the licences ask: who, which licence (linked) and what was changed. Every file here was made
 * smaller; "cropped" is added when the frame it is shown in cuts some of it off.
 */
export function Photo({ photo, eager, onError }: { photo: TownPhoto; eager?: boolean; onError?: () => void }) {
  const t = useT()
  const file = (width: number) => townFile(`photos/${photo.id}-${width}.jpg`)
  const img = useRef<HTMLImageElement>(null)
  const [cut, setCut] = useState(false)
  const measure = () => { const i = img.current; if (i?.naturalHeight && i.clientHeight) setCut(Math.abs(i.naturalWidth / i.naturalHeight / (i.clientWidth / i.clientHeight) - 1) > 0.02) }
  // biome-ignore lint/correctness/useExhaustiveDependencies: measure() reads only the ref and a setter, so observing once is enough
  useEffect(() => {
    if (!img.current || !('ResizeObserver' in window)) return
    const o = new ResizeObserver(measure)
    o.observe(img.current)
    return () => o.disconnect()
  }, [])
  return (
    <>
      <img
        ref={img}
        onLoad={measure}
        onError={onError}
        src={file(1600)}
        srcSet={`${file(960)} 960w, ${file(1600)} 1600w`}
        sizes="(min-width: 76rem) 76rem, 100vw"
        alt=""
        loading={eager ? 'eager' : 'lazy'}
      />
      <div className="sm-credit">
        <a href={photo.page} target="_blank" rel="noreferrer">{t(photo.caption)}</a> · {photo.artist}, <a href={licenceUrl(photo.license, photo.page)} target="_blank" rel="noreferrer">{photo.license}</a> · {t(cut ? { mk: 'намалена и отсечена', en: 'resized and cropped' } : { mk: 'намалена', en: 'resized' })}
      </div>
    </>
  )
}
