import type { CSSProperties, ReactElement } from 'react'

// Shared by MenuDrawer (live) and BoardShell (boot placeholder) so the
// hamburger button sits at the same pixels in both.

export const MENU_ANCHOR_CLASS =
    'relative bg-card-bg border border-border-panel rounded-card'

export const MENU_ANCHOR_STYLE: CSSProperties = {
    position: 'fixed',
    top: '8px',
    left: '10px',
    zIndex: 10,
}

const HamburgerIcon = (): ReactElement => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <rect x="2" y="3.5" width="12" height="1.5" rx="0.75" fill="#8C7E6A" />
        <rect x="2" y="7.25" width="12" height="1.5" rx="0.75" fill="#8C7E6A" />
        <rect x="2" y="11" width="12" height="1.5" rx="0.75" fill="#8C7E6A" />
    </svg>
)

interface MenuButtonProps {
    active?: boolean
    onClick?: () => void
}

const MenuButton = ({
    active = false,
    onClick,
}: MenuButtonProps): ReactElement => (
    <div
        title="Menu"
        className={`
            w-10 h-10 flex items-center justify-center rounded cursor-pointer
            transition-all ease-in-out duration-200
            ${active ? 'bg-accent/50' : 'hover:bg-accent/50'}
        `}
        onClick={onClick}
    >
        <HamburgerIcon />
    </div>
)

export default MenuButton
