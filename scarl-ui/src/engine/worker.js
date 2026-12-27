// Runs the Scala.js game engine off the main thread. Replaces the old Play server and its WebSocket.
//
// In:  {type: 'init', dataUrl, simulationsUrl} | {type: 'send', message} | {type: 'save'} | {type: 'close'}
// Out: {type: 'open'} | {type: 'messages', json} | {type: 'closed'} | {type: 'error', message}
//
// 'json' is the same JSON array of {type, data} messages the server used to send.

import { buildAssets, startGame } from 'scarl-engine'
import { DEFAULT_SCENARIO } from '../game/scenarios'
import { deleteGame, getGame, listGames, putGame } from './gameStore'
import createPlayLog from './playLog'

const LOCK_PREFIX = 'scarl-game-'

// Saving blocks the engine, so it waits for a pause in playing. Continuous play is saved at the max interval.
const SAVE_IDLE = 1000
const SAVE_MAX_INTERVAL = 10000

let assets = null
let session = null
let game = null
let releaseLock = null
let playLog = null // only on the dev server

let unsavedSince = null
let saveTimer = null
let areaChanged = false

const post = message => self.postMessage(message)

const emit = json => {
    if (json.includes('"type":"AreaChange"')) {
        areaChanged = true
    }
    if (playLog) {
        playLog.receive(json)
    }

    post({type: 'messages', json})
}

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
    playLog = null

    emitMessage('CreateGameFailed', {games: await gameList()})
}

const createGame = async ({type, data}) => {
    if (type === 'CreateNewGame') {
        const timestamp = now()
        game = {
            id: Date.now(),
            player: data.player,
            scenario: data.scenario,
            seed: crypto.getRandomValues(new Int32Array(1))[0],
            save: null,
            createdAt: timestamp,
            lastPlayedAt: timestamp,
        }
    } else if (type === 'CreateExistingGame') {
        game = await getGame(data.game)
    } else {
        return
    }

    releaseLock = game ? await acquireLock(game.id) : null
    if (! releaseLock) {
        return fail()
    }

    if (import.meta.env.DEV) {
        playLog = createPlayLog(game)
    }

    try {
        session = startGame(assets, game.save, game.scenario || DEFAULT_SCENARIO, emit, game.seed)
    } catch (error) {
        console.error(error)

        return fail()
    }

    if (playLog) {
        playLog.start()
    }

    await persist()
}

// A finished game is deleted.
const persist = async () => {
    clearTimeout(saveTimer)
    unsavedSince = null
    areaChanged = false

    if (session.ended) {
        await deleteGame(game.id)
    } else {
        game = {...game, save: session.save(), lastPlayedAt: now()}
        if (playLog) {
            game.actions = playLog.actions
        }
        await putGame(game)
    }
}

const persistUnsaved = async () => {
    if (unsavedSince !== null) {
        await persist()
    }
}

const persistLater = async () => {
    if (unsavedSince === null) {
        unsavedSince = Date.now()
    }

    if (session.ended || areaChanged || Date.now() - unsavedSince >= SAVE_MAX_INTERVAL) {
        await persist()
    } else {
        clearTimeout(saveTimer)
        saveTimer = setTimeout(() => enqueue(persistUnsaved), SAVE_IDLE)
    }
}

const play = message => {
    try {
        session.receive(JSON.stringify(message))
    } catch (error) {
        if (playLog) {
            playLog.command(message, error)
        }
        throw error
    }

    if (playLog) {
        playLog.command(message)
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
                play(message.message)
                await persistLater()
            }
            break
        }
        case 'save': {
            await persistUnsaved()
            break
        }
        case 'close': {
            await persistUnsaved()
            if (playLog) {
                await playLog.flush()
            }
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

const enqueue = task => {
    queue = queue.then(task).catch(async error => {
        console.error(error)
        // The engine is stopped after an error: keep the turns before it.
        await persistUnsaved().catch(console.error)
        post({type: 'error', message: String(error)})
    })
}

self.onmessage = event => {
    clearTimeout(saveTimer)
    enqueue(() => handle(event.data))
}
