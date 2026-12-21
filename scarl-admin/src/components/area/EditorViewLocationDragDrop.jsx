import { Map } from 'immutable'
import React, { useEffect, useRef } from 'react'
import { useDrag, useDrop } from 'react-dnd'
import { getEmptyImage } from 'react-dnd-html5-backend'
import Location from '../../data/area/Location'
import LocationContent from '../../data/area/LocationContent'
import { calculateRectangle } from '../../data/area/Rectangle'
import EditorViewLocation from './EditorViewLocation.jsx'

const emptyContent = LocationContent()
const dragType = 'Location'

const backgroundColor = 'rgb(0, 255, 255, 0.25)'

const selectLocations = ({location, setEditorLocation}, item) => {
    const source = item.location
    const target = location
    const locations = calculateRectangle(source, target)

    setEditorLocation(location, locations)
}

const moveLocations = ({contents, editor, location, setContents, setEditorLocation}, item) => {
    const source = item.location
    const target = location
    const dx = target.x - source.x
    const dy = target.y - source.y
    const sources = editor.locations

    const sourceContents = Map(sources.toArray().map(l => [l, emptyContent]))
    const targetContents = Map(sources.toArray().map(source => {
        const sourceContent = contents.get(source, emptyContent)
        const target = Location({x: source.x + dx, y: source.y + dy})
        const targetContent = sources.contains(target) ? (
            sourceContent
        ) : (
            LocationContent.merge(sourceContent, contents.get(target, emptyContent))
        )

        return [target, targetContent]
    }))

    setContents(sourceContents.merge(targetContents))
    setEditorLocation(target, sources.map(source => Location({x: source.x + dx, y: source.y + dy})))
}

const EditorViewLocationDragDrop = props => {
    const element = useRef(null)

    // Drag and drop callbacks read the latest props, not the ones from when the hooks were set up.
    const current = useRef(props)
    current.current = props

    const [{isDragging}, drag, preview] = useDrag({
        type: dragType,
        item: () => {
            const {editor, location} = current.current

            return {
                location,
                size: {
                    width: element.current.offsetWidth,
                    height: element.current.offsetHeight,
                },
                select: !editor.locations.contains(location),
            }
        },
        collect: monitor => ({
            isDragging: monitor.isDragging(),
        }),
    })

    const [{isOver}, drop] = useDrop({
        accept: dragType,
        drop: item => {
            if (item.select) {
                selectLocations(current.current, item)
            } else {
                moveLocations(current.current, item)
            }
        },
        collect: monitor => ({
            isOver: monitor.isOver(),
        }),
    })

    useEffect(() => {
        preview(getEmptyImage())
    }, [preview])

    drag(drop(element))

    return (
        <td
            ref={element}
            style={{
                backgroundColor: isDragging || isOver ? backgroundColor : null,
            }}>
            <EditorViewLocation {...props} />
        </td>
    )
}

export default EditorViewLocationDragDrop
