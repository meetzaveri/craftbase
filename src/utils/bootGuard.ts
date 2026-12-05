// Boot guard state: is the board live enough to take clicks?
//
// While the app boots, a board shell (toolbar, menu, zoom, theme switch) is
// shown under a blur overlay so it can't be clicked. The overlay lifts once
// the canvas has mounted and the ZUI exists, which is the point where the
// real chrome's actions can actually do something.
//
// Module-level on purpose: the canvas mount effect (inside the lazy board
// chunk) and the overlay (in the entry chunk, outside the board's Suspense)
// must share it without a React tree in common.

type Listener = () => void

let released = false
const listeners = new Set<Listener>()

const emit = (): void => {
    listeners.forEach((listener) => listener())
}

/** The canvas is ready, or boot failed and an error screen must be usable. */
export const releaseBootGuard = (): void => {
    if (released) return
    released = true
    emit()
}

/** The canvas unmounted (StrictMode remount, board remount). */
export const raiseBootGuard = (): void => {
    if (!released) return
    released = false
    emit()
}

export const isBootGuardReleased = (): boolean => released

export const subscribeBootGuard = (listener: Listener): (() => void) => {
    listeners.add(listener)
    return (): void => {
        listeners.delete(listener)
    }
}
