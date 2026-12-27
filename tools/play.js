// Plays the game in a terminal as text, without a browser. Made for AI to playtest with few tokens, but works for
// anyone. Shows only what the UI would show to the player.
//
// Usage (build the engine first: sbt web/fastLinkJS):
//   node tools/play.js <file> new [seed] [world]     Starts a new game, saved in the file.
//   node tools/play.js <file> "<command>; <command>"  Runs commands and shows the result.
//   node tools/play.js <file> help                    Lists commands.
//
// Rest of the commands are skipped when something needs attention: a new enemy, damage taken, new area and so on.
// Every command is written with its outcome to <file>.log (JSON lines).
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { distance, explosion, line, missileRoute } from '../scarl-ui/src/game/geometry.js'
import { getStanceDescriptions, isChangeStanceAllowed } from '../scarl-ui/src/game/stance.js'
import { readData } from './texts.js'

const HEAVY_DAMAGE = 20

const HELP = `
Moving      explore [anyway] [alone] | go x,y [anyway] | m <numpad directions, e.g. m 8 8 9> | wait [n] | rest (until energy is full)
            explore stops when enemies are in sight, unless told anyway, and when friends are left behind, unless told alone.
            It does not open secure doors. Both explore and go walk around traps you have detected. go x,y anyway does not.
            avoid <x,y> [radius]   Keeps explore and go away from a place. Without a place forgets them all.
Fighting    fight [min hp] [shoot|hit]   Shoots or hits the nearest enemy until none is in sight or hp is below the limit (50).
            Hits those next to you and shoots others. With shoot it shoots also those next to you, with hit it never shoots.
            shoot <id|x,y> [n] | hit <id> | stance (lists stances) | stance <aim|evasive|off>
            Losing ${HEAVY_DAMAGE} HP or more during a shoot, hit or missile skips the rest of the commands.
            missile <id|x,y> [near|anyway]   Refuses if something is in the way, you or a friend would be in the blast or a
            friend is close to the path. near accepts friends close to the path, anyway accepts everything.
            aim <id|x,y>   Shows where a missile would explode and who is there now.
Around      do (lists interactions) | do <n> | do <words of one, e.g. do hack tiger> | get (picks up everything here) | scrap (recycles everything here)
Talking     say <n> | bye
Items       inv | use <id|name> | heal (medkit) | equip <id> [slot] | unequip <id> | drop <id> | recycle <id...>
            craft (lists recipes) | craft <recipe id> [equip]
Knowing     look (shows the map) | map (whole area) | info <id or part of name> | me | scan (signals from the last scan)
`.trim()

const HOSTILE = 'Faction.Hostile'
const VIEW = {x: 24, y: 12}
const DIRECTIONS = {1: [-1, 1], 2: [0, 1], 3: [1, 1], 4: [-1, 0], 6: [1, 0], 7: [-1, -1], 8: [0, -1], 9: [1, -1]}
const ADJACENT = Object.values(DIRECTIONS)

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const engine = await import(pathToFileURL(path.join(root, 'scarl-web/target/js/main.js')))

const [file, ...args] = process.argv.slice(2).flatMap((x, i) => i === 1 && x.startsWith('new ') ? x.split(/\s+/) : [x])
if (! file || ! args.length || args[0] === 'help') {
    console.log(HELP)
    process.exit()
}

// --- State ---------------------------------------------------------------------------------------------------------

const isNew = args[0] === 'new'
if (isNew && existsSync(file)) {
    throw Error(`${file} exists already.`)
}

const stored = isNew ? {
    seed: args[1] === undefined ? Math.floor(Math.random() * 2 ** 31) : Number(args[1]),
    world: args[2] || 'main',
    actions: 0,
    calls: 0,
    ended: false,
    choices: null,
} : JSON.parse(readFileSync(file, 'utf8'))

if (stored.ended) {
    console.log('Game over already.')
    process.exit()
}

stored.calls = (stored.calls || 0) + 1

let kinds, factions, recipes, area, dispositions
let player = {}
let signals = null
let cells = new Map() // 'x,y' => entities seen there
let messages = []
let areaChanged = false

const key = ({x, y}) => `${x},${y}`
const parseLocation = value => {
    if (! /^-?\d+,-?\d+$/.test(value)) {
        throw new Stop(`not a location: ${value}, should be x,y`)
    }
    const [x, y] = value.split(',').map(Number)

    return {x, y}
}
const cell = location => cells.get(key(location))

const setArea = data => {
    area = data
    // Remembered locations have only ids of kinds. Entities are added when seen.
    cells = new Map(data.map.map(([location, x]) => [key(location), {
        remembered: true,
        creatures: [],
        items: (x.items || []).map(kind => ({kind})),
        terrain: x.terrain && {kind: x.terrain},
        wall: x.wall && {kind: x.wall},
    }]))
}

