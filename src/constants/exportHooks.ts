import { useSyncExternalStore } from 'react'
import { useMediaQuery } from 'react-responsive'
import { getEmbedWidth, subscribeEmbedWidth } from '../utils/embedRoot'

export interface MediaQueryFlags {
    isDesktop: boolean
    isTablet: boolean
    isMobile: boolean
    isLaptop: boolean
}

// Breakpoints (px, inclusive upper bounds), shared by the window media
// queries (app) and the board-width buckets (embed).
const MOBILE_MAX = 767
const TABLET_MAX = 1023
const LAPTOP_MAX = 1279
const DESKTOP_MAX = 1535

type WidthBucket = 'mobile' | 'tablet' | 'laptop' | 'desktop' | 'wide'

const bucketFor = (width: number): WidthBucket => {
    if (width <= MOBILE_MAX) return 'mobile'
    if (width <= TABLET_MAX) return 'tablet'
    if (width <= LAPTOP_MAX) return 'laptop'
    if (width <= DESKTOP_MAX) return 'desktop'
    return 'wide'
}

// The snapshot is the bucket, not the raw width, so a resize only re-renders
// consumers when it crosses a breakpoint.
const getEmbedBucket = (): WidthBucket | null => {
    const width = getEmbedWidth()
    return width === null ? null : bucketFor(width)
}

/**
 * Screen-size flags. In the app they follow the browser window. In the embed
 * they follow the board's own width, so a narrow board gets the compact
 * (mobile) chrome even in a wide desktop window.
 */
export const useMediaQueryUtils = (): MediaQueryFlags => {
    const embedBucket = useSyncExternalStore(
        subscribeEmbedWidth,
        getEmbedBucket,
        () => null
    )
    // Called unconditionally to keep hook order stable.
    const isDesktop = useMediaQuery({
        minWidth: LAPTOP_MAX + 1,
        maxWidth: DESKTOP_MAX,
    })
    const isLaptop = useMediaQuery({
        minWidth: TABLET_MAX + 1,
        maxWidth: LAPTOP_MAX,
    })
    const isTablet = useMediaQuery({
        minWidth: MOBILE_MAX + 1,
        maxWidth: TABLET_MAX,
    })
    const isMobile = useMediaQuery({ maxWidth: MOBILE_MAX })

    if (embedBucket !== null) {
        return {
            isDesktop: embedBucket === 'desktop',
            isTablet: embedBucket === 'tablet',
            isMobile: embedBucket === 'mobile',
            isLaptop: embedBucket === 'laptop',
        }
    }

    return { isDesktop, isTablet, isMobile, isLaptop }
}
