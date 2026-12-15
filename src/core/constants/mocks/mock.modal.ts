export const SIMPLE_MODAL = `
<div class="modal">
    <div class="modal--general modal--normal" id="{{ id_modal }}">
        <div class="modal--header">
            <div class="modal--title">
                <h1>{{ title_modal }}</h1>
            </div>
            <div class="modal--close">
                <a href="#">
                    <i class="fa-solid fa-xmark"></i>
                </a>
            </div>
        </div>
        <div class="modal--content">
            <p>{{ message_modal }}</p>
        </div>
        {{ footer_modal }}
    </div>
</div>
`

export const NOTE_MODAL = `
<div class="modal">
    <div class="modal--general modal--big" id="{{ id_modal }}">
        <div class="modal--header">
            <div class="modal--title">
                <h1>{{ title_modal }}</h1>
            </div>

            <div class="modal--options">
                <span id="option-download">
                    <i class="fa-duotone fa-solid fa-download"></i>
                </span>

                <span id="option-general">
                    <i class="fa-solid fa-ellipsis-vertical"></i>
                </span>

                <span id="close">
                    <i class="fa-solid fa-xmark"></i>
                </span>

                <div class="context-menu" id="general-options-modal" style="display: none">
                    <button class="menu-item">
                        <i class="fa-regular fa-copy"></i>
                        <span class="menu-label">Duplicar</span>
                    </button>

                    <button class="menu-item">
                        <i class="fa-duotone fa-solid fa-box-archive"></i>
                        <span class="menu-label">Archivar</span>
                    </button>

                    <button class="menu-item danger" id="delete-note">
                        <i class="fa-duotone fa-solid fa-trash"></i>
                        <span class="menu-label">Eliminar</span>
                    </button>
                </div>

                <div class="context-menu" id="download-options-modal" style="display: none">
                    <button class="menu-item" id="download-pdf">
                        <i class="fa-duotone fa-solid fa-file-pdf"></i>
                        <span class="menu-label">Descargar pdf</span>
                    </button>

                    <button class="menu-item" id="download-doc">
                        <i class="fa-duotone fa-solid fa-file-doc"></i>
                        <span class="menu-label">Descargar docx</span>
                    </button>

                    <button class="menu-item" id="download-md">
                        <i class="fa-duotone fa-solid fa-file-lines"></i>
                        <span class="menu-label">Descargar markdown</span>
                    </button>
                </div>
            </div>
        </div>
        <div class="modal--content">
            <input type="hidden" name="id">
            <input type="hidden" name="parent">
            <div class="book-field">
                <label class="required" for="id_title">Título:</label>
                <input type="text" name="title" id="id_title">
                <span></span>
            </div>

            <div class="book-field">
                <label class="required" for="id_order">Orden:</label>
                <input type="number" name="order" id="id_order">
                <span></span>
            </div>

            <div class="book-field">
                <label for="id_text">Título:</label>

                <div class="editormd">
                    <ul class="editormd--tabs">
                        <li class="active" data-md-tab="editor">Editor</li>
                        <li data-md-tab="preview">Previsualización</li>
                    </ul>
                    <div class="editormd--pane active" data-md-pane="editor">
                        <ul class="editormd--toolbar">
                            <li><a href="#" title="Título" data-md-line="# "><i class="fa-solid fa-h"></i></a></li>
                            <li><a href="#" title="Negrita" data-md-before="**"><i class="fa-solid fa-bold"></i></a></li>
                            <li><a href="#" title="Cursiva" data-md-before="_"><i class="fa-solid fa-italic"></i></a></li>
                            <li><a href="#" title="Cita" data-md-line="> "><i class="fa-solid fa-block-quote"></i></a></li>
                            <li><a href="#" title="Código" data-md-before="\`\`\`"><i class="fa-solid fa-code"></i></a></li>
                            <li><a href="#" title="Lista" data-md-line="- "><i class="fa-solid fa-list"></i></a></li>
                            <li><a href="#" title="Lista numerada" data-md-line="1. "><i class="fa-sharp fa-solid fa-list-ol"></i></a></li>
                            <li><a href="#" title="Lista de tareas" data-md-line="- [ ] "><i class="fa-sharp fa-solid fa-list-check"></i></a></li>
                            <li><a href="#" title="Autor" data-md-before='<span style="color: #B079AB">**' data-md-after="**</span>"><i class="fa-solid fa-at"></i></a></li>
                            <li><a href="#" title="Cita destacada" data-md-before='<span style="color: #4A9A6E">**' data-md-after="**</span>"><i class="fa-duotone fa-quote-left"></i></a></li>
                        </ul>
                        <textarea name="text" id="id_text"></textarea>
                    </div>
                    <div class="editormd--pane editormd--preview" data-md-pane="preview"></div>
                </div>
            </div>
        </div>

        {{ footer_modal }}
    </div>
</div>
`

export const SIMPLE_MODAL_FOOTER = `
<div class="modal--footer">
    <div class="modal--buttons">
        <button class="btn btn--secondary" id="modal-acept">Aceptar</button>
        <button class="btn btn--danger" id="modal-cancel">Cancelar</button>
    </div>
</div>
`

export const NOTE_MODAL_FOOTER = `
<div class="modal--footer">
    <div class="modal--buttons">
        <button class="btn btn--book btn--primary" id="modal-acept">Guardar</button>
        <button class="btn btn--book btn--danger" id="modal-cancel">Cancelar</button>
    </div>
</div>
`
