/**
 * Tabla de permisos del admin (PermissionsWidget de Django, en usuarios y grupos): el contador de cada
 * aplicación («3 elegidos») se actualiza al marcar o desmarcar sus permisos.
 */
export class Permissions {
    constructor(document: Document) {
        for (const app of document.querySelectorAll<HTMLElement>('.permissions__app')) {
            app.addEventListener('change', () => this.count(app))
        }
    }

    count(app: HTMLElement) {
        const total = app.querySelectorAll('input:checked').length
        const counter = app.querySelector('.permissions__count')

        if (counter) {
            counter.textContent = `${total} elegido${total === 1 ? '' : 's'}`
        }
    }
}
