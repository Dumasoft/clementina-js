/**
 * Menú desplegable accesible para móvil.
 *
 * Marcado esperado:
 *   <header data-menu data-menu-close-above="47.5rem">
 *       <nav id="menu">…</nav>
 *       <button data-menu-toggle aria-controls="menu" aria-expanded="false"
 *               data-label-open="Menú" data-label-close="Cerrar"><span data-menu-label>Menú</span></button>
 *   </header>
 *
 * Al cargar marca el contenedor con data-menu-ready, para que el CSS solo pliegue el menú si hay JavaScript, y tras el
 * primer pintado con la clase menu-animated, para animar solo a partir de ahí. Al abrir
 * añade la clase is-open al contenedor y menu-open al body. Se cierra con el botón, con Escape, al pulsar un enlace
 * del menú y al ensanchar la ventana por encima de data-menu-close-above.
 */
export class DisclosureMenu {
    private readonly container: HTMLElement
    private readonly button: HTMLButtonElement
    private readonly panel: HTMLElement
    private readonly desktop?: MediaQueryList

    constructor(container: HTMLElement) {
        this.container = container
        this.button = container.querySelector<HTMLButtonElement>('[data-menu-toggle]')!
        this.panel = document.getElementById(this.button.getAttribute('aria-controls') ?? '')!

        const close_above = container.dataset.menuCloseAbove
        if (close_above) {
            this.desktop = window.matchMedia(`(min-width: ${close_above})`)
            this.desktop.addEventListener('change', event => {
                if (event.matches && this.isOpen) {
                    this.close(false)
                }
            })
        }

        this.button.addEventListener('click', () => this.isOpen ? this.close() : this.open())
        this.panel.addEventListener('click', event => {
            if ((event.target as Element).closest('a')) {
                this.close(false)
            }
        })
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && this.isOpen) {
                this.close()
            }
        })

        container.setAttribute('data-menu-ready', '')
        // Las transiciones se activan después del primer pintado: así el panel no se ve desaparecer al cargar
        requestAnimationFrame(() => requestAnimationFrame(() => container.classList.add('menu-animated')))
    }

    // Inicia todos los menús de la página
    static init(root: ParentNode = document): DisclosureMenu[] {
        return Array.from(root.querySelectorAll<HTMLElement>('[data-menu]'))
            .filter(container => {
                const button = container.querySelector('[data-menu-toggle]')
                return button && document.getElementById(button.getAttribute('aria-controls') ?? '')
            })
            .map(container => new DisclosureMenu(container))
    }

    get isOpen(): boolean {
        return this.button.getAttribute('aria-expanded') === 'true'
    }

    open() {
        this.setState(true)
        this.panel.querySelector<HTMLElement>('a, button')?.focus()
    }

    // return_focus devuelve el foco al botón; no se hace al seguir un enlace ni al pasar a escritorio
    close(return_focus = true) {
        this.setState(false)
        if (return_focus) {
            this.button.focus()
        }
    }

    private setState(open: boolean) {
        this.button.setAttribute('aria-expanded', String(open))
        this.container.classList.toggle('is-open', open)
        document.body.classList.toggle('menu-open', open)

        const label = this.button.querySelector('[data-menu-label]')
        const text = open ? this.button.dataset.labelClose : this.button.dataset.labelOpen
        if (label && text) {
            label.textContent = text
        }
    }
}
