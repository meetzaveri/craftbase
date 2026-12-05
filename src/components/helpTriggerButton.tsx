import type { ReactElement } from 'react'
import HelpIcon from '../assets/help.svg?react'

// Shared by HelpButton (live) and BoardShell (boot placeholder). Kept apart
// from HelpButton so the shell doesn't pull in the shortcuts modal and its
// animation library.

interface HelpTriggerButtonProps {
    onClick?: () => void
}

const HelpTriggerButton = ({
    onClick,
}: HelpTriggerButtonProps): ReactElement => (
    <button
        type="button"
        title="Keyboard shortcuts"
        aria-label="Keyboard shortcuts"
        onClick={onClick}
        className="fixed bottom-5 right-5 z-10 w-9 h-9 flex items-center justify-center
            rounded-card bg-card-bg border border-border-panel text-ink-mid
            shadow-sm cursor-pointer transition-colors ease-in-out duration-200
            hover:bg-accent/30"
    >
        <HelpIcon
            className="w-5 h-5"
            stroke="currentColor"
            aria-hidden="true"
        />
    </button>
)

export default HelpTriggerButton
