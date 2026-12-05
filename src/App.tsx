import React, { Component, useEffect, useState } from 'react'
import {
    Routes,
    Route,
    BrowserRouter,
    useLocation,
    useParams,
} from 'react-router-dom'

import { ApolloProvider } from '@apollo/client'

import BoardViewContainer, { preloadBoardPage } from './views/Board'
import BoardShell from './views/Board/boardShell'
import BoardBootGuard from './views/Board/boardBootGuard'
import HomePageViewContainer from './views/Home'
import SupportViewContainer from './views/Support'
import PrivacyViewContainer from './views/Privacy'
import EmbeddableViewContainer from './views/Embeddable'
import CraftbaseLoader from './components/common/craftbaseLoader'

import routes from './routes'
import { createApolloClient } from './utils/apolloClient'
import { ensureSession } from './utils/auth'
import { releaseBootGuard } from './utils/bootGuard'
import { isBoardPath, isPersistedBoardPath } from './utils/boardRoutes'

import './App.css'

import './common.css'

const apolloClient = createApolloClient()

// Fetch the board chunk alongside the session call, not after it.
if (isBoardPath(window.location.pathname)) preloadBoardPage()

function AppInit({ children }: { children: React.ReactNode }) {
    const [ready, setReady] = useState(false)
    const [error, setError] = useState(false)
    const { pathname } = useLocation()

    useEffect(() => {
        ensureSession()
            .then(() => setReady(true))
            .catch(() => {
                // The error message must stay readable, not blurred.
                releaseBootGuard()
                setError(true)
            })
    }, [])

    if (error) {
        return (
            <div className="flex h-screen items-center justify-center p-6 text-center text-gray-700">
                Could not connect. Please refresh.
            </div>
        )
    }
    if (!ready) {
        return isBoardPath(pathname) ? (
            <BoardShell isPersisted={isPersistedBoardPath(pathname)} />
        ) : (
            <CraftbaseLoader />
        )
    }
    return <>{children}</>
}

// Board no longer reads the router itself (so the npm embed needs no Router);
// the app route hands the `/board/:id` param in as a prop.
function PersistedBoardRoute() {
    const { id } = useParams()
    return <BoardViewContainer boardId={id} />
}

class App extends Component {
    constructor(props: object) {
        super(props)
    }

    override render() {
        return (
            <BrowserRouter>
                <ApolloProvider client={apolloClient}>
                    <BoardBootGuard />
                    <AppInit>
                        <div className="App ">
                            <Routes>
                                <Route
                                    path={routes.index}
                                    element={
                                        <BoardViewContainer welcomeSketch />
                                    }
                                />
                                <Route
                                    path={routes.board}
                                    element={<PersistedBoardRoute />}
                                />
                                <Route
                                    path={routes.marketing}
                                    element={<HomePageViewContainer />}
                                />
                                <Route
                                    path={routes.support}
                                    element={<SupportViewContainer />}
                                />
                                <Route
                                    path={routes.privacy}
                                    element={<PrivacyViewContainer />}
                                />
                                <Route
                                    path={routes.embeddable}
                                    element={<EmbeddableViewContainer />}
                                />
                            </Routes>
                        </div>
                    </AppInit>
                </ApolloProvider>
            </BrowserRouter>
        )
    }
}

export default App
