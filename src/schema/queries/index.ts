import { gql } from '@apollo/client'
import type { TypedDocumentNode } from '@apollo/client'
import type {
    GetComponentTypesQuery,
    GetComponentTypesQueryVariables,
    GetComponentsForBoardQuery,
    GetComponentsForBoardQueryVariables,
    GetBoardComponentCountQuery,
    GetBoardComponentCountQueryVariables,
} from '../generated'

export const GET_COMPONENT_TYPES: TypedDocumentNode<
    GetComponentTypesQuery,
    GetComponentTypesQueryVariables
> = gql`
    query getComponentTypes {
        componentTypes: components_componentType {
            label
            metadata
            logo
            width
            height
            fill
            textColor
        }
    }
`

export const GET_COMPONENTS_FOR_BOARD_QUERY: TypedDocumentNode<
    GetComponentsForBoardQuery,
    GetComponentsForBoardQueryVariables
> = gql`
    query getComponentsForBoard($boardId: uuid = "") {
        components: components_component(
            where: { boardId: { _eq: $boardId } }
            order_by: { position: asc }
        ) {
            id
            componentType
            objectClass
            children
            metadata
            x
            x1
            x2
            y
            y1
            y2
            fill
            width
            height
            iconStroke
            stroke
            linewidth
            strokeType
            textColor
            opacity
            position
            tailShapeId
            tailEdge
            headShapeId
            headEdge
            tailPortIndex
            headPortIndex
        }
    }
`

export const GET_BOARD_COMPONENT_COUNT_QUERY: TypedDocumentNode<
    GetBoardComponentCountQuery,
    GetBoardComponentCountQueryVariables
> = gql`
    query getBoardComponentCount($boardId: uuid! = "") {
        components: components_component_aggregate(
            where: { boardId: { _eq: $boardId } }
        ) {
            aggregate {
                count
            }
        }
    }
`
