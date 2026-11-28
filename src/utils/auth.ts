import { AUTH_TOKEN_KEY, USER_ID_KEY } from '../constants/misc'
import { generateRandomUsernames } from './misc'
import { cbStorage } from './storage'

const AUTH_URL = import.meta.env.VITE_AUTH_ENDPOINT

type Session = { token: string; userId: string }
type Result = { ok: true; session: Session } | { ok: false; status: number }

export const getToken = (): string | null => cbStorage.getItem(AUTH_TOKEN_KEY)

function saveSession({ token, userId }: Session): void {
    cbStorage.setItem(AUTH_TOKEN_KEY, token)
    cbStorage.setItem(USER_ID_KEY, userId)
}

async function post(
    path: string,
    body: object,
    token?: string | null
): Promise<Result> {
    try {
        const res = await fetch(`${AUTH_URL}${path}`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json',
                ...(token ? { authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify(body),
        })
        if (!res.ok) return { ok: false, status: res.status }
        return { ok: true, session: (await res.json()) as Session }
    } catch {
        return { ok: false, status: 0 }
    }
}

const isTransient = (status: number): boolean => status === 0 || status >= 500

async function runSession(): Promise<string> {
    const token = getToken()
    const userId = cbStorage.getItem(USER_ID_KEY)

    // Refresh a stored token. On a transient failure keep using it.
    if (token) {
        const r = await post('/auth/session', {}, token)
        if (r.ok) {
            saveSession(r.session)
            return r.session.token
        }
        if (isTransient(r.status)) return token
        cbStorage.removeItem(AUTH_TOKEN_KEY)
    }

    // Users from before webhook auth have a userId but no token.
    if (userId) {
        const r = await post('/auth/session', { userId })
        if (r.ok) {
            saveSession(r.session)
            return r.session.token
        }
        if (isTransient(r.status)) throw new Error('Auth backend unavailable')
    }

    const r = await post('/auth/register', generateRandomUsernames())
    if (r.ok) {
        saveSession(r.session)
        return r.session.token
    }
    throw new Error('Could not create user')
}

let inflight: Promise<string> | null = null

/** One session request at a time; concurrent callers share it. */
export function ensureSession(): Promise<string> {
    if (!inflight) {
        inflight = runSession().finally(() => {
            inflight = null
        })
    }
    return inflight
}
