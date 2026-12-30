import {afterEach, beforeEach, describe, expect, it} from 'vitest'
import {Note} from '../../src/core/notes/note'
import {json, mock_fetch, reset, wait} from '../helpers.js'

const NOTES = `
    <span class="btn-new-note" data-id="" data-url="/api/v1/notes/"></span>
    <div class="note"><span class="edit--note" data-id="1" data-title="Primera" data-order="1" data-text="uno"
        data-urlnote="/api/v1/notes/1/"></span></div>
    <div class="note"><span class="edit--note" data-id="2" data-title="Segunda" data-order="2" data-text="dos"
        data-urlnote="/api/v1/notes/2/"></span></div>`

const $ = (selector) => document.querySelector(selector)
const click = async (selector) => {
    $(selector).click()
    await wait()
}
const open_note = (id) => click(`.edit--note[data-id="${id}"]`)
const save = () => click('#modal-acept')

describe('Notas', () => {
    let calls
    let fail

    const sent = (method) => calls.filter((call) => call.method === method)

    const load = async (csrf = true) => {
        document.body.innerHTML = `
            ${csrf ? '<input type="hidden" name="csrfmiddlewaretoken" value="TOKEN">' : ''}
            <div id="book-data" data-id="7"></div>
            <div id="list_notes" data-url="/api/v1/notes/render/7/"></div>`
        new Note(null, document)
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
        $('#modal-acept').click()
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
})
