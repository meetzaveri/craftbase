import { useState } from 'react'
import type { ReactElement } from 'react'
import { useMediaQueryUtils } from '../constants/exportHooks'
import ShortcutsModal from './sidebar/shortcutsModal'
import HelpTriggerButton from './helpTriggerButton'

/**
 * Floating help button pinned to the bottom-right corner. Opens the keyboard
 * shortcuts modal. Hidden on mobile — there the same modal is reachable from the
 * hamburger menu drawer instead (see menuDrawer.tsx).
 */
const HelpButton = (): ReactElement | null => {
    const { isMobile } = useMediaQueryUtils()
    const [open, setOpen] = useState(false)

    if (isMobile) return null

    return (
        <>
            <HelpTriggerButton onClick={(): void => setOpen(true)} />

            <ShortcutsModal open={open} onClose={(): void => setOpen(false)} />
        </>
    )
}

export default HelpButton
