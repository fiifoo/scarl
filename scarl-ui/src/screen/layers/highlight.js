import { EXPLOSION_COLOR, HIGHLIGHT_COLOR } from '../const'
import { clearContext, createCanvas, createDraw } from '../utils'

export default area => {
    const canvas = createCanvas(area)
    const context = canvas.getContext('2d')

    const clear = () => clearContext(area, context)

    const update = (trajectory, blast) => {
        clear()

        blast.forEach(renderBlast)
        trajectory.forEach(renderTrajectory)
    }

    const draw = createDraw(context)
    const renderBlast = draw.fill(EXPLOSION_COLOR)
    const renderTrajectory = draw.fill(HIGHLIGHT_COLOR)

    return {
        canvas,
        update,
    }
}
