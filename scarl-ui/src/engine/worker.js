// Runs the Scala.js game engine off the main thread. Replaces the old Play server and its WebSocket.
//
// In:  {type: 'init', dataUrl, simulationsUrl} | {type: 'send', message} | {type: 'close'}
// Out: {type: 'open'} | {type: 'messages', json} | {type: 'closed'} | {type: 'error', message}
//
// 'json' is the same JSON array of {type, data} messages the server used to send.

import { buildAssets, startGame } from 'scarl-engine'
import { deleteGame, getGame, listGames, putGame } from './gameStore'

const LOCK_PREFIX = 'scarl-game-'

let assets = null
let session = null
let game = null
let releaseLock = null

const post = message => self.postMessage(message)

const emit = json => post({type: 'messages', json})

const emitMessage = (type, data) => emit(JSON.stringify([{type, data}]))

const now = () => new Date().toISOString()

// A game can be open in one tab at a time. Locks are released automatically when the worker is terminated, so a
// crashed tab never leaves a game stuck as running.
const acquireLock = id => new Promise(resolve => {
    navigator.locks.request(LOCK_PREFIX + id, {ifAvailable: true}, lock => {
        if (! lock) {
            resolve(null)
            return
        }

        return new Promise(release => resolve(release))
    })
})

const gameList = async () => {
    const [games, locks] = await Promise.all([listGames(), navigator.locks.query()])
    const held = new Set(locks.held.map(lock => lock.name))

    return games
        .map(({save, ...game}) => ({...game, running: held.has(LOCK_PREFIX + game.id)}))
        .sort((a, b) => a.id - b.id)
}

const fail = async () => {
    if (releaseLock) {
        releaseLock()
        releaseLock = null
    }
    game = null
    session = null

    emitMessage('CreateGameFailed', {games: await gameList()})
}

const createGame = async ({type, data}) => {
    if (type === 'CreateNewGame') {
        const timestamp = now()
        game = {id: Date.now(), player: data.player, save: null, createdAt: timestamp, lastPlayedAt: timestamp}
    } else if (type === 'CreateExistingGame') {
        game = await getGame(data.game)
    } else {
        return
    }

    releaseLock = game ? await acquireLock(game.id) : null
    if (! releaseLock) {
        return fail()
    }

    try {
        session = startGame(assets, game.save, emit)
    } catch (error) {
        console.error(error)

        return fail()
    }

    await persist()
}

// Saved after every message, so closing the tab never loses progress. A finished game is deleted.
const persist = async () => {
    if (session.ended) {
        await deleteGame(game.id)
    } else {
        game = {...game, save: session.save(), lastPlayedAt: now()}
        await putGame(game)
    }
}

const handle = async message => {
    switch (message.type) {
        case 'init': {
            const [data, simulations] = await Promise.all([
                fetch(message.dataUrl).then(response => response.text()),
                fetch(message.simulationsUrl).then(response => response.text()),
            ])
            assets = buildAssets(data, simulations)

            post({type: 'open'})
            emitMessage('Games', {games: await gameList()})
            break
        }
        case 'send': {
            if (session === null) {
                await createGame(message.message)
            } else {
                session.receive(JSON.stringify(message.message))
                await persist()
            }
            break
        }
        case 'close': {
            if (releaseLock) {
                releaseLock()
            }
            post({type: 'closed'})
            break
        }
    }
}

// Messages are handled strictly in order, also across the asynchronous saves.
let queue = Promise.resolve()

self.onmessage = event => {
    queue = queue.then(() => handle(event.data)).catch(error => {
        console.error(error)
        post({type: 'error', message: String(error)})
    })
}
