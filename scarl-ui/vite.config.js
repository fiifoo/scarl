import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { gameData, sharedConfig } from '../tools/viteScarl.js'

export default defineConfig({
    ...sharedConfig,
    plugins: [react(), gameData()],
    server: {...sharedConfig.server, port: 8080},
})
