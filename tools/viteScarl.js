// Vite helpers shared by scarl-ui and scarl-admin.
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { readData } from './texts.js'

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

// Output of `sbt web/fastLinkJS` or `sbt web/fullLinkJS`.
export const engine = path.join(root, 'scarl-web', 'target', 'js', 'main.js')

const DATA_FILES = {
    'data.json': () => JSON.stringify(readData()),
    'simulations.json': () => readFileSync(path.join(root, 'data', 'simulations.json')),
}

export const readBody = req => new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', chunk => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
})

// Serves the game data files at <base>data/* in dev (read fresh on every request) and copies them into the build.
export const gameData = () => ({
    name: 'scarl-game-data',
    configResolved(config) {
        if (! existsSync(engine)) {
            config.logger.warn(`Engine not built: ${engine} is missing. Run "sbt web/fastLinkJS" first.`)
        }
    },
    configureServer(server) {
        server.middlewares.use((req, res, next) => {
            const url = req.url.split('?')[0]
            const name = Object.keys(DATA_FILES).find(file => url === `${server.config.base}data/${file}`)

            if (! name) {
                return next()
            }

            const content = DATA_FILES[name]()

            res.setHeader('Content-Type', 'application/json')
            res.setHeader('Cache-Control', 'no-store')
            res.end(content)
        })
    },
    generateBundle() {
        Object.entries(DATA_FILES).forEach(([name, read]) => this.emitFile({
            type: 'asset',
            fileName: `data/${name}`,
            source: read(),
        }))
    },
})

export const sharedConfig = {
    base: './',
    resolve: {
        alias: {
            'scarl-engine': engine,
            'ui-kit': path.join(root, 'ui-kit'),
        },
        // ui-kit lives outside the apps: resolve its react imports from the app, so there is one React.
        dedupe: ['react', 'react-dom'],
    },
    worker: {
        format: 'es',
    },
    server: {
        fs: {
            allow: [root],
        },
    },
    build: {
        chunkSizeWarningLimit: 8000,
    },
}
