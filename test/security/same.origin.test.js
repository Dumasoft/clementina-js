import {expect} from 'chai'
import {is_same_origin} from '../../tmp/core/util/functions.js'
import {HttpRequest} from '../../tmp/core/enums/http/http.request.js'
import {Todo} from '../../tmp/core/elements/todo/todo.js'
import {Conversor} from '../../tmp/core/elements/tools/conversor.js'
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

    it('no envía peticiones con token a otro dominio', async () => {
        const calls = mock_fetch(() => json({}))
        const request = new HttpRequest('POST', 'https://evil.example/')
        request.prepare_content({title: 'x'})

        let error = null
        await request.call().catch((e) => error = e)
        expect(error).to.be.an('error')
        expect(calls).to.have.length(0)
    })

    it('las tareas solo se marcan en este sitio', async () => {
        const calls = mock_fetch(() => new Response(null, {status: 204}))
        document.body.innerHTML = `<ul id="list-notes">
            <li><input type="checkbox" class="check-note" data-url="/task/1/"></li>
            <li><input type="checkbox" class="check-note" data-url="https://evil.example/"></li></ul>`
        new Todo(undefined, document)
        document.querySelectorAll('.check-note').forEach((task) => task.click())
        await wait()
        expect(calls.map((call) => call.url)).to.deep.equal(['/task/1/'])
    })

    it('el conversor escribe texto, no HTML', () => {
        document.body.innerHTML = '<input id="number-conversor"><i id="result-number"></i>'
        new Conversor()
        const input = document.getElementById('number-conversor')
        input.value = '<img src=x>'
        input.dispatchEvent(new Event('keyup'))
        const result = document.getElementById('result-number')
        expect(result.children).to.have.length(0)
        expect(result.textContent).to.equal('<img src=x>')
    })
})
