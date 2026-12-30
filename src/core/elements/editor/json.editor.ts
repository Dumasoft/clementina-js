/**
 * Editor de los campos JSON del admin. La librería (jsoneditor.js) la carga el proyecto en las páginas que lo usan.
 *
 * Marcado esperado:
 *   <div id="campo" data-json-editor='{"mode": "code"}' data-worker="/static/jsoneditor_worker.js"></div>
 *   <textarea id="campo_textarea">{}</textarea>
 *
 * El valor se lee del textarea, que es lo que se envía con el formulario. data-worker es el fichero del revisor que
 * marca los errores: la librería lo lleva dentro como dirección data:, que la CSP bloquea.
 */
export class JsonEditor {
    constructor() {
        const JSONEditor = (window as any).JSONEditor
        if (!JSONEditor) {
            return
        }

        for (const container of document.querySelectorAll<HTMLElement>('[data-json-editor]')) {
            const textarea = document.getElementById(`${container.id}_textarea`) as HTMLTextAreaElement | null
            if (textarea) {
                this.start(JSONEditor, container, textarea)
            }
        }
    }

    private start(JSONEditor: any, container: HTMLElement, textarea: HTMLTextAreaElement) {
        if (container.dataset.worker) {
            JSONEditor.ace.config.setModuleUrl('ace/mode/json_worker', container.dataset.worker)
        }

        const editor = new JSONEditor(container, {
            ...JSON.parse(container.dataset.jsonEditor || '{}'),
            onChange: () => {
                textarea.value = JSON.stringify(editor.get())
            },
        })

        try {
            editor.set(JSON.parse(textarea.value))
        } catch {
            // El formulario ha vuelto con un JSON incorrecto: se enseña tal cual, para corregirlo
            editor.setText(textarea.value)
        }
    }
}
