// User visible texts of the game data live in data/texts.json, each flagged with its author. data/data.json has only
// references to them ("text:<key>"). Frontends get the data with texts in place.
//
// Usage, after writing new texts directly into data.json:
//   node tools/texts.js human|ai   Moves them to texts.json, flagged with the given author.
//   node tools/texts.js            Checks that everything is in order.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import prettyJson from './prettyJson.js'

const dataDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'data')
const dataFile = path.join(dataDir, 'data.json')
const textsFile = path.join(dataDir, 'texts.json')

const AUTHORS = ['human', 'ai']
const PREFIX = 'text:'

const isTextField = field => field === 'name' || field === 'message' || /description$/i.test(field)
const isReference = value => value.startsWith(PREFIX)

// Maps are stored as arrays of [id, value] pairs.
const isMap = array => array.length > 0 && array.every(x => (
    Array.isArray(x) && x.length === 2 && typeof x[0] === 'string'
))

// Returns a copy of data with fn(text, key) applied to every text.
const mapTexts = (data, fn) => {
    const walk = (value, keys) => {
        if (Array.isArray(value)) {
            return isMap(value) ? (
                value.map(([id, x]) => [id, walk(x, [...keys, id])])
            ) : (
                value.map((x, index) => walk(x, [...keys, index]))
            )
        }
        if (value !== null && typeof value === 'object') {
            return Object.fromEntries(Object.entries(value).map(([field, x]) => [
                field,
                typeof x === 'string' && isTextField(field) ? (
                    fn(x, [...keys, field].join('.'))
                ) : (
                    walk(x, [...keys, field])
                ),
            ]))
        }

        return value
    }

    return walk(data, [])
}

const lookup = (texts, reference) => {
    const key = reference.slice(PREFIX.length)

    if (! Object.hasOwn(texts, key)) {
        throw Error(`Text "${key}" is missing from data/texts.json.`)
    }

    return texts[key].text
}

// Puts texts in place of the references. Every text needs to be flagged and every flagged text used.
export const resolveTexts = (data, texts) => {
    const unused = new Set(Object.keys(texts))

    Object.entries(texts).forEach(([key, {author}]) => {
        if (! AUTHORS.includes(author)) {
            throw Error(`Text "${key}" has invalid author "${author}".`)
        }
    })

    const result = mapTexts(data, (value, key) => {
        if (! isReference(value)) {
            throw Error(`Text "${key}" is not in data/texts.json. Run "node tools/texts.js human|ai" to move it there.`)
        }
        unused.delete(value.slice(PREFIX.length))

        return lookup(texts, value)
    })

    if (unused.size) {
        throw Error(`Unused texts in data/texts.json: ${[...unused].join(', ')}`)
    }

    return result
}

// Moves texts out of data. Texts that existed before keep their author, also when moved to another place. New and
// changed texts get the given author.
export const extractTexts = (data, previous, author) => {
    const authors = new Map(Object.values(previous).map(x => [x.text, x.author]))
    const texts = {}

    const result = mapTexts(data, (value, key) => {
        const text = isReference(value) ? lookup(previous, value) : value
        const same = Object.hasOwn(previous, key) && previous[key].text === text

        texts[key] = {text, author: same ? previous[key].author : authors.get(text) ?? author}

        return PREFIX + key
    })

    return {data: result, texts}
}

const readJson = file => JSON.parse(readFileSync(file, 'utf8'))
const readTexts = () => existsSync(textsFile) ? readJson(textsFile) : {}

export const readData = () => resolveTexts(readJson(dataFile), readTexts())

export const writeData = (data, author) => {
    const result = extractTexts(data, readTexts(), author)

    writeFileSync(textsFile, prettyJson(result.texts))
    writeFileSync(dataFile, prettyJson(result.data))
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const author = process.argv[2]

    if (author !== undefined && ! AUTHORS.includes(author)) {
        throw Error(`Author should be one of: ${AUTHORS.join(', ')}`)
    }
    if (author) {
        writeData(readJson(dataFile), author)
    }
    readData()

    const texts = Object.values(readTexts())
    console.log(AUTHORS.map(x => `${x}: ${texts.filter(text => text.author === x).length}`).join(', '))
}
