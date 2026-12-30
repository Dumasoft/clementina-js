/**
 * Ficha de un libro personal: alterna entre ver sus datos y editarlos.
 */
export class Book {
    constructor() {
        const data = document.getElementById('book-data')
        const form = document.getElementById('book-form')
        const submit = document.getElementById('submit-form')
        const button_edit = document.getElementById('edit-personal-book')

        if (!data || !form || !submit) {
            return
        }

        const show = (editing: boolean) => {
            data.style.display = editing ? 'none' : 'grid'
            form.style.display = editing ? 'block' : 'none'
            submit.style.display = editing ? 'flex' : 'none'
        }

        // Sin botón de editar, como en el admin, el formulario está siempre a la vista
        if (button_edit) {
            form.style.display = 'none'
            submit.style.display = 'none'
            button_edit.addEventListener('click', (event) => {
                event.preventDefault()
                show(true)
            })
        }

        document.getElementById('close-edit')?.addEventListener('click', (event) => {
            event.preventDefault()
            show(false)
        })
    }
}
