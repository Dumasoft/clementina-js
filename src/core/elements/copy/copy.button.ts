/**
 * Botones que copian un texto al portapapeles: <button data-copy="texto"><i></i></button>. El icono cambia un momento
 * para avisar de que se ha copiado.
 */
export class CopyButton {
    constructor() {
        for (const button of document.querySelectorAll<HTMLElement>('[data-copy]')) {
            button.addEventListener('click', () => this.copy(button))
        }
    }

    private async copy(button: HTMLElement) {
        try {
            await navigator.clipboard.writeText(button.dataset.copy || '')
        } catch (error) {
            console.error(error)
            return
        }

        const icon = button.querySelector('i')
        if (icon) {
            icon.className = 'fa-solid fa-check'
            setTimeout(() => icon.className = 'fa-regular fa-copy', 1500)
        }
    }
}
