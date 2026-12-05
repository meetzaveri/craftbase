import type { ReactElement } from 'react'
import { useLocation } from 'react-router-dom'

import BootGuard from '../../components/common/bootGuard'
import { isBoardPath, isPersistedBoardPath } from '../../utils/boardRoutes'

/**
 * BootGuard for the board routes. Rendered at App level, outside AppInit and
 * the board's Suspense, so it stays up across the swap from BoardShell to the
 * live board and only lifts once the canvas is ready.
 */
const BoardBootGuard = (): ReactElement | null => {
    const { pathname } = useLocation()
    if (!isBoardPath(pathname)) return null
    return (
        <BootGuard
            caption={
                isPersistedBoardPath(pathname)
                    ? 'loading your board'
                    : 'setting up your canvas...'
            }
        />
    )
}

export default BoardBootGuard
