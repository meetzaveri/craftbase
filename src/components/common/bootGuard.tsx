import { useEffect, useState, useSyncExternalStore } from 'react'
import type { ReactElement } from 'react'
import { isBootGuardReleased, subscribeBootGuard } from '../../utils/bootGuard'
import './bootGuard.css'

// Keep in sync with the transition in bootGuard.css.
const BOOT_GUARD_FADE_MS = 150

interface BootGuardProps {
    caption?: string
}

/**
 * Blur overlay that sits over the board shell while the app boots, so the
 * placeholder chrome can't be clicked. Lifts when the canvas mount effect
 * calls releaseBootGuard(), fades out, then unmounts.
 */
const BootGuard = ({ caption }: BootGuardProps): ReactElement | null => {
    const released = useSyncExternalStore(
        subscribeBootGuard,
        isBootGuardReleased
    )
    const [gone, setGone] = useState(released)

    useEffect(() => {
        if (!released) {
            setGone(false)
            return
        }
        const timer = window.setTimeout(() => setGone(true), BOOT_GUARD_FADE_MS)
        return (): void => window.clearTimeout(timer)
    }, [released])

    if (gone) return null

    return (
        <div
            className={`cb-boot-guard${released ? ' is-releasing' : ''}`}
            role="status"
            aria-label="Loading Craftbase"
        >
            {caption && (
                <span className="cb-boot-guard-caption">{caption}</span>
            )}
        </div>
    )
}

export default BootGuard
