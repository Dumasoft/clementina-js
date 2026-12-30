// Piezas de las páginas públicas. Los campos de cada una se explican en el README
CATALOGO.piezas.push(
{
    id: 'menu', nombre: 'Menú del móvil', clase: 'Menu', grupo: 'Web', en: ['bookriders', 'dumasoft'],
    archivos: ['elements/menu/menu'], movil: true, suelto: true, alto: 260,
    nota: 'Abre y cierra <code>#menu-movil</code> al pulsar <code>#display-menu</code>.',
    datos: [
        ['#display-menu', 'El botón.'],
        ['#menu-movil', 'El menú. Empieza oculto por el CSS.'],
    ],
    html: `
<header>
    <nav class="menu menu--black">
        <ul class="o-list o-list--horizontal menu--smarthphone">
            <li id="display-menu"><a href="#" aria-label="Menú"><i class="fad fa-ellipsis-h"></i></a></li>
        </ul>
    </nav>
    <nav class="menu menu--movil" id="menu-movil">
        <ul class="o-list menu--smarthphone">
            <li><a href="#">Inicio</a></li>
            <li><a href="#">Contacto</a></li>
        </ul>
    </nav>
</header>`,
},
{
    id: 'menu-accesible', nombre: 'Menú desplegable accesible', clase: 'DisclosureMenu', grupo: 'Web', en: ['hispt'],
    archivos: ['elements/menu/disclosure.menu'], movil: true, suelto: true, alto: 420,
    nota: 'Menú del móvil que se maneja también con el teclado. Se cierra con el botón, con Escape, al pulsar un enlace y al ensanchar la ventana.',
    uso: 'DisclosureMenu.init(document)',
    iniciar: ({DisclosureMenu}) => DisclosureMenu.init(document),
    datos: [
        ['data-menu', 'El contenedor. Recibe la clase <code>is-open</code> al abrir, y el <code>body</code>, <code>menu-open</code>.'],
        ['data-menu-close-above', 'Ancho a partir del cual el menú se cierra solo.'],
        ['data-menu-toggle', 'El botón. Su <code>aria-controls</code> es el id del menú.'],
        ['data-label-open, data-label-close', 'Texto del botón en cada estado. Se escribe en <code>data-menu-label</code>.'],
        ['data-menu-ready', 'Lo pone la librería al cargar. El CSS solo pliega el menú si está, así que sin JavaScript se ve entero.'],
    ],
    html: `
<header class="hispt-header" data-menu data-menu-close-above="47.5rem">
    <div class="hispt-header__inner">
        <a href="#" class="hispt-header__logo">HISPT</a>
        <nav class="hispt-header__nav" id="menu-principal" aria-label="Principal">
            <ul>
                <li><a href="#">Artículos</a></li>
                <li><a href="#">Recursos</a></li>
                <li><a href="#">Herramientas</a></li>
            </ul>
        </nav>
        <button type="button" class="hispt-header__toggle" data-menu-toggle aria-controls="menu-principal" aria-expanded="false"
                data-label-open="Menú" data-label-close="Cerrar">
            <span class="hispt-header__icon" aria-hidden="true"></span>
            <span data-menu-label>Menú</span>
        </button>
    </div>
</header>`,
},
{
    id: 'copiar', nombre: 'Botón de copiar', clase: 'CopyButton', grupo: 'Web', en: ['dumasoft'],
    archivos: ['elements/copy/copy.button'],
    nota: 'Copia un texto al portapapeles y cambia el icono un momento para avisar.',
    datos: [['data-copy', 'El texto que se copia.']],
    html: `
<div class="catalog-install">
    <code>pip install editormd</code>
    <button type="button" class="catalog-install__copy" data-copy="pip install editormd" title="Copiar" aria-label="Copiar">
        <i class="fa-regular fa-copy"></i>
    </button>
</div>`,
},
{
    id: 'conversor', nombre: 'Conversor de números', clase: 'Conversor', grupo: 'Web', en: ['hispt'],
    archivos: ['elements/tools/conversor'],
    nota: 'De momento solo filtra lo que se escribe, según el tipo elegido, y lo repite debajo: <b>todavía no convierte</b>.',
    datos: [
        ['#number-conversor', 'El campo. Su <code>data-type</code> es <code>arabic</code> (solo cifras) o <code>roman</code> (solo I, V, X, L, C, D y M).'],
        ['name="conversor"', 'Las opciones. Al cambiar, vacían el campo y ponen el <code>data-type</code>.'],
        ['#result-number', 'Dónde se escribe el resultado.'],
    ],
    html: `
<label><input type="radio" name="conversor" value="arabic" checked> Arábigo - Romano</label>
<label><input type="radio" name="conversor" value="roman"> Romano - Arábigo</label>
<p><input type="text" id="number-conversor" data-type="arabic" aria-label="Número"></p>
<p>Resultado: <b id="result-number"></b></p>`,
},
{
    id: 'modo-oscuro', nombre: 'Modo oscuro', clase: 'Layout', grupo: 'Web', en: ['bookriders', 'dumasoft'],
    archivos: ['elements/layout/layout'],
    nota: 'Al cargar la página, pone la clase <code>dark-theme</code> si el modo guardado es el oscuro. Solo lo lee: ahora ningún proyecto tiene un botón que lo guarde.',
    datos: [['localStorage: mode-web', '<code>dark</code> para el modo oscuro. Cualquier otro valor deja el claro.']],
    antes: () => {
        // Un almacén de mentira: el de verdad lo comparten todos los ejemplos
        Object.defineProperty(window, 'localStorage', {value: {getItem: () => 'dark'}})
    },
    html: `<h2>Página en modo oscuro</h2><p>Aquí <code>mode-web</code> vale <code>dark</code>.</p>`,
},
)
