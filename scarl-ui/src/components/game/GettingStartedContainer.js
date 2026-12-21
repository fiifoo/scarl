import { connect } from 'react-redux'
import { GETTING_STARTED } from '../../game/modes'
import GameView from './GameView.jsx'
import GettingStarted from './GettingStarted.jsx'

const GettingStartedContainer = connect(
    state => ({
        component: GettingStarted,
        visible: state.ui.game.mode === GETTING_STARTED,
    })
)(GameView)

export default GettingStartedContainer
