import {fileURLToPath} from 'node:url'

const chai = fileURLToPath(new URL('../node_modules/chai/chai.js', import.meta.url))

// Junta los tests y el código ya compilado en tmp/ en un solo fichero para el navegador
export default {
    input: 'test/index.js',
    output: {file: 'tmp/test.js', format: 'iife'},
    plugins: [{name: 'chai', resolveId: (id) => id === 'chai' ? chai : null}],
}