const receive = json => JSON.parse(json).forEach(({type, data}) => {
    if (type === 'GameStart') {
        kinds = Object.fromEntries(Object.entries(data.kinds).map(([k, x]) => [k, new Map(x)]))
        factions = new Map(data.factions.map(x => [x.id, new Map(x.dispositions)]))
        recipes = new Map(data.recipes.map(x => [x.id, x]))
        setArea(data.area)
    }
    if (type === 'AreaChange') {
        setArea(data.area)
        areaChanged = true
        messages.push(`Arrived to ${area.id}.`)
    }
    if (type === 'GameUpdate') {
        data.fov.delta.forEach(([location, x]) => cells.set(key(location), x))
        data.fov.shouldHide.forEach(location => {
            const x = cell(location)
            if (x) {
                x.creatures = []
            }
        })
        player = {...player, conversation: undefined, ...data.player}
        if (data.factionInfo) {
            dispositions = new Map(data.factionInfo.dispositions.map(([id, x]) => [id, new Map(x)]))
        }
    }
    if (type === 'SignalMap') {
        signals = data.signals
    }
    if (type === 'GameOver') {
        messages.push(`GAME OVER. Deaths: ${data.statistics.deaths.map(x => x.join(' ')).join(', ')}`)
    }
    (data.events || []).forEach(event => {
        const {message, choices, source} = event.data
        if (message) {
            messages.push(message)
        }
        if (event.type === 'CommunicationEvent' && choices.length) {
            stored.choices = {source, choices}
        }
    })
})

const assets = engine.buildAssets(
    JSON.stringify(readData()),
    readFileSync(path.join(root, 'data/simulations.json'), 'utf8')
)
const session = engine.startGame(assets, stored.save, stored.world, receive, stored.seed)

if (stored.area === area.id) {
    const visible = cells
    cells = new Map(stored.cells)
    visible.forEach((x, k) => {
        if (! x.remembered || ! cells.has(k)) {
            cells.set(k, x)
        }
    })
}
if (! isNew) {
    messages = []
}

// --- Rules (same as in scarl-ui/src/game) ----------------------------------------------------------------------------

const me = () => player.creature
const total = (...keys) => keys.reduce((x, k) => x?.[k], me().stats) + (keys.reduce((x, k) => x?.[k], player.equipmentStats) || 0)
const maxHealth = () => total('health', 'max')
const health = () => Math.round((maxHealth() - me().damage) * 10) / 10

const isHostile = creature => {
    const own = me().faction

    return (dispositions?.get(own)?.get(creature.faction) ?? factions.get(own)?.get(creature.faction)) === HOSTILE
}

const creatures = () => [...cells.values()].flatMap(x => x.creatures)
    .filter(x => x.id !== me().id)
    .sort((a, b) => distance(me().location, a.location) - distance(me().location, b.location))

const enemies = () => creatures().filter(x => isHostile(x) && ! x.missile)

const kindOf = (type, entity) => kinds[type].get(entity.kind)

const isLocked = entity => {
    const keys = (player.keys || []).map(x => JSON.stringify(x))
    const check = lock => ! lock.key || ! keys.includes(JSON.stringify(lock.key)) || (lock.sub && check(lock.sub))

    return entity.locked && check(entity.locked)
}

// What is in the way of a shot, as the aiming trajectory of the UI shows it.
const isObstacle = location => {
    const x = cell(location)

    return x && (x.wall || x.creatures.length || x.items.some(item => item.door && ! item.door.open))
}

const getObstacle = (target, route = line) => route(me().location, target).slice(1, -1).find(isObstacle)

const hasClearShot = target => getObstacle(target) === undefined

const describeObstacle = location => {
    const [creature] = cell(location).creatures

    return `${creature ? kindOf('creatures', creature).name : 'obstacle'} at ${key(location)} is in the way`
}

const checkShot = (target, route = line) => {
    const obstacle = getObstacle(target, route)
    if (obstacle) {
        throw new Stop(describeObstacle(obstacle))
    }
}

const getMissile = () => [
    ...me().stats.launcher.missiles,
    ...player.equipmentStats.launcher.missiles,
][0]

const isSmart = missile => !! kinds.creatures.get(missile).traits.missile?.guidance

const getMissileObstacle = (target, missile) => getObstacle(target, isSmart(missile) ? line : missileRoute)

const getHardness = location => {
    const x = cell(location)
    const door = x?.items.find(item => item.door && ! item.door.open)

    if (x?.wall) {
        return kindOf('walls', x.wall).hardness ?? null
    } else if (door) {
        return door.door.hardness ?? null
    }
}

