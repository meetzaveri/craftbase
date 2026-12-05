import {
    ApolloClient,
    InMemoryCache,
    HttpLink,
    Observable,
    from,
} from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { onError } from '@apollo/client/link/error'

import { ensureSession, getToken } from './auth'
import {
    AuthWebhookError,
    isWebhookFailure,
    reportWebhookFailure,
} from './authWebhookError'

const bearer = (): Record<string, string> => {
    const token = getToken()
    return token ? { authorization: `Bearer ${token}` } : {}
}

const hasStatus401 = (error: unknown): boolean =>
    typeof error === 'object' &&
    error !== null &&
    'statusCode' in error &&
    error.statusCode === 401

export function createApolloClient(): ApolloClient<object> {
    const httpLink = new HttpLink({
        uri: import.meta.env.VITE_GRAPHQL_ENDPOINT,
        headers: { 'content-type': 'application/json' },
    })

    const authLink = setContext((_operation, { headers }) => ({
        headers: { ...headers, ...bearer() },
    }))

    // A tab left open past the token's lifetime: refresh once, then retry.
    const retryOnAuthError = onError(
        ({ graphQLErrors, networkError, operation, forward }) => {
            // Fail the operation outright, so it rejects whatever errorPolicy
            // the caller set. A token refresh can't help here.
            if (isWebhookFailure(graphQLErrors)) {
                const error = new AuthWebhookError(operation.operationName)
                reportWebhookFailure(error)
                return new Observable((observer) => observer.error(error))
            }

            const authFailed =
                hasStatus401(networkError) ||
                graphQLErrors?.some(
                    (e) => e.extensions?.code === 'access-denied'
                )
            if (!authFailed || operation.getContext().authRetried) return

            return new Observable((observer) => {
                ensureSession()
                    .then(() => {
                        operation.setContext({ authRetried: true })
                        forward(operation).subscribe(observer)
                    })
                    .catch((err: unknown) => observer.error(err))
            })
        }
    )

    // Craftbase has no subscriptions, so there is no websocket link.
    // retry sits before authLink so the retried request reads the new token
    const link = from([retryOnAuthError, authLink, httpLink])

    return new ApolloClient({
        link,
        cache: new InMemoryCache(),
    })
}
