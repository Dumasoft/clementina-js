import {describe, expect, it} from 'vitest'
import * as clementina from '../../docs/catalogo/entrada.js'
import '../../docs/catalogo/proyectos.js'
import '../../docs/piezas/web.js'
import '../../docs/piezas/admin.js'
import '../../docs/piezas/libros.js'
import '../../docs/piezas/comunes.js'

const sources = import.meta.glob('../../src/core/**/*.ts', {query: '?raw', import: 'default', eager: true})
const read = (file) => sources[`../../src/core/${file}.ts`]
const {piezas, proyectos, grupos} = window.CATALOGO
const apps = Object.entries(proyectos).map(([id, {archivo}]) => [id, archivo])

// El catálogo (docs/) tiene que contar lo mismo que el código
describe('Catálogo', () => {
    it('explica todos los ficheros de la librería', () => {
        const documented = new Set([...piezas.flatMap((pieza) => pieza.archivos), ...apps.map(([, file]) => file)])
        const files = Object.keys(sources).map((path) => path.replace('../../src/core/', '').replace('.ts', ''))
        expect(files.filter((file) => !documented.has(file))).to.deep.equal([])
        expect([...documented].filter((file) => !files.includes(file))).to.deep.equal([])
    })

    it('puede arrancar cada pieza', () => {
        for (const pieza of piezas) {
            expect(clementina[pieza.clase], pieza.id).to.be.a('function')
            expect(grupos, pieza.id).to.include(pieza.grupo)
        }
        expect(new Set(piezas.map((pieza) => pieza.id)).size).to.equal(piezas.length)
    })

    for (const [id, file] of apps) {
        it(`dice qué carga ${id}`, () => {
            const loaded = [...read(file).matchAll(/new (\w+)\(|(\w+)\.init\(/g)].map((match) => match[1] ?? match[2])
            const documented = piezas.filter((pieza) => pieza.en.includes(id) && pieza.grupo !== 'Para programar')
            expect(documented.map((pieza) => pieza.clase).sort()).to.deep.equal(loaded.sort())
        })
    }
})