// Same as the UI shows when aiming. A missile explodes just before what it hits.
const getBlast = (target, missile) => {
    const range = total('launcher', 'range')
    const from = me().location
    const straight = line(from, target).slice(0, range + 1)
    const route = isSmart(missile) ? straight : missileRoute(from, straight[straight.length - 1])
    const hit = route.findIndex((x, i) => i > 0 && isObstacle(x))
    const last = hit === -1 ? route.length - 1 : hit - 1
    const center = route[last]
    const path = route.slice(1, last + 1)
    const own = kinds.creatures.get(missile).stats.explosive
    const locations = explosion(center, {
        radius: own.radius + total('explosive', 'radius'),
        blast: own.blast + total('explosive', 'blast'),
    }, getHardness).map(key)

    return {
        center,
        self: locations.includes(key(from)),
        creatures: creatures().filter(x => locations.includes(key(x.location))),
        // Could step to the path and set the missile off early.
        near: friends().filter(x => (
            ! locations.includes(key(x.location)) && path.some(l => distance(l, x.location) <= 1)
        )),
    }
}

const canAfford = type => ['energy', 'materials'].every(x => total(type, 'consumption', x) <= me().resources[x])

const interactions = () => {
    const from = me().location
    const here = cell(from)
    const result = []
    const add = (label, action, data) => result.push({label, action, data})

    if (here.conduit !== undefined && here.conduit !== null) {
        add('Use stairs', 'EnterConduit', {conduit: here.conduit})
    }
    [[0, 0], ...ADJACENT].forEach(([dx, dy], index) => {
        const location = {x: from.x + dx, y: from.y + dy}
        const x = cell(location)
        if (! x || x.remembered) {
            return
        }
        const at = `(${key(location)})`

        x.items.forEach(item => {
            const name = `${kindOf('items', item).name} ${at}`
            if (item.usable && ! isLocked(item)) {
                add(`Use ${name}`, 'UseItem', {target: item.id})
            }
            if (isLocked(item)) {
                add(`Hack ${name}, security ${item.locked.security}`, 'HackItem', {target: item.id})
            }
            if (item.door && ! isLocked(item)) {
                add(`${item.door.open ? 'Close' : 'Open'} ${name}`, 'UseDoor', {target: item.id})
            }
            if (index === 0 && item.pickable) {
                add(`Pick up ${name}`, 'PickItem', {item: item.id})
            }
            if (index === 0 && item.recyclable) {
                add(`Recycle ${name}`, 'RecycleItem', {target: item.id})
            }
        })
        if (index > 0) {
            x.creatures.forEach(creature => {
                const name = `${kindOf('creatures', creature).name} ${at}`
                if (creature.usable && ! isLocked(creature)) {
                    add(`Use ${name}`, 'UseCreature', {target: creature.id})
                }
                if (isLocked(creature)) {
                    add(`Hack ${name}, security ${creature.locked.security}`, 'HackCreature', {target: creature.id})
                }
                add(`Talk to ${name}`, 'Communicate', {target: creature.id})
            })
        }
    })

    return result
}

// --- Actions ---------------------------------------------------------------------------------------------------------

class Stop extends Error {}

const snapshot = () => ({
    health: health(),
    enemies: new Set(enemies().map(x => x.id)),
    adjacent: new Set(enemies().filter(x => distance(x.location, me().location) === 1).map(x => x.id)),
    location: key(me().location),
})

const friends = () => creatures().filter(x => ! isHostile(x) && ! x.missile)

const send = (type, data = {}) => {
    areaChanged = false
    session.receive(JSON.stringify({type, data}))
    stored.actions++
    if (session.ended) {
        throw new Stop('dead')
    }
}
const act = (type, data = {}) => send('GameAction', {action: {type, data}})

// Something the player would react to.
const alarm = before => {
    const added = enemies().filter(x => ! before.enemies.has(x.id))

    if (areaChanged) {
        return 'new area'
    } else if (added.length) {
        return `new enemy: ${added.map(x => `${kindOf('creatures', x).name} ${x.id}`).join(', ')}`
    } else if (enemies().some(x => distance(x.location, me().location) === 1 && ! before.adjacent.has(x.id))) {
        return 'enemy next to you'
    } else if (health() < before.health) {
        return `damage taken: ${before.health} -> ${health()}`
    } else if (player.conversation) {
        return 'conversation'
    }
}
const check = before => {
    const reason = alarm(before)
    if (reason) {
        throw new Stop(reason)
    }
}

// For attacks, which would stop all the time if any damage was enough.
const checkHeavyDamage = before => {
    if (before - health() >= HEAVY_DAMAGE) {
        throw new Stop(`heavy damage taken: ${before} -> ${health()}`)
    }
}

const repeat = (count, action) => {
    for (let i = 0; i < count; i++) {
        const before = snapshot()
        if (action(before) === false) {
            return
        }
        check(before)
    }
}

// Own path finding instead of the AutoMove of the engine: opens doors, waits for friends and avoids places.
const isBlocked = x => (
    x.wall
    || (x.terrain && ! x.terrain.kind)
    || x.terrain?.impassable
    || kinds.terrains.get(x.terrain?.kind)?.impassable
    || x.items.some(item => item.door && isLocked(item))
    || x.widgets?.length
    || x.creatures.some(creature => kindOf('creatures', creature).traits?.immobile)
)

