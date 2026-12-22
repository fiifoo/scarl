import * as types from './actionTypes'
import { sendCreateExistingGame, sendCreateNewGame } from './connectionActions'

export const createExistingGame = game => dispatch => {
    dispatch({
        type: types.CREATE_GAME,
    })
    sendCreateExistingGame(game)
}

export const createNewGame = () => (dispatch, getState) => {
    const {player, scenario} = getState().ui.create
    if (! player) {
        return
    }

    dispatch({
        type: types.CREATE_GAME,
    })
    sendCreateNewGame(player, scenario)
}

export const setNewGamePlayer = player => dispatch => {
    dispatch({
        type: types.SET_NEW_GAME_PLAYER,
        player,
    })
}

export const setNewGameScenario = scenario => dispatch => {
    dispatch({
        type: types.SET_NEW_GAME_SCENARIO,
        scenario,
    })
}
