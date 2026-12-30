// Piezas del admin de Django
CATALOGO.piezas.push(
{
    id: 'fecha', nombre: 'Fecha y hora', clase: 'DatePicker', grupo: 'Admin', en: ['bookriders', 'dumasoft', 'hispt'], ctx: 'admin',
    archivos: ['elements/calendar/date.picker'], librerias: ['flatpickr'], alto: 420, css: ['forms'], cuerpo: 'change-form',
    nota: 'Calendario y reloj en español. También funciona en las filas que se añaden a un formulario con «Agregar otro».',
    uso: 'new DatePicker(document)',
    datos: [
        ['.flatpickr', 'El contenedor del campo.'],
        ['.flatpickr-time-date', 'Campo de fecha, con formato <code>día/mes/año</code>.'],
        ['.flatpickr-time-hour', 'Campo de hora, de 24 horas.'],
        ['data-toggle', 'El icono que abre y cierra. Responde también a Intro y a la barra espaciadora.'],
    ],
    necesita: 'La página carga antes <code>flatpickr.js</code>: lo hace el propio campo de Django.',
    html: `
<div class="flatpickr">
    <input type="text" class="flatpickr-time-date" value="01/10/2026" aria-label="Fecha">
    <a class="input-button" role="button" tabindex="0" aria-label="Abrir calendario" data-toggle>
        <i class="icon-calendar fad fa-calendar-alt"></i>
    </a>
</div>
<div class="flatpickr">
    <input type="text" class="flatpickr-time-hour" value="10:30" aria-label="Hora">
    <a class="input-button" role="button" tabindex="0" aria-label="Elegir hora" data-toggle>
        <i class="icon-calendar fad fa-clock"></i>
    </a>
</div>`,
},
{
    id: 'permisos', nombre: 'Permisos', clase: 'Permissions', grupo: 'Admin', en: ['dumasoft', 'hispt'], ctx: 'admin',
    archivos: ['elements/admin/permissions'], css: ['forms'], cuerpo: 'change-form',
    nota: 'Actualiza el contador de cada aplicación al marcar sus permisos, en usuarios y grupos.',
    uso: 'new Permissions(document)',
    datos: [
        ['.permissions__app', 'Cada aplicación, con sus casillas.'],
        ['.permissions__count', 'Dónde se escribe «3 elegidos».'],
    ],
    html: `
<div class="permissions">
    <details class="permissions__app" open>
        <summary class="permissions__title">Biblioteca <span class="permissions__count">1 elegido</span></summary>
        <table class="permissions__table">
            <thead><tr><th></th><th scope="col">Ver</th><th scope="col">Añadir</th><th scope="col">Eliminar</th></tr></thead>
            <tbody>
                <tr>
                    <th scope="row">Autor</th>
                    <td><input type="checkbox" aria-label="Ver autor" checked></td>
                    <td><input type="checkbox" aria-label="Añadir autor"></td>
                    <td><input type="checkbox" aria-label="Eliminar autor"></td>
                </tr>
            </tbody>
        </table>
    </details>
</div>`,
},
{
    id: 'formularios', nombre: 'Retoques de los formularios', clase: 'ConfigureAdmin', grupo: 'Admin', en: ['bookriders', 'dumasoft'], ctx: 'admin',
    archivos: ['elements/admin/configure.admin'], css: ['forms'], cuerpo: 'change-form',
    nota: 'Tres arreglos en los formularios de Django: cambia los iconos de los campos relacionados y quita el de editar, junta la fecha y la hora, y enseña la imagen elegida antes de guardar.',
    datos: [
        ['.related-widget-wrapper-link', 'Los enlaces que pone Django junto a un campo relacionado.'],
        ['.fieldBox .flatpickr', 'Los campos de fecha y hora, que pasan a un mismo <code>.flatpickr--container</code>.'],
        ['input[type=file]', 'Su <code>data-id</code> es el id de la imagen donde se ve el fichero. Solo el primero de la página.'],
    ],
    html: `
<div class="related-widget-wrapper">
    <select aria-label="Cliente"><option>Ana Prueba</option></select>
    <a class="related-widget-wrapper-link add-related" href="#" title="Añadir"><img alt="Añadir"></a>
    <a class="related-widget-wrapper-link change-related" href="#" title="Editar"><img alt="Editar"></a>
    <a class="related-widget-wrapper-link delete-related" href="#" title="Eliminar"><img alt="Eliminar"></a>
</div>
<p><input type="file" accept="image/*" data-id="foto" aria-label="Foto"></p>
<img id="foto" alt="Aquí se verá la imagen elegida" style="max-width: 160px">`,
},
{
    id: 'json', nombre: 'Editor de JSON', clase: 'JsonEditor', grupo: 'Admin', en: ['dumasoft'], ctx: 'admin',
    archivos: ['elements/editor/json.editor'], librerias: ['jsoneditor'], alto: 380, css: ['forms'], cuerpo: 'change-form',
    nota: 'Edita un campo JSON y marca los errores. Si el formulario vuelve con un JSON incorrecto, enseña lo que se escribió.',
    datos: [
        ['data-json-editor', 'Las opciones de la librería, en JSON.'],
        ['data-worker', 'Dirección de <code>jsoneditor_worker.js</code>, que marca los errores. Va aparte por la CSP.'],
        ['&lt;id&gt;_textarea', 'El campo que se envía. De él sale el valor y en él se guardan los cambios.'],
    ],
    necesita: 'La página carga antes <code>jsoneditor.js</code>: lo hace el widget <code>JSONEditorWidget</code> de Django. Aquí los botones de arriba salen sin icono.',
    antes: () => {
        // Sin servidor, el navegador no deja cargar el revisor aparte: se usa el que lleva dentro la librería
        if (location.protocol === 'file:') delete document.getElementById('parametros').dataset.worker
    },
    html: `
<div id="parametros" data-json-editor='{"mode": "code", "modes": ["code", "tree"]}'
     data-worker="librerias/jsoneditor_worker.js" style="height: 300px"></div>
<textarea id="parametros_textarea" style="display: none">{"fianza": 2, "mascotas": false}</textarea>`,
},
{
    id: 'grafica', nombre: 'Gráfica de actividad', clase: 'ApexChartWeb', grupo: 'Admin', en: ['dumasoft'], ctx: 'admin',
    archivos: ['elements/charts/apex.chart.web'], alto: 320,
    nota: 'Tareas creadas y terminadas, en la portada del admin. Si no se puede cargar, lo dice en su sitio.',
    uso: 'new ApexChartWeb().get_evolution()',
    iniciar: ({ApexChartWeb}) => new ApexChartWeb().get_evolution(),
    datos: [
        ['#chart-evolution', 'Dónde se dibuja.'],
        ['#chart-evolution-data', 'Los datos, en JSON (<code>json_script</code> de Django): <code>categories</code> (fechas), <code>created</code> y <code>done</code>.'],
        ['unit', '<code>day</code>, <code>week</code> o <code>month</code>. Cambia cómo se escriben las fechas.'],
        ['--principal-color, --secondary-color', 'Los colores: salen del tema.'],
    ],
    necesita: 'ApexCharts pesa unos 500 KB: webpack lo deja en un fichero aparte y solo se descarga en las páginas con gráfica.',
    html: `
<div id="chart-evolution"></div>
<script id="chart-evolution-data" type="application/json">
    {"unit": "day", "categories": ["2026-10-01", "2026-10-02", "2026-10-03", "2026-10-04", "2026-10-05"],
     "created": [2, 5, 3, 6, 4], "done": [1, 2, 4, 3, 5]}
</script>`,
},
{
    id: 'tareas', nombre: 'Lista de tareas', clase: 'Todo', grupo: 'Admin', en: ['dumasoft'], ctx: 'admin',
    archivos: ['elements/todo/todo'],
    nota: 'Marca o desmarca una tarea en el servidor sin recargar. Si falla, la casilla y el contador vuelven a como estaban: pruébalo con la última.',
    datos: [
        ['#list-notes .check-note', 'Cada casilla. Su <code>data-url</code> es la dirección de la tarea.'],
        ['data-panel-pending', 'El contador de pendientes.'],
        ['.is-done', 'Clase que recibe la fila de una tarea hecha.'],
        ['csrfmiddlewaretoken', 'La página tiene que llevar <code>{% csrf_token %}</code>.'],
    ],
    servidor: ({url}) => url.endsWith('error/') ? {estado: 500} : {estado: 204},
    peticiones: 'Envía <code>POST</code> con <code>done</code> (<code>true</code> o <code>false</code>).',
    html: `
<p>Pendientes: <b data-panel-pending>3</b></p>
<section class="admin-panel__card admin-panel__card--tasks" id="list-notes">
    <input type="hidden" name="csrfmiddlewaretoken" value="token-de-ejemplo">
    <ul class="admin-panel__tasks">
        <li class="admin-panel__task">
            <label class="admin-panel__check">
                <input type="checkbox" class="check-note" data-url="tareas/1/" aria-label="Marcar «Revisar contrato» como hecha">
                <span class="admin-panel__checkmark"><i class="fa-solid fa-check"></i></span>
            </label>
            <a class="admin-panel__task-title" href="#">Revisar contrato</a>
        </li>
        <li class="admin-panel__task">
            <label class="admin-panel__check">
                <input type="checkbox" class="check-note" data-url="tareas/error/" aria-label="Marcar «Esta falla» como hecha">
                <span class="admin-panel__checkmark"><i class="fa-solid fa-check"></i></span>
            </label>
            <a class="admin-panel__task-title" href="#">Esta falla al guardar</a>
        </li>
    </ul>
</section>`,
},
)
