import {show_error} from '../../util/functions'

/**
 * Ventana modal: se abre al crearla, con el HTML de una plantilla propia, y se cierra con #close.
 */
export class Modal {
    protected readonly element = document.createElement('div')

    constructor(template: string, title: string) {
        this.element.innerHTML = template

        // El título va como texto: puede llevar datos del usuario
        const heading = this.find('.modal--title h1')
        if (heading) {
            heading.textContent = title
        }

        document.body.appendChild(this.element)
        this.on_click('#close', () => this.close())
    }

    close() {
        this.element.remove()
    }

    // El aviso va encima del pie, siempre a la vista aunque el contenido tenga scroll
    show_error(message: string) {
        show_error(this.find('.modal--message'), message)
    }

    protected find(selector: string): HTMLElement | null {
        return this.element.querySelector<HTMLElement>(selector)
    }

    protected on_click(selector: string, action: () => void) {
        this.find(selector)?.addEventListener('click', (event) => {
            event.preventDefault()
            action()
        })
    }
}
