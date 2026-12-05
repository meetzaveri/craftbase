import { matchPath } from 'react-router-dom'
import routes from '../routes'

/** A persisted board: `/board/:id`. */
export const isPersistedBoardPath = (pathname: string): boolean =>
    !!matchPath(routes.board, pathname)

/** A route that renders the board: `/` or `/board/:id`. */
export const isBoardPath = (pathname: string): boolean =>
    !!matchPath(routes.index, pathname) || isPersistedBoardPath(pathname)
