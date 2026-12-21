import { mkdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import prettyJson from '../tools/prettyJson.js'
import { gameData, root, sharedConfig } from '../tools/viteScarl.js'

const files = {
    data: path.join(root, 'data', 'data.json'),
    simulations: path.join(root, 'data', 'simulations.json'),
    ui: path.join(root, 'user', 'admin', 'ui.json'),
}

const readBody = req => new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', chunk => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
})

const write = (file, content) => {
    mkdirSync(path.dirname(file), {recursive: true})
    writeFileSync(file, content)
}

// Dev server only: lets the admin tool write data files into the checkout, as the old Play dev server did.
const devApi = () => ({
    name: 'scarl-admin-dev-api',
    configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
            const url = req.url.split('?')[0]

            try {
                if (req.method === 'PUT' && url === '/api/data') {
                    write(files.data, prettyJson(JSON.parse(await readBody(req))))
                } else if (req.method === 'PUT' && url === '/api/simulations') {
                    write(files.simulations, JSON.stringify(JSON.parse(await readBody(req))))
                } else if (req.method === 'PUT' && url === '/api/ui') {
                    write(files.ui, prettyJson(JSON.parse(await readBody(req))))
                } else if (req.method === 'GET' && url === '/api/ui') {
                    if (existsSync(files.ui)) {
                        res.setHeader('Content-Type', 'application/json')
                        res.end(readFileSync(files.ui))
                        return
                    }
                } else {
                    return next()
                }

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
    plugins: [react(), gameData(), devApi()],
    server: {...sharedConfig.server, port: 8081},
})
