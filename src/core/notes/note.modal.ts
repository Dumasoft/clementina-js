import {Modal} from '../elements/modal/modal'
import {is_same_origin} from '../util/functions'
import {NOTE_MODAL} from './note.template'

declare global {
    interface Window {
        EditorMD?: {init(root: Document): void}
    }
}

type Field = HTMLInputElement | HTMLTextAreaElement
export type NoteValues = Record<string, string>

interface NoteModalOptions {
    title: string
    // Datos de la nota: se ponen en los campos que se llaman igual
    values: Record<string, string | undefined>
    downloads?: {pdf?: string, doc?: string, md?: string}
    on_save: (values: NoteValues) => void
    on_delete?: () => void
}

const REQUIRED = ['title', 'order']
const MENUS = ['#download-options-modal', '#general-options-modal']

/**
 * Formulario de una nota, para crearla o editarla. Al guardar comprueba los campos obligatorios.
 */
export class NoteModal extends Modal {
    private readonly fields: Field[]

    constructor({title, values, downloads = {}, on_save, on_delete}: NoteModalOptions) {
        super(NOTE_MODAL, title)

        this.fields = Array.from(this.element.querySelectorAll<Field>('input, textarea'))
        for (const field of this.fields) {
            field.value = values[field.name] ?? ''
        }

        this.on_click('#option-download', () => this.toggle_menu('#download-options-modal'))
        this.on_click('#option-general', () => this.toggle_menu('#general-options-modal'))
        this.on_click('#download-pdf', () => this.download(downloads.pdf))
        this.on_click('#download-doc', () => this.download(downloads.doc))
        this.on_click('#download-md', () => this.download(downloads.md))
        this.on_click('#delete-note', () => on_delete?.())
        this.on_click('#modal-cancel', () => this.close())
        this.on_click('#modal-accept', () => {
            if (this.validate()) {
                on_save(Object.fromEntries(this.fields.map((field) => [field.name, field.value])))
            }
        })

        // El editor y su previsualización los pone la librería editormd, que carga la página
        window.EditorMD?.init(document)
    }

    private validate(): boolean {
        let valid = true

        for (const field of this.fields.filter(({name}) => REQUIRED.includes(name))) {
            const message = field.parentElement?.querySelector('span')

            if (message) {
                message.textContent = field.value ? '' : 'Este campo es necesario'
                message.classList.add('info')
            }
            valid = valid && field.value !== ''
        }

        return valid
    }

    // Abre o cierra un menú y cierra el otro
    private toggle_menu(selector: string) {
        for (const menu of MENUS) {
            const element = this.find(menu)
            if (element) {
                element.style.display = menu === selector && element.style.display !== 'block' ? 'block' : 'none'
            }
        }
    }

    private download(url?: string) {
        if (!url || !is_same_origin(url)) {
            return
        }

        const link = document.createElement('a')
        link.href = url
        link.click()
        this.find('#download-options-modal')!.style.display = 'none'
    }
}
