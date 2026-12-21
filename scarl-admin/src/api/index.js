// Static build: data is read from static files and summaries are computed by the Scala.js engine. Saving works only
// on the dev server (npm run dev), which writes the files into the checkout.

const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
}

export const readonly = ! import.meta.env.DEV

// Data as last loaded or saved. Summary and simulation use the saved data, not unsaved edits.
let savedData = null
let savedSimulations = null

const url = path => new URL(path, document.baseURI)

const fetchText = path => window.fetch(url(path)).then(response => {
    if (! response.ok) {
        throw Error(`Fetching ${path} failed`)
    }
    return response.text()
})

const put = (path, body, errorMessage) => window.fetch(url(path), {
    headers,
    method: 'PUT',
    body,
}).then(response => {
    if (! response.ok) {
        throw Error(errorMessage)
    }
    return null
})

let worker = null
let nextCallId = 0
const pendingCalls = new Map()

const callEngine = (method, ...args) => {
    if (worker === null) {
        worker = new Worker(new URL('./engineWorker.js', import.meta.url), {type: 'module'})
        worker.onmessage = ({data: {id, result, error}}) => {
            const {resolve, reject} = pendingCalls.get(id)
            pendingCalls.delete(id)

            error === undefined ? resolve(result) : reject(Error(error))
        }
    }

    const id = nextCallId++

    return new Promise((resolve, reject) => {
        pendingCalls.set(id, {resolve, reject})
        worker.postMessage({id, method, args})
    })
}

const fetchUi = () => readonly ? Promise.resolve(null) : window.fetch(url('api/ui')).then(response => (
    response.status === 200 ? response.json() : null
))

export const load = () => Promise.all([
    fetchText('data/data.json'),
    fetchText('data/simulations.json'),
    fetchText('models.json'),
    fetchUi(),
]).then(([data, simulations, models, ui]) => {
    savedData = data
    savedSimulations = simulations

    return {
        data: JSON.parse(data),
        models: JSON.parse(models),
        readonly,
        ui,
    }
})

export const fetchSummary = () => callEngine('summary', savedData, savedSimulations).then(JSON.parse)

export const save = data => {
    const json = JSON.stringify(data)

    return put('api/data', json, 'Saving data failed').then(() => {
        savedData = json
    })
}

export const simulate = () => callEngine('simulate', savedData).then(simulations => (
    put('api/simulations', simulations, 'Simulate failed').then(() => {
        savedSimulations = simulations
    })
))

export const saveUi = data => put('api/ui', JSON.stringify(data), 'Saving data failed')
