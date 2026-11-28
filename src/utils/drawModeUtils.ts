import {
    ARROW_DRAW_MODE_KEY,
    TEXT_DRAW_MODE_KEY,
    PENDING_SHAPE_TYPE_KEY,
    RUBBER_MODE_KEY,
    PAN_MODE_KEY,
} from '../constants/misc'
import { cbStorage } from './storage'

export function getArrowDrawMode(): string | null {
    return cbStorage.getItem(ARROW_DRAW_MODE_KEY)
}

export function getTextDrawMode(): string | null {
    return cbStorage.getItem(TEXT_DRAW_MODE_KEY)
}

export function getPendingShapeType(): string | null {
    return cbStorage.getItem(PENDING_SHAPE_TYPE_KEY)
}

export function isPanMode(): boolean {
    return cbStorage.getItem(PAN_MODE_KEY) === 'true'
}

// Returns true when the user is in normal select/pan mode (no draw tool active).
export function isSelectPanMode(isPencilMode: boolean): boolean {
    return (
        !isPencilMode &&
        getArrowDrawMode() !== 'true' &&
        getTextDrawMode() !== 'true' &&
        getPendingShapeType() === null &&
        cbStorage.getItem(RUBBER_MODE_KEY) !== 'true'
    )
}
