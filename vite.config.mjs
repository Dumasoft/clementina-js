import {playwright} from '@vitest/browser-playwright'
import {defineConfig} from 'vitest/config'

export default defineConfig({
    build: {
        lib: {entry: 'src/index.ts', formats: ['es'], fileName: 'index'},
        rollupOptions: {external: ['apexcharts']},
    },
    test: {
        include: ['test/**/*.test.js'],
        browser: {
            enabled: true,
            headless: true,
            screenshotFailures: false,
            // Usa el Chrome instalado en el equipo: no hay que descargar otro navegador
            provider: playwright({launchOptions: {channel: 'chrome'}}),
            instances: [{browser: 'chromium'}],
        },
    },
})
