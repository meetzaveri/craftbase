import type { ReactElement } from 'react'

import binIcon from '../assets/bin.svg'

interface MobileDeleteButtonProps {
    onDelete: () => void
}

const MobileDeleteButton = ({
    onDelete,
}: MobileDeleteButtonProps): ReactElement => (
    <button
        title="Delete"
        aria-label="Delete selection"
        // Pitfall: taking focus blurs the selected SVG element, which clears
        // the selection (and dissolves a group) before the click lands.
        onMouseDown={(e): void => e.preventDefault()}
        onClick={onDelete}
        style={{
            position: 'fixed',
            bottom: '64px',
            right: '10px',
            zIndex: 20,
        }}
        className="w-10 h-10 rounded-lg flex items-center justify-center bg-reds-r400"
    >
        <img src={binIcon} className="w-5 h-5" alt="" />
    </button>
)

export default MobileDeleteButton
