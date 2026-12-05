import type { CSSProperties } from 'react'

// Layout of the top-right controls (saving pill, theme switch, share).
// Shared by PrimarySidebar (live) and BoardShell (boot placeholder) so the
// theme switch sits at the same pixels in both.

export const TOP_RIGHT_BAR_CLASS =
    'absolute top-2 right-1rem flex items-center px-2 gap-1'

// The "Saving" pill is always in the layout (only its opacity toggles), so
// its width is part of where the theme switch lands.
export const SAVING_SLOT_CLASS = 'w-28 h-9 pr-2'

export const SHARE_SLOT_CLASS = 'relative '

export const SHARE_SLOT_STYLE: CSSProperties = { right: '-9px' }