// Engine sends hidden items only when the player has found them.
const getTrap = x => x.items.map(item => kindOf('items', item)).find(kind => kind.trap && ! kind.door)

// Behind these is often a guarded room.
const isClosedSecureDoor = x => x.items.some(item => item.door && ! item.door.open && kindOf('items', item).locked)

const describeBlock = x => {
    const [creature] = x.creatures
    const door = x.items.find(item => item.door && isLocked(item))
    if (x.wall) {
        return 'a wall'
    } else if (door) {
        return `locked: ${kindOf('items', door).name}`
    } else if (creature) {
        return `taken by ${kindOf('creatures', creature).name}`
    }

    return 'not possible to enter'
}

const isAvoided = location => (stored.avoid || []).some(x => (
    x.area === area.id && distance(x, location) <= x.radius && distance(x, me().location) > x.radius
))

const neighbours = ({x, y}) => ADJACENT.map(([dx, dy]) => ({x: x + dx, y: y + dy}))

const isInside = ({x, y}) => x >= 0 && y >= 0 && x < area.width && y < area.height

const findPath = (isDestination, isPassable = () => true) => {
    const from = me().location
    const previous = new Map([[key(from), null]])
    const queue = [from]

    while (queue.length) {
        const location = queue.shift()
        if (location !== from && isDestination(location)) {
            const result = []
            for (let l = location; previous.get(key(l)); l = previous.get(key(l))) {
                result.unshift(l)
            }

            return result
        }
        neighbours(location).forEach(next => {
            const x = cell(next)
            if (x && ! previous.has(key(next)) && ! isBlocked(x) && isPassable(x) && ! isAvoided(next)) {
                previous.set(key(next), location)
                queue.push(next)
            }
        })
    }
}

const isUnexplored = location => neighbours(location).some(x => isInside(x) && ! cell(x))

// Returns null after arriving, otherwise what prevented it.
const walk = (isDestination, isPassable, onStep = () => {}) => {
    let waited = 0
    let arrived = false
    let problem = 'far away, repeat to continue'

    repeat(200, before => {
        const next = findPath(isDestination, isPassable)?.[0]
        if (! next) {
            problem = 'no known way'
            return false
        }
        const {creatures, items} = cell(next)
        if (waited > 3) {
            problem = creatures.length ? describeObstacle(next) : `can not move to ${key(next)}`
            return false
        }
        const door = items.find(x => x.door && ! x.door.open)

        if (door) {
            act('UseDoor', {target: door.id})
        } else if (creatures.length) {
            act('Displace', {target: creatures[0].id})
        } else {
            act('Move', {location: next})
        }
        arrived = isDestination(next) && key(me().location) === key(next)
        waited = key(me().location) === before.location ? waited + 1 : 0
        check(before)
        onStep()

        if (arrived) {
            return false
        }
    })

    return arrived ? null : problem
}

const findCreature = value => {
    const creature = creatures().find(x => x.id === Number(value))
    if (! creature) {
        throw new Stop(`no creature ${value} in sight`)
    }

    return creature
}
const findTarget = value => value.includes(',') ? parseLocation(value) : findCreature(value).location

const findItem = value => {
    const text = value.toLowerCase()
    const item = player.inventory.find(x => x.id === Number(value)) || player.inventory.find(x => (
        kindOf('items', x).name.toLowerCase().includes(text) || x.kind.includes(text)
    ))
    if (! item) {
        throw new Stop(`no item ${value}`)
    }

    return item
}

const shoot = location => {
    if (total('ranged', 'range') <= 0) {
        throw new Stop('no ranged weapon')
    }
    if (distance(me().location, location) > total('ranged', 'range')) {
        throw new Stop(`out of range, which is ${total('ranged', 'range')}`)
    }
    if (! canAfford('ranged')) {
        throw new Stop('not enough energy or materials to shoot')
    }
    checkShot(location)
    act('Shoot', {location})
}

const getSlots = item => {
    if (item.armor) {
        return [item.armor.slot]
    } else if (item.weapon) {
        return ['Equipment.MainHand', 'Equipment.OffHand']
    } else if (item.shield) {
        return ['Equipment.OffHand']
    } else if (item.rangedWeapon) {
        return ['Equipment.RangedSlot']
    } else if (item.launcher) {
        return ['Equipment.LauncherSlot']
    }

    throw new Stop('item can not be equipped')
}

const itemsHere = filter => cell(me().location).items.filter(filter)

