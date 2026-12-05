import { useMemo } from 'react'
import type { ReactElement } from 'react'

import { BoardContext } from './boardContext'
import ShapesToolbar from '../../components/sidebar/shapesToolbar'
import ThemeSwitcher from '../../components/sidebar/themeSwitcher'
import ZoomControls from '../../components/ZoomControls'
import MenuButton, {
    MENU_ANCHOR_CLASS,
    MENU_ANCHOR_STYLE,
} from '../../components/sidebar/menuButton'
import ShareTriggerButton from '../../components/sidebar/shareTriggerButton'
import HelpTriggerButton from '../../components/helpTriggerButton'
import {
    TOP_RIGHT_BAR_CLASS,
    SAVING_SLOT_CLASS,
    SHARE_SLOT_CLASS,
    SHARE_SLOT_STYLE,
} from '../../components/sidebar/topRightBar'
import { useMediaQueryUtils } from '../../constants/exportHooks'
import { DEFAULT_ERASER_SIZE } from '../../constants/misc'
import type { BoardContextValue } from '../../types/board'

const noop = (): void => {}

// Just the fields the shell's chrome reads, at their resting values. Nothing
// here is interactive: BootGuard blocks the pointer and `inert` blocks focus.
const createShellContext = (isPersisted: boolean): BoardContextValue =>
    ({
        // ShapesToolbar
        currentElement: 'pointer',
        setCurrentElementInBoard: noop,
        undoLastAction: noop,
        redoLastAction: noop,
        historyLog: [],
        bucketLog: [],
        geoObjectsEnabled: false,
        selectedComponent: null,
        applyProperty: noop,
        eraserSize: DEFAULT_ERASER_SIZE,
        setEraserSizeInBoard: noop,
        // Same rule as the board: images are local mode only.
        imagesEnabled: !isPersisted,
        // ZoomControls
        zuiInBoard: null,
        twoJSInstance: null,
    }) as unknown as BoardContextValue

// Spread so React 18 types accept the attribute; the DOM gets inert="".
const INERT = { inert: '' } as object

interface BoardShellProps {
    isPersisted: boolean
}

/**
 * Placeholder board shown while the session call and the board chunk load:
 * the empty canvas plus the menu button, shapes toolbar, theme switch, share,
 * zoom and help buttons at their final positions. It reuses the real toolbar,
 * theme switch and zoom components (against a stub context) so nothing jumps
 * when the live board replaces it. BootGuard sits on top and blocks clicks.
 */
const BoardShell = ({ isPersisted }: BoardShellProps): ReactElement => {
    const { isMobile } = useMediaQueryUtils()
    const context = useMemo(
        () => createShellContext(isPersisted),
        [isPersisted]
    )

    return (
        <BoardContext.Provider value={context}>
            <div {...INERT} aria-hidden="true">
                <div className="fixed inset-0 bg-canvas" />
                <div className={MENU_ANCHOR_CLASS} style={MENU_ANCHOR_STYLE}>
                    <MenuButton />
                </div>
                <ShapesToolbar addElement={noop} />
                {!isMobile && (
                    <div className={TOP_RIGHT_BAR_CLASS}>
                        <div className={SAVING_SLOT_CLASS} />
                        <ThemeSwitcher />
                        <div
                            className={SHARE_SLOT_CLASS}
                            style={SHARE_SLOT_STYLE}
                        >
                            <ShareTriggerButton />
                        </div>
                    </div>
                )}
                {!isMobile && <ZoomControls />}
                {!isMobile && <HelpTriggerButton />}
            </div>
        </BoardContext.Provider>
    )
}

export default BoardShell
