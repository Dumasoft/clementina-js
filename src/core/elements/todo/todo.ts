import {GlobalElement} from "../global.element";
import {ConfigureApi} from "../../api/settings/configure.api";
import {is_same_origin} from "../../util/functions";

/**
 * Lista de tareas pendientes del panel del admin (#list-notes): cada casilla marca o desmarca la tarea
 * en el servidor (la URL de cada tarea va en su data-url) y actualiza la fila y el contador de pendientes
 * ([data-panel-pending]) sin recargar.
 */
export class Todo extends GlobalElement {
    private readonly id_todo = 'list-notes'

    constructor(options: any, document: Document) {
        super(options, document)
        this.load_events()
    }

    load_events() {
        if (document.getElementById(this.id_todo)) {
            const tasks: NodeList = document.querySelectorAll('.check-note')

            for (const task of tasks) {
                this.check_task(task as HTMLInputElement);
            }
        }
    }

    check_task(task: HTMLInputElement) {
        task.addEventListener('change', () => {
            const list_events = document.getElementById(this.id_todo)
            const url = task.getAttribute('data-url')

            if (!list_events || !url || !is_same_origin(url)) {
                return
            }

            const done = task.checked
            const data = new FormData()
            const headers = new ConfigureApi().prepare_header_token(list_events)

            data.append('done', done ? 'true' : 'false')
            this.paint(task, done)

            fetch(url, {
                method: 'POST', headers: headers, body: data, credentials: 'same-origin',
            })
                .then((response: Response) => {
                    if (!response.ok) {
                        throw new Error(`HTTP ${response.status}`)
                    }
                })
                .catch((error) => {
                    // Si la petición falla, la casilla y el contador vuelven a como estaban
                    console.log('ERROR', error)
                    task.checked = !done
                    this.paint(task, !done)
                })
        })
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
