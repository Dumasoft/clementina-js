import {get_csrf, show_error} from '../util/functions'
import {send_request} from '../util/request'
import {NoteModal, NoteValues} from './note.modal'

/**
 * Notas de un libro (#list_notes): el servidor manda la lista ya en HTML y aquí se crean, editan, borran y despliegan.
 */
export class Note {
    private readonly list = document.getElementById('list_notes')
    private updating = false

    constructor() {
        this.load()
    }

    private async load() {
        const url = this.list?.dataset.url
        if (!this.list || !url) {
            return
        }

        try {
            const data = await send_request<{html: string}>('GET', url)
            this.list.innerHTML = data?.html ?? ''
            this.add_events(this.list)
        } catch (error) {
            console.error(error)
            this.list.innerHTML = ''
            show_error(this.list, 'No se han podido cargar las notas. Recarga la página para intentarlo de nuevo.')
        }
    }

    private add_events(list: HTMLElement) {
        // Las descargas de todas las notas, en la ficha del libro, solo se ven si el libro tiene alguna nota
        const downloads = document.getElementById('notes-downloads')
        if (downloads) {
            downloads.hidden = !list.querySelector('.note')
        }

        for (const button of list.querySelectorAll<HTMLElement>('.btn-new-note')) {
            button.addEventListener('click', () => this.create(button.dataset))
        }
        for (const button of list.querySelectorAll<HTMLElement>('.note .edit--note')) {
            button.addEventListener('click', () => this.edit(button.dataset))
        }
        for (const button of list.querySelectorAll<HTMLElement>('.show-subnotes')) {
            button.addEventListener('click', () => this.toggle_subnotes(button))
        }
    }

    // El id del botón es el de la nota de la que cuelga la nueva; vacío si es una nota principal
    private create({id, url}: DOMStringMap) {
        if (!url) {
            return
        }

        const modal: NoteModal = new NoteModal({
            title: 'Nueva nota',
            values: {parent: id},
            on_save: (values) => this.save(modal, 'POST', url, values),
        })
    }

    private edit(data: DOMStringMap) {
        const url = data.urlnote ?? ''
        const modal: NoteModal = new NoteModal({
            title: 'Editar nota',
            values: data,
            downloads: {pdf: data.urlpdf, doc: data.urldoc, md: data.urlmd},
            on_save: (values) => this.save(modal, 'PATCH', url, values),
            on_delete: () => this.send(
                modal,
                () => send_request('DELETE', url),
                'No se ha podido eliminar la nota. Inténtalo de nuevo.'
            ),
        })
    }

    private save(modal: NoteModal, method: 'POST' | 'PATCH', url: string, values: NoteValues) {
        const book = document.getElementById('book-data')?.dataset.id ?? ''

        return this.send(
            modal,
            () => send_request(method, url, {...values, book}),
            'No se ha podido guardar la nota. Inténtalo de nuevo.'
        )
    }

    // Envía el cambio y recarga las notas. Si falla, el modal sigue abierto para no perder lo escrito.
    private async send(modal: NoteModal, request: () => Promise<unknown>, error_message: string) {
        if (this.updating) {
            return
        }

        if (!get_csrf()) {
            modal.show_error('La página ha caducado. Copia lo que hayas escrito y recárgala.')
            return
        }

        this.updating = true

        try {
            await request()
            modal.close()
            this.load()
        } catch (error) {
            console.error(error)
            modal.show_error(error_message)
        } finally {
            this.updating = false
        }
    }

    private toggle_subnotes(button: HTMLElement) {
        const icon = button.querySelector('i')
        const is_up = icon?.classList.contains('fa-chevron-up') ?? false
        icon?.classList.toggle('fa-chevron-up', !is_up)
        icon?.classList.toggle('fa-chevron-down', is_up)

        const subnotes = button.parentElement?.querySelector<HTMLElement>('.subnotes--list')
        if (subnotes) {
            subnotes.style.display = subnotes.style.display === 'block' ? 'none' : 'block'
        }
    }
}
