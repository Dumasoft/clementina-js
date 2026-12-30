import {afterEach, beforeEach, describe, expect, it} from 'vitest'
import {BookRiders} from '../../src/core/book.riders'
import {json, mock_fetch, reset, wait} from '../helpers.js'

const NOTES = `
    <span class="btn-new-note" data-id="" data-url="/api/v1/notes/"></span>
    <div class="sub--notes">
        <span class="btn-new-note" data-id="1" data-url="/api/v1/notes/"></span>
        <div class="show-subnotes"><i class="fa-chevron-up"></i></div>
        <div class="subnotes--list" style="display: none"></div>
    </div>
    <div class="note"><span class="edit--note" data-id="1" data-title="Primera" data-order="1" data-text="uno"
        data-urlpdf="/pdf/1/" data-urldoc="/doc/1/" data-urlmd="javascript:alert(1)"
        data-urlnote="/api/v1/notes/1/"></span></div>
    <div class="note"><span class="edit--note" data-id="2" data-title="Segunda" data-order="2" data-text="dos"
        data-urlnote="/api/v1/notes/2/"></span></div>`

const $ = (selector) => document.querySelector(selector)
const click = async (selector) => {
    $(selector).click()
    await wait()
}
const open_note = (id) => click(`.edit--note[data-id="${id}"]`)
const save = () => click('#modal-accept')

