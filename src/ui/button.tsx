import type { ReactNode } from 'react'
import { NlButton } from './nl'

/** The site's button in its three weights. Used by the 404 site and by the prototype apps. */
export function Button({ children, onClick, variant = 'primary', type = 'button', disabled }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'subtle'; type?: 'button' | 'submit'; disabled?: boolean }) {
  return <NlButton variant={variant === 'primary' ? 'primary' : variant === 'secondary' ? 'outline' : 'ghost'} type={type} onClick={onClick} disabled={disabled}>{children}</NlButton>
}
