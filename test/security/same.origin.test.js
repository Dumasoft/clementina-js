import {afterEach, describe, expect, it} from 'vitest'
import {is_same_origin} from '../../src/core/util/functions'
import {HttpRequest} from '../../src/core/enums/http/http.request'
import {Todo} from '../../src/core/elements/todo/todo'
import {Conversor} from '../../src/core/elements/tools/conversor'
import {Modal} from '../../src/core/elements/modal/modal'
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

    it('solo descarga ficheros de este sitio', () => {
        const opened = []
        const click = HTMLAnchorElement.prototype.click
        HTMLAnchorElement.prototype.click = function () {
            opened.push(this.href)
        }

        try {
            const modal = new Modal({title: '', mock_modal: '', mock_footer: '', footer: false}, document)
            for (const url of ['javascript:alert(1)', 'https://evil.example/x.pdf', '', '/note/pdf/1/']) {
                modal.donwload_file(url)
            }
        } finally {
            HTMLAnchorElement.prototype.click = click
        }

        expect(opened).to.deep.equal([`${location.origin}/note/pdf/1/`])
    })
})
