/**
 * Pone el modo oscuro si es el que se eligió en la web.
 */
export class Layout {
    constructor() {
        if (localStorage.getItem('mode-web') === 'dark') {
            document.documentElement.classList.add('dark-theme')
        }
    }
}
