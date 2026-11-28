import React, { Component, useEffect, useState } from 'react'
import { Routes, Route, BrowserRouter, useParams } from 'react-router-dom'

import { ApolloProvider } from '@apollo/client'

import BoardViewContainer from './views/Board'
import HomePageViewContainer from './views/Home'
import SupportViewContainer from './views/Support'
import PrivacyViewContainer from './views/Privacy'
import EmbeddableViewContainer from './views/Embeddable'
import CraftbaseLoader from './components/common/craftbaseLoader'

import routes from './routes'
import { createApolloClient } from './utils/apolloClient'
import { ensureSession } from './utils/auth'

import './App.css'

import './common.css'

const apolloClient = createApolloClient()

function AppInit({ children }: { children: React.ReactNode }) {
    const [ready, setReady] = useState(false)
    const [error, setError] = useState(false)

    useEffect(() => {
        ensureSession()
            .then(() => setReady(true))
            .catch(() => setError(true))
    }, [])

    if (error) {
        return (
            <div className="flex h-screen items-center justify-center p-6 text-center text-gray-700">
                Could not connect. Please refresh.
            </div>
        )
    }
    if (!ready) return <CraftbaseLoader />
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