const commands = {
    explore: (...options) => {
        if (! options.includes('anyway') && enemies().length) {
            throw new Stop('enemies in sight')
        }
        const isPassable = x => ! getTrap(x) && ! isClosedSecureDoor(x)
        let company = ! options.includes('alone') && friends().length > 0
        // One place at a time for a while, so that not every corner needs a new command.
        for (let i = 0; i < 15; i++) {
            const problem = walk(isUnexplored, isPassable, () => {
                if (company && ! friends().length) {
                    throw new Stop('friends are out of sight (explore alone goes on without them)')
                }
            })
            if (problem === 'no known way') {
                print(findPath(isUnexplored)
                    ? 'Nothing more to explore, except behind secure doors or traps.'
                    : 'Nothing more to explore.')
                print(`Seen in this area: ${renderItems(true)}`)
                return
            } else if (problem) {
                throw new Stop(problem)
            }
        }
    },
    go: (value = '', anyway) => {
        const target = key(parseLocation(value))
        const x = cell(parseLocation(value))
        const isDestination = location => key(location) === target
        if (key(me().location) === target) {
            return
        }
        if (! x) {
            throw new Stop(`${target} has not been seen`)
        }
        if (isBlocked(x)) {
            throw new Stop(`${target} is ${describeBlock(x)}`)
        }
        if (anyway !== 'anyway' && getTrap(x)) {
            throw new Stop(`${getTrap(x).name} at ${target}`)
        }
        const problem = walk(isDestination, anyway === 'anyway' ? undefined : x => ! getTrap(x))
        if (problem) {
            const trapped = problem === 'no known way' && findPath(isDestination)
            const avoiding = (stored.avoid || []).some(x => x.area === area.id)
            throw new Stop([
                `did not get to ${target}, at ${key(me().location)}: `,
                trapped ? `the only way is over a trap at ${key(trapped.find(x => getTrap(cell(x))))}` : problem,
                ! trapped && avoiding ? ' (some places are avoided)' : '',
            ].join(''))
        }
    },
    avoid: (value, radius = 3) => {
        stored.avoid = value ? [...(stored.avoid || []), {...parseLocation(value), radius: Number(radius), area: area.id}] : []
    },
    m: (...directions) => directions.forEach(direction => {
        if (! Object.hasOwn(DIRECTIONS, direction)) {
            throw new Stop(`no such direction: ${direction}`)
        }
        const [dx, dy] = DIRECTIONS[direction]
        const before = snapshot()
        const location = {x: me().location.x + dx, y: me().location.y + dy}
        const target = cell(location)
        const blocker = target?.creatures[0]
        if (target?.wall || target?.items.some(x => x.door && ! x.door.open)) {
            throw new Stop(`${key(location)} is blocked`)
        }
        if (blocker && ! isHostile(blocker)) {
            act('Displace', {target: blocker.id})
        } else if (blocker) {
            act('Attack', {target: blocker.id})
        } else {
            act('Move', {location})
        }
        check(before)
    }),
    wait: (count = 1) => repeat(Number(count), () => act('Pass')),
    rest: () => repeat(100, () => {
        if (enemies().length || me().resources.energy >= total('energy', 'max')) {
            return false
        }
        act('Pass')
    }),
    fight: (...options) => {
        const limit = Number(options.find(x => /^\d+$/.test(x)) ?? 50)
        const way = options.find(x => ['shoot', 'hit'].includes(x))
        let waited = 0
        for (let i = 0; i < 100; i++) {
            const known = new Set(enemies().map(x => x.id))
            const [nearest] = enemies()
            if (! nearest) {
                return
            }
            const before = health()
            const from = messages.length
            const range = total('ranged', 'range')
            const target = way === 'hit' ? undefined : enemies().find(x => (
                distance(me().location, x.location) <= range && hasClearShot(x.location)
            ))
            const canShoot = target && canAfford('ranged')
            const canHit = distance(me().location, nearest.location) === 1 && canAfford('melee')
            let waiting = null

            if (canHit && ! (way === 'shoot' && canShoot)) {
                act('Attack', {target: nearest.id})
            } else if (canShoot) {
                shoot(target.location)
            } else {
                const obstacle = getObstacle(nearest.location)
                waiting = target ? 'not enough energy or materials to shoot'
                    : way !== 'hit' && obstacle ? describeObstacle(obstacle)
                    : 'no enemy in reach'
                act('Pass')
            }
            waited = waiting ? waited + 1 : 0
            if (areaChanged || health() < limit) {
                throw new Stop(areaChanged ? 'new area' : `hp below ${limit}`)
            }
            const added = enemies().filter(x => ! known.has(x.id))
            if (added.length) {
                throw new Stop(`new enemy: ${added.map(x => `${kindOf('creatures', x).name} ${x.id}`).join(', ')}`)
            }
            const attacked = health() < before || messages.slice(from).some(x => x.startsWith('You evade'))
            if (waiting && (attacked || waited >= 5)) {
                throw new Stop(`${attacked ? 'attacked while waiting' : 'waited'}: ${waiting}`)
            }
        }
    },
    shoot: (target, count = 1) => {
        const before = health()
        for (let i = 0; i < Number(count); i++) {
            const location = target.includes(',') ? parseLocation(target) : (
                creatures().find(x => x.id === Number(target))?.location
            )
            if (! location) {
                return
            }
            shoot(location)
            checkHeavyDamage(before)
        }
    },
    aim: target => {
        const missile = getMissile()
        if (! missile) {
            throw new Stop('no launcher')
        }
        const location = findTarget(target)
        const obstacle = getMissileObstacle(location, missile)
        const {center, self, creatures, near} = getBlast(location, missile)
        const names = creatures => creatures.map(x => `${kindOf('creatures', x).name} ${x.id}`)
        print([
            obstacle ? `${describeObstacle(obstacle)}. ` : '',
            `Would explode at ${key(center)}. In the blast now: `,
            [...(self ? ['YOU'] : []), ...names(creatures)].join(', ') || 'nobody',
            near.length ? `. Friends close to the path: ${names(near).join(', ')}` : '',
        ].join(''))
    },
    missile: (target, accept) => {
        const missile = getMissile()
        if (! missile) {
            throw new Stop('no launcher')
        }
        if (! canAfford('launcher')) {
            throw new Stop('not enough energy or materials for a missile')
        }
        const location = findTarget(target)
        const obstacle = getMissileObstacle(location, missile)
        if (obstacle && accept !== 'anyway') {
            throw new Stop(describeObstacle(obstacle))
        }
        if (distance(me().location, location) > total('launcher', 'range')) {
            throw new Stop(`out of range, which is ${total('launcher', 'range')}`)
        }
        const blast = getBlast(location, missile)
        const friend = blast.creatures.find(x => ! isHostile(x))
        const [near] = blast.near
        if (accept !== 'anyway' && (blast.self || friend)) {
            throw new Stop(`${blast.self ? 'you' : kindOf('creatures', friend).name} would be in the blast`)
        }
        if (! ['near', 'anyway'].includes(accept) && near) {
            throw new Stop(`${kindOf('creatures', near).name} at ${key(near.location)} is close to the path`)
        }
        const before = health()
        act('ShootMissile', {location, missile})
        checkHeavyDamage(before)
    },
    hit: target => {
        const before = health()
        act('Attack', {target: findCreature(target).id})
        checkHeavyDamage(before)
    },
    stance: name => {
        const stances = [...me().stats.stances, ...(player.equipmentStats.stances || [])]
        if (name === undefined) {
            print([...stances.map(x => `${x.split('.')[1]}: ${getStanceDescriptions(x).join(', ')}`), 'Off'].join('\n'))
            return
        }
        const stance = name === 'off' ? null : stances.find(x => x.split('.')[1].toLowerCase() === name.toLowerCase())
        if (stance === undefined) {
            throw new Stop(`no stance ${name}`)
        }
        if (! isChangeStanceAllowed(me())) {
            throw new Stop('stance can not be changed yet')
        }
        act('ChangeStance', {stance})
    },

    do: (...words) => {
        const list = interactions()
        if (! words.length) {
            print(list.map((x, i) => `${i + 1}. ${x.label}`).join('\n') || 'Nothing to interact with.')
            return
        }
        const isNumber = /^\d+$/.test(words.join(' '))
        const matches = list.filter((x, i) => isNumber ? i + 1 === Number(words[0]) : (
            words.every(word => x.label.toLowerCase().includes(word.toLowerCase()))
        ))
        const [interaction] = matches
        if (! interaction) {
            throw new Stop('no such interaction')
        }
        if (matches.length > 1) {
            throw new Stop(`which one: ${matches.map(x => x.label).join('; ')}`)
        }
        const before = snapshot()
        act(interaction.action, interaction.data)
        check(before)
    },
    get: () => itemsHere(x => x.pickable).forEach(x => act('PickItem', {item: x.id})),
    scrap: () => itemsHere(x => x.recyclable).forEach(x => act('RecycleItem', {target: x.id})),

    say: number => {
        const {source, choices} = stored.choices || {}
        const choice = choices?.[Number(number) - 1]
        if (! choice) {
            throw new Stop('no such choice')
        }
        stored.choices = null
        act('Converse', {target: source, subject: choice.communication})
    },
    bye: () => {
        stored.choices = null
        act('EndConversation')
    },

    inv: () => {
        const equipped = new Map((player.equipments || []).map(([slot, id]) => [id, slot.split('.')[1]]))
        print(player.inventory.map(x => [
            `${x.id} ${kindOf('items', x).name}`,
            equipped.has(x.id) ? `[${equipped.get(x.id)}]` : '',
            itemStats(x),
        ].filter(x => x).join(' ')).join('\n'))
    },
    use: (...name) => act('UseItem', {target: findItem(name.join(' ')).id}),
    heal: () => act('UseItem', {target: findItem('medkit').id}),
    equip: (id, slot) => {
        const item = findItem(id)
        act('EquipItem', {item: item.id, slot: slot ? `Equipment.${slot}` : getSlots(item)[0]})
    },
    unequip: id => act('UnequipItem', {item: findItem(id).id}),
    drop: id => act('DropItem', {item: findItem(id).id}),
    recycle: (...ids) => ids.forEach(id => {
        const item = findItem(id)
        if (! item.recyclable) {
            throw new Stop(`${kindOf('items', item).name} can not be recycled`)
        }
        act('RecycleItem', {target: item.id})
    }),
    craft: (id, equip) => {
        if (id) {
            act('CraftItem', {recipe: id, equip: equip === 'equip'})
            return
        }
        print((player.playerRecipes || []).map(x => recipes.get(x)).map(({id, item, cost}) => {
            const missing = cost.items.filter(kind => ! player.inventory.some(x => x.kind === kind))

            return [
                `${id}: ${cost.components} components`,
                cost.items.length ? ` + ${cost.items.join(', ')}` : '',
                missing.length ? ' (items missing)' : '',
                ` = ${itemStats(kinds.items.get(item))}`,
            ].join('')
        }).join('\n'))
    },

    look: () => {},
    map: () => print(`${renderMap(true)}\n${renderItems(true)}`),
    // Only of what has been seen.
    info: (...words) => {
        const text = words.join(' ').toLowerCase()
        const found = new Map()
        const add = (type, entities) => entities.forEach(x => {
            const kind = kindOf(type, x)
            if (kind && (x.id === Number(text) || kind.name.toLowerCase().includes(text))) {
                found.set(kind.id, `${kind.name}: ${kind.description}`)
            }
        })
        add('items', player.inventory)
        cells.forEach(x => {
            add('creatures', x.creatures)
            add('items', x.items)
        })
        print([...found.values()].join('\n') || 'Nothing like that seen here.')
    },
    me: () => print(`Stats with equipment: ${formatStats(sumStats(me().stats, player.equipmentStats))}`),
    scan: () => print(signals ? signals.map(x => (
        `${x.kind} (${key(x.location)}) strength ${x.strength} radius ${x.radius}`
    )).join('\n') || 'No signals.' : 'Use a scanner first.'),
}

