// Saved games in IndexedDB. One record per game: {id, player, save, createdAt, lastPlayedAt}.

const DB_NAME = 'scarl'
const STORE = 'games'

let db = null

const open = () => db || (db = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, {keyPath: 'id'})
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
}))

const run = (mode, operation) => open().then(db => new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, mode)
    const request = operation(transaction.objectStore(STORE))
    transaction.oncomplete = () => resolve(request.result)
    transaction.onerror = () => reject(transaction.error)
}))

export const listGames = () => run('readonly', store => store.getAll())

export const getGame = id => run('readonly', store => store.get(id))

export const putGame = game => run('readwrite', store => store.put(game))

export const deleteGame = id => run('readwrite', store => store.delete(id))
