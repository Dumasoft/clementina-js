import {afterEach, describe, expect, it} from 'vitest'
import {is_same_origin} from '../../src/core/util/functions'
import {BookRiders} from '../../src/core/book.riders'
import {DumaSoft} from '../../src/core/duma.soft'
import {Hispt} from '../../src/core/hispt'
import {json, mock_fetch, reset, wait} from '../helpers.js'

describe('Seguridad', () => {
    afterEach(reset)

    it('solo reconoce como propias las URL de este sitio', () => {
        for (const url of ['/api/', 'api/', `${location.origin}/api/`]) {
            expect(is_same_origin(url), url).to.equal(true)
        }
        for (const url of ['https://evil.example/', '//evil.example/', 'javascript:alert(1)', 'data:text/html,x', 'http://']) {
            expect(is_same_origin(url), url).to.equal(false)
        }
    })

    it('las notas no se piden a otro dominio', async () => {
        const calls = mock_fetch(() => json({html: ''}))
        document.body.innerHTML = '<div id="list_notes" data-url="https://evil.example/"></div>'
        new BookRiders('test')
        await wait()
        expect(calls).to.have.length(0)
    })

    it('las tareas solo se marcan en este sitio', async () => {
        const calls = mock_fetch(() => new Response(null, {status: 204}))
        document.body.innerHTML = `<ul id="list-notes">
            <li><input type="checkbox" class="check-note" data-url="/task/1/"></li>
            <li><input type="checkbox" class="check-note" data-url="https://evil.example/"></li></ul>`
        new DumaSoft('test')
        document.querySelectorAll('.check-note').forEach((task) => task.click())
        await wait()
        expect(calls.map((call) => call.url)).to.deep.equal(['/task/1/'])
    })

    it('el conversor escribe texto, no HTML', () => {
        document.body.innerHTML = '<input id="number-conversor"><i id="result-number"></i>'
        new Hispt('test')
        const input = document.getElementById('number-conversor')
        input.value = '<img src=x>'
        input.dispatchEvent(new Event('keyup'))
        const result = document.getElementById('result-number')
        expect(result.children).to.have.length(0)
        expect(result.textContent).to.equal('<img src=x>')
    })
})
