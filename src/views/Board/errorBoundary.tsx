import React, { type ReactNode } from 'react'
import * as Sentry from '@sentry/react'
import { cbStorage } from '../../utils/storage'
import { USER_ID_KEY } from '../../constants/misc'
import { releaseBootGuard } from '../../utils/bootGuard'

interface Props {
    children?: ReactNode
}

interface State {
    hasError: boolean
}

class ErrorBoundaryBoardView extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError(_error: unknown): State {
        return { hasError: true }
    }

    override componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        // The canvas never became ready; lift the boot overlay so the error
        // message isn't hidden under the blur.
        releaseBootGuard()
        Sentry.captureException(error, {
            user: { id: cbStorage.getItem(USER_ID_KEY) ?? undefined },
            contexts: {
                board: {
                    boardId:
                        cbStorage.getItem(
                            'craftbase_background_board_id'
                        ) ?? undefined,
                },
            },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            extra: errorInfo as any,
        })
    }

    override render(): ReactNode {
        if (this.state.hasError) {
            return <h1>Couldn't load board view. Something went wrong</h1>
        }

        return this.props.children
    }
}

export default ErrorBoundaryBoardView
