import { execFileSync } from 'node:child_process'
import { appendFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { gameData, readBody, root, sharedConfig } from '../tools/viteScarl.js'

const PLAY_LOGS = path.join(root, 'user', 'play', 'browser')

// Commit of the game, with -dirty if there are uncommitted changes.
const getVersion = () => {
    try {
        return execFileSync('git', ['describe', '--always', '--dirty', '--exclude=*'], {cwd: root, encoding: 'utf8'}).trim()
    } catch {
        return undefined
    }
}

// Dev server only: writes logs of played games into the checkout. See src/engine/playLog.js.
const playLog = () => ({
    name: 'scarl-play-log',
    configureServer(server) {
        server.middlewares.use('/api/play-log', async (req, res) => {
            try {
                // Other sites can't send JSON here without the browser asking first.
                if (req.method !== 'POST' || req.headers['content-type'] !== 'application/json') {
                    res.statusCode = 400
                    res.end()
                    return
                }
                const {file, lines} = JSON.parse(await readBody(req))
                if (! /^[a-z0-9-]+$/.test(file)) {
                    throw new Error(`Invalid play log ${file}.`)
                }

                const content = lines
                    .map(line => ['new', 'load'].includes(line.command) ? {...line, version: getVersion()} : line)
                    .map(line => JSON.stringify(line) + '\n')
                    .join('')
                mkdirSync(PLAY_LOGS, {recursive: true})
                appendFileSync(path.join(PLAY_LOGS, `${file}.log`), content)

                res.statusCode = 204
                res.end()
            } catch (error) {
                server.config.logger.error(error.stack)
                res.statusCode = 500
                res.end(String(error))
            }
        })
    },
})

export default defineConfig({
    ...sharedConfig,
    plugins: [react(), gameData(), playLog()],
    server: {...sharedConfig.server, port: 8080},
})
