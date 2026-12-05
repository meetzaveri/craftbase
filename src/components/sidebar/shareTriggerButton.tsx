import type { MouseEvent, ReactElement } from 'react'
import ShareIcon from '../../assets/share-android.svg?react'

// Shared by ShareLinkPopup (live) and BoardShell, which renders it invisible
// to reserve the share slot so the theme switch doesn't shift when the board
// mounts.

interface ShareTriggerButtonProps {
    onClick?: (e: MouseEvent) => void
}

const ShareTriggerButton = ({
    onClick,
}: ShareTriggerButtonProps): ReactElement => (
    <div
        className="px-1 py-1 border-border-panel border  flex items-center justify-center rounded-md bg-card-bg text-ink font-semibold cursor-pointer "
        onClick={onClick}
    >
        <div className="px-2 py-2 hover:bg-accent/50 rounded-md">
            <ShareIcon
                width={20}
                height={20}
                strokeWidth={1.5}
                stroke="currentColor"
            />
        </div>
    </div>
)

export default ShareTriggerButton
