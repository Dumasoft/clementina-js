// Monta una pieza: CSS del proyecto, HTML del ejemplo y el código de verdad de la librería. Habla con el catálogo por mensajes,
// porque al abrir los ficheros sin servidor el navegador no deja que una página toque la otra
(async () => {
    const datos = new URLSearchParams(location.search)
    const proyecto = CATALOGO.proyectos[datos.get('proyecto')]
    const pieza = CATALOGO.piezas.find((p) => p.id === datos.get('pieza'))
    if (!proyecto || !pieza) return

    const avisar = (mensaje) => parent.postMessage({ejemplo: location.search, ...mensaje}, '*')
    window.addEventListener('error', (e) => avisar({error: e.message}))
    window.addEventListener('unhandledrejection', (e) => avisar({error: String(e.reason)}))

    // El catálogo de tofe-css: la carpeta de al lado en el ordenador y el otro repositorio en GitHub Pages
    const tofe = location.hostname.endsWith('github.io') ? '../tofe-css' : '../../tofe-css/docs'
    const admin = pieza.ctx === 'admin'
    const css = [
        ...(admin ? ['django/base'] : []),
        ...proyecto.css[admin ? 'admin' : 'web'].map((hoja) => `publicado/${datos.get('proyecto')}/style/${hoja}`),
        'fontawesome/css/all.min', 'fontawesome/css/catalogo',
        ...(admin ? (pieza.css || []).map((hoja) => `django/${hoja}`) : []),
    ]
    const cargar = (etiqueta, atributos) => new Promise((resolve) => {
        const elemento = Object.assign(document.createElement(etiqueta), atributos)
        elemento.onload = () => resolve(true)
        elemento.onerror = () => resolve(false)
        document.head.append(elemento)
    })
    const hojas = await Promise.all(css.map((hoja) => cargar('link', {rel: 'stylesheet', href: `${tofe}/${hoja}.css`})))
    if (hojas.includes(false)) avisar({sinEstilos: true})
    document.head.insertAdjacentHTML('beforeend', `<style>
        html, body { min-height: 0 !important; height: auto !important; }
        body { margin: 0 !important; display: block !important; }
        #muestra { box-sizing: border-box; padding: ${pieza.suelto ? 0 : '24px'}; display: flow-root; }
        #container, #content { height: auto !important; min-width: 0 !important; min-height: 0 !important; padding: 0 !important; margin: 0 !important; }
    </style>`)

    document.body.className = [proyecto.clase[admin ? 'admin' : 'web'], pieza.cuerpo].filter(Boolean).join(' ')
    const html = admin ? `<div id="container"><div id="content" class="colM">${pieza.html}</div></div>` : pieza.html
    document.body.insertAdjacentHTML('afterbegin', `<div id="muestra">${html}</div>`)

    // Los enlaces y formularios de los ejemplos no llevan a ningún sitio
    document.addEventListener('click', (e) => { if (e.target.closest('a')) e.preventDefault() })
    document.addEventListener('submit', (e) => e.preventDefault())

    // Servidor de mentira: responde lo que diga la pieza y enseña la petición en el catálogo
    window.fetch = async (url, {method = 'GET', body} = {}) => {
        const campos = Object.fromEntries(body || [])
        delete campos.csrfmiddlewaretoken
        const {estado = 200, json} = pieza.servidor?.({metodo: method, url: String(url), campos}) || {estado: 404}
        avisar({peticion: {metodo: method, url: String(url), campos, estado}})
        return new Response(json ? JSON.stringify(json) : null, {status: estado})
    }

    for (const libreria of pieza.librerias || []) await cargar('script', {src: `librerias/${libreria}.js`})
    if (!await cargar('script', {src: 'generado/clementina.js'})) {
        avisar({error: 'Falta docs/generado/clementina.js: ejecuta «pnpm run docs»'})
        return
    }

    pieza.antes?.()
    if (pieza.iniciar) await pieza.iniciar(Clementina)
    else new Clementina[pieza.clase](document)

    const muestra = document.getElementById('muestra')
    const medir = () => avisar({alto: pieza.alto || Math.ceil(muestra.getBoundingClientRect().height)})
    new ResizeObserver(medir).observe(muestra)
    medir()
    avisar({listo: true})
})()
