// Log of a game played in the browser, for studying the balance. Only on the dev server, which writes it to a file.
//
// Lines have the same fields as the log of tools/play.js, and also the message sent to the engine. The game can be
// played again from the seed and the messages, with the same version of the engine and the data.
// A loaded game continues from the last save, which may be a few actions before the previous line: see actions.

import { DEFAULT_SCENARIO } from '../game/scenarios'

const ENDPOINT = '/api/play-log'

const getFile = ({createdAt, scenario}) => {
    const time = createdAt.replace(/\..*$/, '').replace(/[-:]/g, '').replace('T', '-')

    return `${scenario || DEFAULT_SCENARIO}-${time}`
}

const getCommand = ({type, data}) => type === 'GameAction' ? data.action.type : type

export default game => {
    const file = getFile(game)

    let actions = game.actions || 0
    let started = false
    let area = null
    let player = {}
    let messages = []
    let deaths = undefined

    // Lines wait here until the server has written them, also if it is restarted while playing.
    let unsent = []
    let sending = null

    const send = async () => {
        while (unsent.length > 0) {
            const lines = unsent
            const response = await fetch(ENDPOINT, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({file, lines}),
            })
            if (! response.ok) {
                throw new Error(`Writing play log failed: ${response.status}`)
            }
            unsent = unsent.slice(lines.length)
        }
    }

    // Never fails, as the game must go on without the log.
    const flush = () => {
        sending = sending || send().catch(console.warn).then(() => {
            sending = null
        })

        return sending
    }

    const getHealth = () => {
        const max = player.creature.stats.health.max + (player.equipmentStats?.health.max || 0)

        return Math.round((max - player.creature.damage) * 10) / 10
    }

    const write = data => {
        unsent = [...unsent, {
            time: new Date().toISOString(),
            ...data,
            area,
            location: player.creature?.location,
            health: deaths ? 0 : player.creature && getHealth(),
            resources: player.creature?.resources,
            actions,
            messages,
            deaths,
        }]
        messages = []
        flush()
    }

    return {
        get actions() {
            return actions
        },

        flush,

        // Everything the engine sends.
        receive: json => JSON.parse(json).forEach(({type, data}) => {
            if (type === 'GameStart' || type === 'AreaChange') {
                area = data.area.id
            }
            if (type === 'GameUpdate') {
                player = {...player, ...data.player}
                if (started) {
                    actions++
                }
            }
            if (type === 'GameOver') {
                deaths = data.statistics.deaths
            }
            (data.events || []).forEach(event => {
                if (event.data.message) {
                    messages.push(event.data.message)
                }
            })
        }),

        start: () => {
            started = true
            write({
                command: game.save ? 'load' : 'new',
                scenario: game.scenario || DEFAULT_SCENARIO,
                seed: game.seed,
                player: game.player,
            })
        },

        // Everything the player does, after the engine has handled it.
        command: (message, error = undefined) => write({
            command: getCommand(message),
            message,
            error: error && String(error),
        }),
    }
}
