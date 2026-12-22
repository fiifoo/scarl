import React from 'react'
import Header from '../Header.jsx'
import { getScenarioName, scenarios } from '../../game/scenarios'
import { formatDateTime } from '../../utils/date'

const NewGame = ({player, scenario, createNewGame, setNewGamePlayer, setNewGameScenario}) => (
    <div className="text-center">
        <h4>New Game</h4>
        <form className="form-inline" onSubmit={createNewGame}>
            <div className="form-group">
                <label htmlFor="create-game-player">Player name:</label>
                <input
                    type="text"
                    id="create-game-player"
                    className="form-control"
                    value={player || ''}
                    onChange={event => setNewGamePlayer(event.target.value)}
                    autoFocus />
                <button
                    type="submit"
                    className="btn btn-default">
                    Create
                </button>
            </div>
            <div style={{marginTop: '1em'}}>
                {scenarios.map(({id, name}) => (
                    <label key={id} style={{margin: '0 0.7em', fontWeight: 'normal'}}>
                        <input
                            type="radio"
                            name="create-game-scenario"
                            checked={scenario === id}
                            onChange={() => setNewGameScenario(id)} />
                        {' '}{name}
                    </label>
                ))}
            </div>
        </form>
    </div>
)

const ExistingGames = ({games, createExistingGame}) => {

    const renderGame = game => (
        <tr key={game.id}>
            <td>
                {game.player}
                <div className="text-muted">{getScenarioName(game.scenario)}</div>
            </td>
            <td>{formatDateTime(game.createdAt)}</td>
            <td>{formatDateTime(game.lastPlayedAt)}</td>
            <td>
                <button
                    type="button"
                    className="btn btn-default"
                    disabled={game.running}
                    onClick={() => createExistingGame(game.id)}>
                    Load
                </button>
            </td>
            <td className="text-danger">{game.running && 'Running'}</td>
        </tr>
    )

    return (
        <div style={{marginTop: '3em'}}>
            <h4 className="text-center">Existing Games</h4>
            <table className="table">
                <thead>
                    <tr>
                        <th style={{width: '100%'}}>Name</th>
                        <th>Created</th>
                        <th>Last played</th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {games.map(renderGame)}
                </tbody>
            </table>
        </div>
    )
}

const ExistingGamesIf = props => (
    props.games.length > 0 ? (
        <ExistingGames {...props} />
    ) : (
        <div></div>
    )
)

const CreateGame = ({error, games, createExistingGame, ...newGame}) => (
    <div>
        <Header />
        <div style={{maxWidth: 500, marginLeft: 'auto', marginRight: 'auto'}}>
            <div className="panel panel-default">
                <div className="panel-body">
                    {error && <div className="alert alert-danger">Creating game failed.</div>}
                    <NewGame {...newGame} />
                    <ExistingGamesIf games={games} createExistingGame={createExistingGame} />
                </div>
            </div>
        </div>
    </div>
)

export default CreateGame
