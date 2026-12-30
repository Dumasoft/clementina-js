/**
 * Presentación de una nota: pliega y despliega el contenido de sus subnotas.
 */
export class Editor {
    constructor() {
        for (const button of document.querySelectorAll<HTMLElement>('.show-content-lector')) {
            button.addEventListener('click', () => this.toggle(button))
        }
    }

    private toggle(button: HTMLElement) {
        // Botón → acciones → cabecera → subnota
        const note = button.parentElement?.parentElement?.parentElement
        const content = note?.querySelector<HTMLElement>('.presentation-grid--content')
        if (!content) {
            return
        }

        const show = content.style.display === 'none'
        content.style.display = show ? 'block' : 'none'

        const icon = button.querySelector('i')
        icon?.classList.toggle('fa-chevron-down', show)
        icon?.classList.toggle('fa-chevron-right', !show)
    }
}
