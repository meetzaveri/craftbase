import { afterEach, describe, expect, it, vi } from 'vitest'
import { gql } from '@apollo/client'
import type { ApolloError } from '@apollo/client'

import { createApolloClient } from './apolloClient'
import {
    AuthWebhookError,
    WEBHOOK_FAILED_MESSAGE,
    resetWebhookFailureReports,
} from './authWebhookError'

const QUERY = gql`
    query probe {
        boards {
            id
        }
    }
`

const respondWith = (body: object): void => {
    vi.stubGlobal(
        'fetch',
        vi.fn(
            async () =>
                new Response(JSON.stringify(body), {
                    status: 200,
                    headers: { 'content-type': 'application/json' },
                })
        )
    )
}

describe('createApolloClient', () => {
    afterEach(() => {
        vi.unstubAllGlobals()
        resetWebhookFailureReports()
    })

    it('rejects with AuthWebhookError when Hasura cannot reach the webhook', async () => {
        respondWith({
            errors: [
                {
                    message: WEBHOOK_FAILED_MESSAGE,
                    extensions: { path: '$', code: 'unexpected' },
                },
            ],
        })
        vi.stubGlobal('reportError', vi.fn())
        const client = createApolloClient()

        const error = (await client
            .query({
                query: QUERY,
                errorPolicy: 'all',
                fetchPolicy: 'network-only',
            })
            .then(
                () => null,
                (e: unknown) => e
            )) as ApolloError | null

        expect(error?.networkError).toBeInstanceOf(AuthWebhookError)
        expect(error?.networkError?.message).toContain('probe')
    })

    it('reports the failure as uncaught once, even when callers swallow it', async () => {
        respondWith({
            errors: [{ message: WEBHOOK_FAILED_MESSAGE, extensions: {} }],
        })
        const reportError = vi.fn()
        vi.stubGlobal('reportError', reportError)
        const client = createApolloClient()
        const run = (): Promise<unknown> =>
            client
                .query({ query: QUERY, fetchPolicy: 'network-only' })
                .catch(() => {})

        await run()
        await run()

        expect(reportError).toHaveBeenCalledTimes(1)
        expect(reportError.mock.calls[0]?.[0]).toBeInstanceOf(AuthWebhookError)
    })

    it('leaves other GraphQL errors to the errorPolicy', async () => {
        respondWith({
            errors: [{ message: 'field not found', extensions: {} }],
        })
        const client = createApolloClient()

        const result = await client.query({
            query: QUERY,
            errorPolicy: 'all',
            fetchPolicy: 'network-only',
        })

        expect(result.errors?.[0]?.message).toBe('field not found')
    })
})
