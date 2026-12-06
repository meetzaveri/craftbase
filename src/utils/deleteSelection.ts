import { isCurvedPathType } from '../constants/misc'

export const DELETE_SELECTED_GROUP_EVENT = 'deleteSelectedGroup'

// Mirrors what the Delete key removes on desktop. Pencil is left out on
// purpose: strokes are removed with the eraser.
const DELETABLE_TYPES = new Set([
    'rectangle',
    'circle',
    'diamond',
    'image',
    'newText',
    'arrowLine',
    'line',
    'divider',
])

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getSelectedElement = (selectedComponent: unknown): any =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (selectedComponent as any)?.group?.data ?? null

export function canDeleteSelection(
    selectedComponent: unknown,
    selectedGroup: unknown
): boolean {
    if (selectedGroup) return true
    const type: string | undefined =
        getSelectedElement(selectedComponent)?.elementData?.componentType
    if (!type) return false
    return DELETABLE_TYPES.has(type) || isCurvedPathType(type)
}
