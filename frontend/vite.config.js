import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The demo swaps the API and Firebase for versions that run in the browser
const demoAlias = [
    {
        find: /^.*\/graphql\/link$/,
        replacement: resolve(__dirname, 'src/demo/link.js'),
    },
    {
        find: /^firebase\/(app|storage)$/,
        replacement: resolve(__dirname, 'src/demo/storage.js'),
    },
]

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
    base: mode === 'demo' ? '/the-blue-cloud/' : '/',
    publicDir: mode === 'demo' ? 'src/demo/public' : 'public',
    plugins: [react()],
    resolve: {
        alias: [
            ...(mode === 'demo' ? demoAlias : []),
            { find: /^~/, replacement: '' },
        ],
    },
}))
