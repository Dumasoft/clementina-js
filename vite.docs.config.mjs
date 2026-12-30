import {defineConfig} from 'vite'

// Código del catálogo (docs/): un solo fichero que también funciona al abrir docs/index.html sin servidor
export default defineConfig({
    build: {
        outDir: 'docs/generado',
        lib: {entry: 'docs/catalogo/entrada.js', name: 'Clementina', formats: ['iife'], fileName: () => 'clementina.js'},
    },
})