// --- Output ----------------------------------------------------------------------------------------------------------

const output = []
const print = text => output.push(text)

const sumStats = (a, b) => {
    if (typeof a === 'number' || typeof b === 'number') {
        return (a || 0) + (b || 0)
    } else if (Array.isArray(a) || Array.isArray(b)) {
        return [...(a || []), ...(b || [])]
    } else if ((a && typeof a === 'object') || (b && typeof b === 'object')) {
        return Object.fromEntries([...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])].map(k => (
            [k, sumStats(a?.[k], b?.[k])]
        )))
    }

    return a ?? b
}

// Only values which are not zero or empty.
const formatStats = (stats, prefix = '') => Object.entries(stats || {}).flatMap(([k, x]) => {
    const name = prefix ? `${prefix}.${k}` : k
    if (! x || (Array.isArray(x) && ! x.length)) {
        return []
    } else if (Array.isArray(x)) {
        return [`${name} ${x.map(y => typeof y === 'object' ? JSON.stringify(y) : y).join('/')}`]
    } else if (typeof x === 'object') {
        return [formatStats(x, name)].filter(x => x)
    }

    return [`${name} ${x}`]
}).join(', ')

const itemStats = item => {
    const equipment = item.weapon || item.rangedWeapon || item.launcher || item.shield || item.armor

    return [
        equipment ? formatStats(equipment.stats) : '',
        item.weapon?.twoHanded ? 'two-handed' : '',
        item.usable ? 'usable' : '',
    ].filter(x => x).join(', ')
}

