// Ambient declarations for non-code assets and module shapes that aren't
// covered by their own packages.

/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

interface ImportMetaEnv {
    readonly VITE_GRAPHQL_ENDPOINT: string
    readonly VITE_WS_GRAPHQL_ENDPOINT: string
    readonly VITE_AUTH_ENDPOINT: string
    readonly VITE_SENTRY_DSN?: string
    readonly VITE_GRAPHQL_ERROR_POLICY?: string
    readonly MODE: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
