/**
 * Menú del móvil (#menu-movil): se abre y se cierra con #display-menu.
 */
export class Menu {
    constructor() {
        document.getElementById('display-menu')?.addEventListener('click', (event) => {
            event.preventDefault()

            const menu = document.getElementById('menu-movil')
            if (menu) {
                menu.style.display = menu.style.display === 'block' ? 'none' : 'block'
            }
        })
    }
}