const renderCell = x => {
    if (! x) {
        return ' '
    }
    const [creature] = x.creatures
    if (creature) {
        return kindOf('creatures', creature).display
    }
    // The last one is on top, same as in the UI.
    const item = x.items[x.items.length - 1]
    if (item) {
        return kindOf('items', item).display
    }
    if (x.widgets?.length) {
        return kindOf('widgets', x.widgets[0])?.display || '?'
    }
    if (x.wall) {
        return '#'
    }

    // Impassable terrain as the UI shows it, the rest is floor.
    const terrain = x.terrain && kinds.terrains.get(x.terrain.kind)
    if (terrain?.impassable) {
        return terrain.display
    }

    return x.terrain ? '.' : ' '
}

const renderMap = whole => {
    const {x, y} = me().location
    const known = [...cells.keys()].map(parseLocation).filter(l => (
        whole || (Math.abs(l.x - x) <= VIEW.x && Math.abs(l.y - y) <= VIEW.y)
    ))
    const left = Math.min(...known.map(l => l.x))
    const right = Math.max(...known.map(l => l.x))
    const top = Math.min(...known.map(l => l.y))
    const bottom = Math.max(...known.map(l => l.y))

    // Tens and ones of x.
    const columns = Array.from({length: right - left + 1}, (_, i) => left + i)
    const rows = [
        `    ${columns.map(x => x % 10 === 0 ? Math.floor(x / 10) % 10 : ' ').join('').trimEnd()}`,
        `    ${columns.map(x => x % 10).join('')}`,
    ]
    for (let row = top; row <= bottom; row++) {
        let line = ''
        for (let column = left; column <= right; column++) {
            line += renderCell(cell({x: column, y: row}))
        }
        rows.push(`${String(row).padStart(3)} ${line.trimEnd()}`)
    }

    return rows.join('\n')
}

