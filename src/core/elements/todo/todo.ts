import {send_request} from '../../util/request'

/**
 * Lista de tareas pendientes del panel del admin (#list-notes): cada casilla marca o desmarca la tarea
 * en el servidor (la URL de cada tarea va en su data-url) y actualiza la fila y el contador de pendientes
 * ([data-panel-pending]) sin recargar.
 */
export class Todo {
    constructor() {
        for (const task of document.querySelectorAll<HTMLInputElement>('#list-notes .check-note')) {
            task.addEventListener('change', () => this.save(task))
        }
    }

    private async save(task: HTMLInputElement) {
        const url = task.dataset.url
        if (!url) {
            return
        }

        const done = task.checked
        this.paint(task, done)

        try {
            await send_request('POST', url, {done: String(done)})
        } catch (error) {
            // Si la petición falla, la casilla y el contador vuelven a como estaban
            console.error(error)
            task.checked = !done
            this.paint(task, !done)
        }
    }

    private paint(task: HTMLInputElement, done: boolean) {
        task.closest('li')?.classList.toggle('is-done', done)

        const counter = document.querySelector('[data-panel-pending]')

        if (counter) {
            const pending = parseInt(counter.textContent || '0', 10) + (done ? -1 : 1)
            counter.textContent = `${Math.max(0, pending)}`
        }
    }
}