describe('Notas', () => {
    let calls
    let fail

    const sent = (method) => calls.filter((call) => call.method === method)

    const load = async (csrf = true) => {
        document.body.innerHTML = `
            ${csrf ? '<input type="hidden" name="csrfmiddlewaretoken" value="TOKEN">' : ''}
            <div id="book-data" data-id="7"></div>
            <div id="list_notes" data-url="/api/v1/notes/render/7/"></div>`
        new BookRiders('test')
        await wait()
    }

    beforeEach(() => {
        fail = []
        calls = mock_fetch(({method}) => {
            if (fail.includes(method)) return json({}, 500)
            if (method === 'DELETE') return new Response(null, {status: 204})
            return json({html: NOTES})
        })
    })

    afterEach(reset)

    it('guarda los cambios de una nota y cierra el modal', async () => {
        await load()
        await open_note(1)
        $('#id_title').value = 'Nuevo título'
        await save()

        const [request] = sent('PATCH')
        expect(request.url).to.equal('/api/v1/notes/1/')
        expect(request.headers['X-CSRFToken']).to.equal('TOKEN')
        expect(request.body.get('title')).to.equal('Nuevo título')
        expect(request.body.get('book')).to.equal('7')
        expect($('.modal')).to.equal(null)
    })

    it('crea una nota', async () => {
        await load()
        await click('.btn-new-note')
        $('#id_title').value = 'Tercera'
        $('#id_order').value = '3'
        await save()

        expect(sent('POST')).to.have.length(1)
        expect($('.modal')).to.equal(null)
    })

    it('deja guardar después de corregir un campo obligatorio vacío', async () => {
        await load()
        await open_note(1)
        $('#id_title').value = ''
        await save()

        expect(sent('PATCH')).to.have.length(0)
        expect($('#id_title').parentNode.querySelector('span').innerText).to.equal('Este campo es necesario')

        $('#id_title').value = 'Corregido'
        await save()
        expect(sent('PATCH')).to.have.length(1)
    })

    it('deja editar y borrar otra nota después de un intento sin título', async () => {
        await load()
        await open_note(1)
        $('#id_title').value = ''
        await save()
        await click('#modal-cancel')

        await open_note(2)
        await click('#delete-note')
        expect(sent('DELETE').map((call) => call.url)).to.deep.equal(['/api/v1/notes/2/'])
        expect($('.modal')).to.equal(null)
    })

    it('no crea la nota dos veces con un doble clic', async () => {
        await load()
        await click('.btn-new-note')
        $('#id_title').value = 'Tercera'
        $('#id_order').value = '3'
        $('#modal-accept').click()
        await save()
        expect(sent('POST')).to.have.length(1)
    })

    it('avisa si no se puede guardar, conserva lo escrito y deja reintentar', async () => {
        await load()
        await open_note(1)
        $('#id_text').value = 'texto largo'
        fail = ['PATCH']
        await save()
        await save()

        expect(document.querySelectorAll('.modal .message--error')).to.have.length(1)
        expect($('#id_text').value).to.equal('texto largo')

        fail = []
        await save()
        expect($('.modal')).to.equal(null)
    })

    it('avisa si no se puede borrar', async () => {
        await load()
        await open_note(1)
        fail = ['DELETE']
        await click('#delete-note')
        expect($('.modal .message--error')).not.to.equal(null)
    })

    it('avisa si no se pueden cargar las notas', async () => {
        fail = ['GET']
        await load()
        expect($('#list_notes .message--error')).not.to.equal(null)
    })

    it('sin token CSRF avisa y no pierde lo escrito', async () => {
        await load(false)
        await open_note(1)
        $('#id_text').value = 'texto largo'
        await save()

        expect(sent('PATCH')).to.have.length(0)
        expect($('.modal .message--error')).not.to.equal(null)
        expect($('#id_text').value).to.equal('texto largo')
    })

    it('rellena el modal con los datos de la nota', async () => {
        await load()
        await open_note(1)
        expect($('.modal h1').textContent).to.equal('Editar nota')
        expect($('.modal [name=id]').value).to.equal('1')
        expect($('#id_title').value).to.equal('Primera')
        expect($('#id_order').value).to.equal('1')
        expect($('#id_text').value).to.equal('uno')
    })

    it('una subnota se guarda colgando de su nota', async () => {
        await load()
        await click('.btn-new-note[data-id="1"]')
        expect($('.modal h1').textContent).to.equal('Nueva nota')
        $('#id_title').value = 'Hija'
        $('#id_order').value = '1'
        await save()
        expect(sent('POST')[0].body.get('parent')).to.equal('1')
    })

    it('inicia el editor de Markdown al abrir el modal', async () => {
        let started = 0
        window.EditorMD = {init: () => started++}
        await load()
        await open_note(1)
        delete window.EditorMD
        expect(started).to.equal(1)
    })

    it('la equis cierra el modal', async () => {
        await load()
        await open_note(1)
        await click('.modal #close')
        expect($('.modal')).to.equal(null)
    })

    it('abre un solo menú del modal cada vez', async () => {
        await load()
        await open_note(1)
        const shown = () => ['#download-options-modal', '#general-options-modal'].map((menu) => $(menu).style.display)

        await click('#option-download')
        expect(shown()).to.deep.equal(['block', 'none'])
        await click('#option-general')
        expect(shown()).to.deep.equal(['none', 'block'])
        await click('#option-general')
        expect(shown()).to.deep.equal(['none', 'none'])
    })

    it('solo descarga ficheros de este sitio', async () => {
        const opened = []
        const original = HTMLAnchorElement.prototype.click
        HTMLAnchorElement.prototype.click = function () {
            opened.push(this.href)
        }

        try {
            await load()
            await open_note(1)
            for (const type of ['pdf', 'doc', 'md']) $(`#download-${type}`).click()
        } finally {
            HTMLAnchorElement.prototype.click = original
        }
        expect(opened).to.deep.equal([`${location.origin}/pdf/1/`, `${location.origin}/doc/1/`])
    })

    it('despliega y pliega las subnotas', async () => {
        await load()
        const list = $('.subnotes--list')
        const icon = $('.show-subnotes i')

        await click('.show-subnotes')
        expect(list.style.display).to.equal('block')
        expect(icon.className).to.equal('fa-chevron-down')
        await click('.show-subnotes')
        expect(list.style.display).to.equal('none')
        expect(icon.className).to.equal('fa-chevron-up')
    })

    it('muestra las descargas del libro solo si hay notas', async () => {
        const downloads = () => {
            const element = document.createElement('div')
            element.id = 'notes-downloads'
            return element
        }
        const page = '<div id="list_notes" data-url="/render/"></div>'

        document.body.innerHTML = page
        document.body.append(downloads())
        $('#notes-downloads').hidden = true
        new BookRiders('test')
        await wait()
        expect($('#notes-downloads').hidden).to.equal(false)

        mock_fetch(() => json({html: ''}))
        document.body.innerHTML = page
        document.body.append(downloads())
        new BookRiders('test')
        await wait()
        expect($('#notes-downloads').hidden).to.equal(true)
    })
})
