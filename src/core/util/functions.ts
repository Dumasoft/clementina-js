/**
 * Devuelve un uuid aleatorio
 */
export function get_uuid4(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

export function show_hide_element(content: HTMLElement | null): boolean {
    if (content) {
        if (content.style.display === 'none') {
            content.style.display = 'block'
            return true
        } else {
            content.style.display = 'none'
        }
    }

    return false
}

export function get_csrf(): string {
    const csrf_input: HTMLInputElement | null = document.querySelector('input[name="csrfmiddlewaretoken"]')
    return csrf_input ? csrf_input.value : ''
}

export function get_headers_csrf() {
    return {
        'X-CSRFToken': get_csrf(),
        'X-Requested-With': 'XMLHttpRequest'
    }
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
