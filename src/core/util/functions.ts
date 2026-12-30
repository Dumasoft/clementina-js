export function get_csrf(): string {
    return document.querySelector<HTMLInputElement>('input[name="csrfmiddlewaretoken"]')?.value ?? ''
}

/**
 * Indica si una URL, absoluta o relativa, es de este mismo sitio. Las que no son http(s), como javascript:, no lo son.
 */
export function is_same_origin(url: string): boolean {
    try {
        return new URL(url, document.baseURI).origin === window.location.origin
    } catch {
        return false
    }
}

/**
 * Muestra un aviso de error al principio de un elemento, en lugar del que hubiera.
 */
export function show_error(container: HTMLElement | null | undefined, message: string): void {
    if (!container) {
        return
    }

    container.querySelector('.message--error')?.remove()

    const alert = document.createElement('div')
    alert.className = 'message message--error'
    alert.setAttribute('role', 'alert')
    alert.innerHTML = `
        <div class="message--icon"><i class="fa-solid fa-circle-exclamation"></i></div>
        <div class="message--text"></div>`
    alert.querySelector('.message--text')!.textContent = message
    container.prepend(alert)
}

export function welcome(name_app: string, color: string): void {
    console.log(`%c Bienvenido a ${name_app}`, `color: ${color}; font-size: 15px; font-weight: bold;`)
}
