import {afterEach, describe, expect, it, vi} from 'vitest'
import {BookRiders} from '../../src/core/book.riders'
import {DumaSoft} from '../../src/core/duma.soft'
import {Hispt} from '../../src/core/hispt'
import {mock_fetch, reset, wait} from '../helpers.js'

const $ = (selector) => document.querySelector(selector)

afterEach(() => {
    reset()
    delete window.flatpickr
    delete window.JSONEditor
    vi.restoreAllMocks()
    localStorage.clear()
    document.documentElement.className = ''
})

for (const [name, App] of Object.entries({BookRiders, DumaSoft})) {
    describe(`Común en ${name}`, () => {
        it('arranca en una página vacía', () => {
            expect(() => new App('test')).not.to.throw()
        })

        it('abre y cierra el menú del móvil', () => {
            document.body.innerHTML = '<a id="display-menu"></a><nav id="menu-movil"></nav>'
            new App('test')
            $('#display-menu').click()
            expect($('#menu-movil').style.display).to.equal('block')
            $('#display-menu').click()
            expect($('#menu-movil').style.display).to.equal('none')
        })

        it('pone el modo oscuro si se eligió', () => {
            new App('test')
            expect(document.documentElement.classList.contains('dark-theme')).to.equal(false)
            localStorage.setItem('mode-web', 'dark')
            new App('test')
            expect(document.documentElement.classList.contains('dark-theme')).to.equal(true)
        })

        it('cambia los iconos de los enlaces del admin y quita el de editar', () => {
            const link = (type) => `<a class="related-widget-wrapper-link ${type}-related"><img></a>`
            document.body.innerHTML = ['change', 'add', 'delete', 'view', 'change'].map(link).join('')
            new App('test')
            expect($('.change-related')).to.equal(null)
            expect($('img')).to.equal(null)
            expect([...document.querySelectorAll('i')].map((i) => i.className)).to.deep.equal([
                'fa-solid fa-sharp fa-plus', 'fa-solid fa-trash', 'fa-solid fa-duotone fa-pen',
            ])
        })

        it('junta la fecha y la hora, e inicia sus calendarios', () => {
            const started = []
            window.flatpickr = (target, options) => {
                started.push(options.dateFormat)
                return {toggle() {}}
            }
            document.body.innerHTML = `<form><div class="fieldBox"><p></p>
                <div class="flatpickr"><input class="flatpickr-time-date"></div>
                <div class="flatpickr"><input class="flatpickr-time-hour"></div></div></form>`
            new App('test')
            expect(document.querySelectorAll('.fieldBox > .flatpickr--container > .flatpickr')).to.have.length(2)
            expect(started).to.deep.equal(['d/m/Y', 'H:i'])
        })

        it('previsualiza la imagen elegida', async () => {
            document.body.innerHTML = '<input type="file" data-id="preview"><img id="preview">'
            new App('test')
            const files = new DataTransfer()
            files.items.add(new File(['x'], 'x.png', {type: 'image/png'}))
            $('input').files = files.files
            $('input').dispatchEvent(new Event('change'))
            await wait()
            await wait()
            expect($('#preview').src).to.equal('data:image/png;base64,eA==')
        })
    })
}

describe('BookRiders', () => {
    it('muestra y oculta el formulario del libro', () => {
        document.body.innerHTML = `<a id="edit-personal-book"></a><a id="close-edit"></a>
            <div id="book-data"></div><div id="book-form"></div><div id="submit-form"></div>`
        new BookRiders('test')
        const shown = () => ['#book-data', '#book-form', '#submit-form'].map((id) => $(id).style.display)

        expect(shown()).to.deep.equal(['', 'none', 'none'])
        $('#edit-personal-book').click()
        expect(shown()).to.deep.equal(['none', 'block', 'flex'])
        $('#close-edit').click()
        expect(shown()).to.deep.equal(['grid', 'none', 'none'])
    })

    it('pliega y despliega las notas de la presentación', () => {
        document.body.innerHTML = `<div><div><div><div class="show-content-lector"><i class="fa-chevron-down"></i></div>
            </div></div><div class="presentation-grid--content"></div></div>`
        new BookRiders('test')
        const state = () => [$('.presentation-grid--content').style.display, $('i').className]

        $('.show-content-lector').click()
        expect(state()).to.deep.equal(['none', 'fa-chevron-right'])
        $('.show-content-lector').click()
        expect(state()).to.deep.equal(['block', 'fa-chevron-down'])
    })
})

