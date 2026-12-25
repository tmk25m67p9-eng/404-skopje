import type { ReactNode } from 'react'
import { NlIcon } from '../ui/nl'

/**
 * What a reader loses by skipping it (docs/STYLE-GUIDE.md, section 5):
 *  note: they only know less. care: they are misled or act wrongly. stop: something is wrong or must not be used.
 */
type NoticeKind = 'note' | 'care' | 'stop'

/** The one notice of the site and the prototypes. The kind has no default, so it is always decided. */
export function Notice({ kind, title, children }: { kind: NoticeKind; title?: ReactNode; children?: ReactNode }) {
  return (
    <div className={`notice notice--${kind}`}>
      <NlIcon name={kind === 'note' ? 'info-circle' : 'exclamation-triangle'} size="lg" />
      <div className="notice__body">
        {title && <p><strong>{title}</strong></p>}
        {children}
      </div>
    </div>
  )
}
