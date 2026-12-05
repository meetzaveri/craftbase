import React, { Suspense } from 'react'
import { useQuery } from '@apollo/client'

import ErrorBoundary from './errorBoundary'
import CraftbaseLoader from '../../components/common/craftbaseLoader'
import BoardShell from './boardShell'
import { GET_COMPONENTS_FOR_BOARD_QUERY } from '../../schema/queries'
import './index.css'
import type { BoardProps } from '../../types/board'

const loadBoardPage = () => import('./board')
const BoardViewPage = React.lazy(loadBoardPage)

/**
 * Start downloading the board chunk now instead of when BoardViewContainer
 * first renders. App calls this at startup on board routes, so the chunk loads
 * in parallel with the session call. React.lazy reuses the same import, and a
 * failure resurfaces there (vite:preloadError), so swallow it here.
 */
export const preloadBoardPage = (): void => {
    loadBoardPage().catch(() => {})
}

// Loading gate lives here, NOT inside BoardViewPage. BoardViewPage runs
// hundreds of hooks; an early `return <Spinner/>` mid-component (gated on the
// persisted-board query's `loading`) truncated its hook list on the first
// render and restored it on the next, throwing "Rendered more hooks than
// during the previous render". Deciding loading in this parent keeps
// BoardViewPage's hook order invariant. BoardViewPage's own copy of this
// query (same vars, cache-first) then resolves from cache instantly.
const BoardViewContainer: React.FC<BoardProps> = (props) => {
    const boardIdFromUrl = props.boardId
    const isPersisted = !!boardIdFromUrl

    const { loading } = useQuery(GET_COMPONENTS_FOR_BOARD_QUERY, {
        variables: { boardId: boardIdFromUrl ?? '' },
        fetchPolicy: 'cache-first',
        skip: !isPersisted,
    })

    // The app shows the board shell (under BootGuard) while loading. The embed
    // keeps the plain loader: BootGuard is app-only, and the shell's fixed
    // chrome isn't laid out for the embed root.
    const placeholder = props.features?.embedded ? (
        <CraftbaseLoader />
    ) : (
        <BoardShell isPersisted={isPersisted} />
    )

    return (
        <Suspense fallback={placeholder}>
            <ErrorBoundary>
                {isPersisted && loading ? (
                    props.features?.embedded ? (
                        <CraftbaseLoader caption="loading your board" />
                    ) : (
                        placeholder
                    )
                ) : (
                    <BoardViewPage {...props} />
                )}
            </ErrorBoundary>
        </Suspense>
    )
}

export default BoardViewContainer