describe('Tareas de DumaSoft', () => {
    const load = () => {
        document.body.innerHTML = `<b data-panel-pending>3</b><ul id="list-notes">
            <input type="hidden" name="csrfmiddlewaretoken" value="TOKEN">
            <li><input type="checkbox" class="check-note" data-url="/task/1/"></li></ul>`
        new DumaSoft('test')
        $('.check-note').click()
    }

    it('marca la tarea y actualiza el contador', async () => {
        const calls = mock_fetch(() => new Response(null, {status: 204}))
        load()
        await wait()
        expect(calls[0].method).to.equal('POST')
        expect(calls[0].headers['X-CSRFToken']).to.equal('TOKEN')
        expect(calls[0].body.get('done')).to.equal('true')
        expect($('li').classList.contains('is-done')).to.equal(true)
        expect($('[data-panel-pending]').textContent).to.equal('2')
    })

    it('la deja como estaba si falla', async () => {
        mock_fetch(() => new Response('', {status: 403}))
        load()
        await wait()
        expect($('.check-note').checked).to.equal(false)
        expect($('li').classList.contains('is-done')).to.equal(false)
        expect($('[data-panel-pending]').textContent).to.equal('3')
    })
})

describe('Botón de copiar de DumaSoft', () => {
    const load = () => {
        document.body.innerHTML = '<button data-copy="pip install x"><i class="fa-regular fa-copy"></i></button>'
        new DumaSoft('test')
        $('button').click()
        return wait()
    }

    it('copia el texto y cambia el icono', async () => {
        const write = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
        await load()
        expect(write.mock.calls).to.deep.equal([['pip install x']])
        expect($('i').className).to.equal('fa-solid fa-check')
    })

    it('no dice que ha copiado si el navegador no deja', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => {})
        vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('no'))
        await load()
        expect($('i').className).to.equal('fa-regular fa-copy')
    })
})

describe('Editor de JSON de DumaSoft', () => {
    const load = (value) => {
        const editor = {value: null, text: null, workers: []}
        window.JSONEditor = class {
            static ace = {config: {setModuleUrl: (...args) => editor.workers.push(args)}}
            constructor(container, options) { editor.options = options }
            set(json) { editor.value = json }
            get() { return editor.value }
            setText(text) { editor.text = text }
        }
        document.body.innerHTML = `<div id="p" data-json-editor='{"mode": "code"}' data-worker="/w.js"></div>
            <textarea id="p_textarea"></textarea>`
        $('textarea').value = value
        new DumaSoft('test')
        return editor
    }

    it('carga el valor del campo y guarda los cambios', () => {
        const editor = load('{"a": 1}')
        expect(editor.value).to.deep.equal({a: 1})
        expect(editor.options.mode).to.equal('code')
        expect(editor.workers).to.deep.equal([['ace/mode/json_worker', '/w.js']])
        editor.value = {a: 2}
        editor.options.onChange()
        expect($('textarea').value).to.equal('{"a":2}')
    })

    it('enseña tal cual un JSON incorrecto', () => {
        expect(load('{mal').text).to.equal('{mal')
    })
})

describe('Conversor de HISPT', () => {
    it('filtra lo que se escribe según el tipo y se vacía al cambiarlo', () => {
        document.body.innerHTML = `<input type="radio" name="conversor" value="roman">
            <input id="number-conversor" data-type="arabic"><i id="result-number"></i>`
        new Hispt('test')
        const write = (value) => {
            $('#number-conversor').value = value
            $('#number-conversor').dispatchEvent(new Event('keyup'))
            return $('#result-number').textContent
        }

        expect(write('1a2')).to.equal('12')
        $('[name=conversor]').click()
        expect($('#number-conversor').value + $('#result-number').textContent).to.equal('')
        expect(write('x1i')).to.equal('XI')
    })
})
