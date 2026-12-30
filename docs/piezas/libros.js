// Piezas de Book Riders
{
    const boton = (texto, id) => `<span class="btn btn--primary btn--book btn-new-note" data-id="${id}" data-url="notas/">${texto}</span>`
    const nota = (id, titulo, texto) => `
<div class="note">
    <div class="note--header">
        <i class="icon--note fa-duotone fa-light fa-note-sticky"></i>
        <h1>${titulo}</h1>
        <div class="edit--form">
            <span class="edit--note" data-id="${id}" data-order="1" data-title="${titulo}" data-text="${texto}" data-urlnote="notas/${id}/">
                <i class="fa-duotone fa-solid fa-pen-to-square"></i>
            </span>
        </div>
    </div>
    <div class="note--text"><p>${texto}</p></div>
</div>`
    // Lo que devuelve el servidor de Django (list_notes.html)
    const lista = `
<div class="notes--header"><div class="library--add">${boton('Añadir nota', '')}</div></div>
<div class="notes">
    ${nota(1, 'La carta como confesión', 'Adriano escribe para entenderse.')}
    <div class="sub--notes">
        ${boton('Añadir subnota', 1)}
        <div class="show-subnotes"><span><i class="fa-solid fa-chevron-up"></i></span></div>
        <div class="subnotes--list" style="display: none">${nota(2, 'Animula', 'El poema del final.')}</div>
    </div>
</div>`

    CATALOGO.piezas.push(
    {
        id: 'notas', nombre: 'Notas de un libro', clase: 'Note', grupo: 'Libros y notas', en: ['bookriders'], ctx: 'admin',
        archivos: ['notes/note', 'notes/note.modal', 'notes/note.template'], alto: 720, css: ['forms'],
        nota: 'Carga las notas y permite crearlas, editarlas y borrarlas en una ventana, sin recargar. Si algo falla, la ventana sigue abierta para no perder lo escrito. Borrar no pide confirmación.',
        datos: [
            ['#list_notes', 'Dónde va la lista. Su <code>data-url</code> devuelve <code>{"html": "…"}</code>.'],
            ['#book-data', 'Su <code>data-id</code> es el libro de las notas nuevas.'],
            ['.btn-new-note', 'Crear. <code>data-url</code> es la dirección y <code>data-id</code>, la nota de la que cuelga (vacío si es principal).'],
            ['.edit--note', 'Editar. Lleva los datos de la nota, <code>data-urlnote</code> para guardarla y <code>data-urlpdf</code>, <code>data-urldoc</code> y <code>data-urlmd</code> para descargarla.'],
            ['.show-subnotes', 'Pliega y despliega las subnotas (<code>.subnotes--list</code>).'],
            ['#notes-downloads', 'Opcional. Se oculta si el libro no tiene notas.'],
        ],
        necesita: 'La lista llega como HTML y se pone tal cual: el servidor tiene que limpiarla antes. Los botones del editor de texto son de la librería <code>editormd</code>: aquí salen sin estilo y no funcionan.',
        peticiones: 'Usa <code>GET</code> para la lista, <code>POST</code> para crear, <code>PATCH</code> para editar y <code>DELETE</code> para borrar. Aquí el servidor es de mentira: la lista no cambia.',
        servidor: ({metodo}) => metodo === 'GET' ? {json: {html: lista}} : {estado: 204},
        html: `
<input type="hidden" name="csrfmiddlewaretoken" value="token-de-ejemplo">
<div id="book-data" data-id="7"></div>
<div id="list_notes" data-url="notas/libro/7/"></div>`,
    },
    {
        id: 'libro', nombre: 'Ficha de un libro', clase: 'Book', grupo: 'Libros y notas', en: ['bookriders'],
        archivos: ['library/book'],
        nota: 'Alterna entre ver los datos de un libro y editarlos. Sin el botón de editar, el formulario está siempre a la vista.',
        datos: [
            ['#book-data', 'Los datos.'],
            ['#book-form, #submit-form', 'El formulario y sus botones.'],
            ['#edit-personal-book, #close-edit', 'Los botones para empezar y dejar de editar.'],
        ],
        html: `
<a href="#" id="edit-personal-book" class="btn btn--primary btn--book">Editar</a>
<div id="book-data"><p>Memorias de Adriano, de Marguerite Yourcenar</p></div>
<div id="book-form"><p><input type="text" value="Memorias de Adriano" aria-label="Título"></p></div>
<div id="submit-form"><a href="#" id="close-edit" class="btn btn--gray btn--book">Cancelar</a></div>`,
    },
    {
        id: 'subnotas', nombre: 'Subnotas de la presentación', clase: 'Editor', grupo: 'Libros y notas', en: ['bookriders'],
        archivos: ['elements/editor/editor'],
        nota: 'Pliega y despliega el contenido de cada subnota al presentar una nota.',
        datos: [
            ['.show-content-lector', 'El botón. Tiene que estar tres niveles por debajo de la subnota.'],
            ['.presentation-grid--content', 'Lo que se pliega.'],
        ],
        html: `
<div class="presentation-grid--children">
    <div class="presentation-grid--header">
        <div class="presentation-grid--header--actions">
            <div class="show-content-lector"><i class="fa-solid fa-chevron-down"></i></div>
        </div>
        <h2>Animula vagula blandula</h2>
    </div>
    <div class="presentation-grid--content"><p>El poema con el que se despide el emperador.</p></div>
</div>`,
    },
    )
}