const describeCreature = creature => {
    const damage = creature.damage / creature.stats.health.max
    const wounds = damage === 0 ? '' : damage < 0.25 ? 'slightly wounded' : damage < 0.75 ? 'wounded' : 'badly wounded'

    return [
        `${creature.id} ${kindOf('creatures', creature).display} ${kindOf('creatures', creature).name}`,
        `(${key(creature.location)}) dist ${distance(me().location, creature.location)}`,
        isHostile(creature) ? 'HOSTILE' : 'friendly',
        wounds,
        ...creature.conditions.concat(creature.stances).map(x => x.key.split('.')[1]),
    ].filter(x => x).join(' ')
}

const renderItems = whole => {
    const {x, y} = me().location
    const found = new Map()

    cells.forEach((content, k) => {
        const l = parseLocation(k)
        if (! whole && (Math.abs(l.x - x) > VIEW.x || Math.abs(l.y - y) > VIEW.y)) {
            return
        }
        content.items.forEach(item => {
            const kind = kindOf('items', item)
            const name = `${kind.display} ${kind.name}${isLocked(item) ? ' LOCKED' : ''}`
            found.set(name, [...(found.get(name) || []), k])
        })
    })

    return [...found].map(([name, places]) => (
        `${name} ${places.slice(0, 6).join(' ')}${places.length > 6 ? ` +${places.length - 6}` : ''}`
    )).join('; ')
}

const renderStatus = () => {
    const {resources, conditions, stances} = me()

    return [
        `HP ${health()}/${maxHealth()}`,
        `energy ${Math.round(resources.energy)}/${total('energy', 'max')}`,
        `materials ${Math.round(resources.materials)}`,
        `components ${Math.round(resources.components)}`,
        `at ${key(me().location)}`,
        area.id,
        `actions ${stored.actions}`,
        `calls ${stored.calls}`,
        ...conditions.concat(stances).map(x => x.key.split('.')[1]),
    ].join(' | ')
}

const renderMessages = () => {
    const grouped = messages.reduce((result, message) => {
        const last = result[result.length - 1]
        if (last?.message === message) {
            last.count++
        } else {
            result.push({message, count: 1})
        }

        return result
    }, [])

    return grouped.map(({message, count}) => count > 1 ? `${message} x${count}` : message).join('\n')
}

// --- Run -------------------------------------------------------------------------------------------------------------

const log = data => appendFileSync(`${file}.log`, JSON.stringify(data) + '\n')

let stopped = null

if (isNew) {
    mkdirSync(path.dirname(file), {recursive: true})
}

if (! isNew) {
    const list = args.join(' ').split(';').map(x => x.trim()).filter(x => x)

    for (const line of list) {
        const [name, ...parameters] = line.split(/\s+/)
        const from = messages.length
        try {
            if (! Object.hasOwn(commands, name)) {
                throw new Stop(`unknown command ${name}`)
            }
            commands[name](...parameters)
        } catch (error) {
            if (! (error instanceof Stop)) {
                throw error
            }
            stopped = error.message
        }
        log({
            command: line,
            area: area.id,
            health: session.ended ? 0 : health(),
            resources: me().resources,
            actions: stored.actions,
            stopped,
            messages: messages.slice(from),
        })
        if (stopped) {
            break
        }
    }
}

if (messages.length) {
    console.log(renderMessages())
}
if (stopped) {
    console.log(`STOPPED: ${stopped}`)
}
if (output.length) {
    console.log(output.join('\n'))
}
if (! session.ended) {
    console.log(renderStatus())
    console.log(renderMap(false))
    console.log(creatures().map(describeCreature).join('\n') || 'No creatures in sight.')
    console.log(renderItems())
    if (player.conversation && stored.choices) {
        console.log(stored.choices.choices.map((x, i) => `say ${i + 1}: ${x.description}`).join('\n'))
    }
}

writeFileSync(file, JSON.stringify({
    ...stored,
    ended: session.ended,
    area: area.id,
    cells: [...cells],
    save: session.ended ? undefined : session.save(),
}))
