import type { GraphQLFormattedError } from 'graphql'

// Hasura answers HTTP 200 with this message when it can't reach the auth
// webhook (backend down, wrong HASURA_GRAPHQL_AUTH_HOOK). The user is not
// unauthorized: nobody could check, so it must never look like an empty result.
export const WEBHOOK_FAILED_MESSAGE = 'webhook authentication request failed'

export class AuthWebhookError extends Error {
    constructor(operationName: string) {
        super(
            `Hasura could not reach the auth webhook (operation: ${operationName || 'anonymous'})`
        )
        this.name = 'AuthWebhookError'
    }
}

export const isWebhookFailure = (
    errors: ReadonlyArray<GraphQLFormattedError> | undefined
): boolean => errors?.some((e) => e.message === WEBHOOK_FAILED_MESSAGE) ?? false

// Callers often swallow rejections (useQuery keeps them in `error`, some
// mutations end in `.catch(() => {})`), so the link reports the failure
// itself. reportError logs it as uncaught and fires window 'error', which
// Sentry picks up. While Hasura stays down every request fails, so cap it.
const REPORT_INTERVAL_MS = 60_000
let lastReportedAt = -Infinity

export function reportWebhookFailure(error: AuthWebhookError): void {
    const now = Date.now()
    if (now - lastReportedAt < REPORT_INTERVAL_MS) return
    lastReportedAt = now
    if (typeof globalThis.reportError === 'function') {
        globalThis.reportError(error)
    } else {
        setTimeout(() => {
            throw error
        })
    }
}

/** Test-only. */
export function resetWebhookFailureReports(): void {
    lastReportedAt = -Infinity
}
