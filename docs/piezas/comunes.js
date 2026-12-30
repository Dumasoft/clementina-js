// Lo que usan otras piezas por dentro. Se importa desde TypeScript, no se arranca con la página
CATALOGO.piezas.push(
{
    id: 'peticion', nombre: 'Peticiones al servidor', clase: 'send_request', grupo: 'Para programar', en: ['bookriders', 'dumasoft'],
    archivos: ['util/request'],
    nota: 'Hace una petición con el token CSRF y devuelve el JSON de la respuesta, o <code>null</code> si viene vacía. Lanza un error si el servidor falla o si la dirección es de otro sitio.',
    datos: [
        ['method', '<code>GET</code>, <code>POST</code>, <code>PATCH</code> o <code>DELETE</code>.'],
        ['url', 'De este mismo sitio: el token no debe salir a otro dominio.'],
        ['data', 'Opcional. Se envía como un formulario, siempre con textos.'],
    ],
    necesita: 'La página tiene que llevar <code>{% csrf_token %}</code>.',
    servidor: () => ({json: {guardado: true}}),
    uso: `import {send_request} from '../../util/request'

try {
    const respuesta = await send_request<{guardado: boolean}>('POST', '/tareas/1/', {done: 'true'})
} catch (error) {
    // El servidor ha fallado o la dirección no es de este sitio
}`,
    html: `
<input type="hidden" name="csrfmiddlewaretoken" value="token-de-ejemplo">
<button type="button" class="btn btn--primary btn--book" data-ir="tareas/1/">Enviar</button>
<button type="button" class="btn btn--gray btn--book" data-ir="https://otro-sitio.example/">Enviar a otro sitio</button>
<p id="respuesta" role="status"></p>`,
    iniciar: ({send_request}) => {
        for (const boton of document.querySelectorAll('[data-ir]')) {
            boton.addEventListener('click', async () => {
                const texto = await send_request('POST', boton.dataset.ir, {done: 'true'})
                    .then((json) => `Respuesta: ${JSON.stringify(json)}`, (error) => `Error: ${error.message}`)
                document.getElementById('respuesta').textContent = texto
            })
        }
    },
},
{
    id: 'aviso', nombre: 'Aviso de error', clase: 'show_error', grupo: 'Para programar', en: ['bookriders', 'dumasoft'],
    archivos: ['util/functions'],
    nota: 'Pone un aviso al principio de un elemento, en lugar del que hubiera. El mensaje va como texto: puede llevar datos del usuario.',
    datos: [['container', 'El elemento. Si no existe, no hace nada.'], ['message', 'El mensaje.']],
    uso: `import {show_error} from '../../util/functions'

show_error(document.getElementById('zona'), 'No se ha podido guardar.')`,
    html: `
<button type="button" class="btn btn--primary btn--book" id="fallar">Provocar un error</button>
<div id="zona"></div>`,
    iniciar: ({show_error}) => document.getElementById('fallar').addEventListener('click', () =>
        show_error(document.getElementById('zona'), 'No se ha podido guardar.')),
},
{
    id: 'mismo-sitio', nombre: 'Comprobar una dirección', clase: 'is_same_origin', grupo: 'Para programar', en: ['bookriders', 'dumasoft'],
    archivos: ['util/functions'],
    nota: 'Dice si una dirección, completa o relativa, es de este mismo sitio. Úsala antes de abrir o descargar una que venga de los datos.',
    datos: [['url', 'La dirección. Las que no son de una web, como <code>javascript:</code>, dan siempre <code>false</code>.']],
    uso: `import {is_same_origin} from '../../util/functions'

if (is_same_origin(url)) {
    location.href = url
}`,
    html: `<ul id="direcciones"></ul>`,
    iniciar: ({is_same_origin}) => {
        for (const url of ['/notas/1/', 'https://otro-sitio.example/', 'javascript:alert(1)']) {
            const fila = document.createElement('li')
            fila.textContent = `${url} → ${is_same_origin(url)}`
            document.getElementById('direcciones').append(fila)
        }
    },
},
{
    id: 'modal', nombre: 'Ventana modal', clase: 'Modal', grupo: 'Para programar', en: ['bookriders'],
    archivos: ['elements/modal/modal'], alto: 420,
    nota: 'La base de las ventanas: se abre al crearla y se cierra con <code>#close</code>. Para hacer una nueva se hereda de ella, como <code>NoteModal</code>.',
    datos: [
        ['template', 'El HTML de la ventana. Tiene que ser una plantilla propia, nunca datos del usuario.'],
        ['title', 'El título. Va como texto en <code>.modal--title h1</code>.'],
        ['close()', 'La cierra.'],
        ['show_error(mensaje)', 'Pone un aviso en <code>.modal--message</code>.'],
        ['find(), on_click()', 'Para las clases que heredan: buscan dentro de la ventana y escuchan sus botones.'],
    ],
    uso: `import {Modal} from '../elements/modal/modal'

const ventana = new Modal(PLANTILLA, 'Título')
ventana.show_error('No se ha podido guardar.')
ventana.close()`,
    html: `<button type="button" class="btn btn--primary btn--book" id="abrir">Abrir la ventana</button>`,
    iniciar: ({Modal}) => document.getElementById('abrir').addEventListener('click', () => new Modal(`
<div class="modal">
    <div class="modal--general">
        <div class="modal--header">
            <div class="modal--title"><h1></h1></div>
            <div class="modal--options"><span id="close"><i class="fa-solid fa-xmark"></i></span></div>
        </div>
        <div class="modal--content"><p>Contenido de la ventana.</p></div>
        <div class="modal--message"></div>
    </div>
</div>`, 'Una ventana')),
},
)
