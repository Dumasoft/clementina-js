(() => {
    const $ = (id) => document.getElementById(id)
    const nodo = (html) => {
        const plantilla = document.createElement('template')
        plantilla.innerHTML = html.trim()
        return plantilla.content.firstElementChild
    }
    const escapar = (texto) => texto.replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c])
    const local = ['', 'localhost', '127.0.0.1'].includes(location.hostname)
    const fuente = local ? '../src/core' : 'https://github.com/Dumasoft/clementina-js/blob/master/src/core'

    let proyecto = 'bookriders'
    const actuales = () => CATALOGO.piezas.filter((pieza) => pieza.en.includes(proyecto))

    // Cada ejemplo se carga cuando se acerca a la pantalla
    const vigia = new IntersectionObserver((entradas) => entradas.forEach(({isIntersecting, target}) => {
        if (!isIntersecting) return
        vigia.unobserve(target)
        target.src = target.dataset.src
    }), {rootMargin: '600px'})

    // Los ejemplos avisan de su alto, de las peticiones que hacen y de los errores
    window.addEventListener('message', ({data, source}) => {
        const marco = [...document.querySelectorAll('.ficha iframe')].find((m) => m.contentWindow === source)
        if (!marco || !data?.ejemplo) return
        const registro = marco.closest('.ficha').querySelector('.ficha__registro')
        const apuntar = (texto, clase = '') => {
            const linea = document.createElement('li')
            linea.textContent = texto
            linea.className = clase
            registro.append(linea)
            registro.hidden = false
            registro.scrollTop = registro.scrollHeight
        }

        if (data.alto) marco.style.height = `${data.alto}px`
        if (data.listo) marco.dataset.listo = ''
        if (data.error) apuntar(data.error, 'error')
        if (data.sinEstilos) apuntar('Falta el CSS de tofe-css: clónalo junto a clementina-js.', 'error')
        if (data.peticion) {
            const {metodo, url, campos, estado} = data.peticion
            apuntar(`${metodo} ${url} ${Object.keys(campos).length ? JSON.stringify(campos) : ''} → ${estado}`)
        }
    })

    async function copiar(texto) {
        try {
            await navigator.clipboard.writeText(texto)
            return true
        } catch {
            // Sin permiso para el portapapeles (por ejemplo, al abrir el archivo directamente)
            const area = document.createElement('textarea')
            area.value = texto
            document.body.append(area)
            area.select()
            const hecho = document.execCommand('copy')
            area.remove()
            return hecho
        }
    }

    function ficha(pieza) {
        const id = `${proyecto}/${pieza.id}`
        const codigo = pieza.html.trim()
        const uso = pieza.uso || `new ${pieza.clase}()`
        const parrafo = (titulo, texto) => texto ? `<p><b>${titulo}</b> ${texto}</p>` : ''
        const src = `ejemplo.html?proyecto=${proyecto}&pieza=${pieza.id}`
        const seccion = nodo(`<section class="ficha" id="${id}">
            <header class="ficha__cabecera">
                <h3><a href="#${id}">${pieza.nombre}</a> <code>${pieza.clase}</code></h3>
                <p>${pieza.nota}</p>
            </header>
            <div class="ficha__muestra${pieza.movil ? ' ficha__muestra--movil' : ''}">
                <iframe title="${pieza.nombre}" data-src="${escapar(src)}" allow="clipboard-write *"></iframe>
            </div>
            <ol class="ficha__registro" aria-label="Lo que hace el ejemplo" role="log" hidden></ol>
            <div class="ficha__datos">
                <dl>${pieza.datos.map(([nombre, texto]) => `<div><dt><code>${nombre}</code></dt><dd>${texto}</dd></div>`).join('')}</dl>
                ${parrafo('Peticiones.', pieza.peticiones)}
                ${parrafo('Necesita.', pieza.necesita)}
            </div>
            <details class="ficha__codigo"><summary>Ver el HTML</summary><pre><code>${escapar(codigo)}</code></pre></details>
            <details class="ficha__codigo"><summary>Ver el TypeScript</summary><pre><code>${escapar(uso)}</code></pre></details>
            <footer class="ficha__pie">
                <div class="ficha__archivos">${pieza.archivos.map((ruta) => `<a href="${fuente}/${ruta}.ts">${ruta}.ts</a>`).join('')}</div>
                <div class="ficha__botones">
                    <button type="button" data-accion="reiniciar">Reiniciar</button>
                    <button type="button" data-accion="copiar">Copiar HTML</button>
                </div>
            </footer>
        </section>`)

        const marco = seccion.querySelector('iframe')
        vigia.observe(marco)
        seccion.querySelector('[data-accion=reiniciar]').addEventListener('click', () => {
            const registro = seccion.querySelector('.ficha__registro')
            registro.replaceChildren()
            registro.hidden = true
            marco.src = marco.dataset.src
        })
        const boton = seccion.querySelector('[data-accion=copiar]')
        boton.addEventListener('click', async () => {
            boton.textContent = await copiar(codigo) ? 'Copiado' : 'No se ha podido copiar'
            setTimeout(() => { boton.textContent = 'Copiar HTML' }, 1500)
        })
        return seccion
    }

    function filtrar() {
        const texto = $('buscar').value.trim().toLowerCase()
        const visibles = new Set(actuales()
            .filter((p) => [p.nombre, p.clase, p.html, p.nota, p.archivos, p.datos].join(' ').toLowerCase().includes(texto))
            .map((p) => `${proyecto}/${p.id}`))
        document.querySelectorAll('.ficha').forEach((f) => { f.hidden = !visibles.has(f.id) })
        document.querySelectorAll('#indice li').forEach((li) => { li.hidden = !visibles.has(li.dataset.id) })
        document.querySelectorAll('#indice section, .grupo').forEach((g) => { g.hidden = !g.querySelector('li:not([hidden]), .ficha:not([hidden])') })
        document.querySelector('.sin-resultados').hidden = visibles.size > 0
    }

    function pintar() {
        vigia.disconnect()
        const {nombre, archivo} = CATALOGO.proyectos[proyecto]
        $('proyectos').innerHTML = Object.entries(CATALOGO.proyectos).map(([clave, p]) =>
            `<a href="#${clave}"${clave === proyecto ? ' aria-current="page"' : ''}>${p.nombre}</a>`).join('')
        $('piezas').replaceChildren(nodo(`<p class="entrada">Lo que carga ${nombre}, funcionando con el código de la librería.
            Cada pieza busca su HTML en la página y, si no está, no hace nada. Se arrancan todas en
            <a href="${fuente}/${archivo}.ts">${archivo}.ts</a>.</p>`))
        $('indice').replaceChildren()
        for (const grupo of CATALOGO.grupos) {
            const lista = actuales().filter((p) => p.grupo === grupo)
            if (!lista.length) continue
            const seccion = nodo(`<div class="grupo"><h2>${grupo}</h2></div>`)
            seccion.append(...lista.map(ficha))
            $('piezas').append(seccion)
            $('indice').append(nodo(`<section><h2>${grupo}</h2><ul>${lista.map(({id, nombre}) =>
                `<li data-id="${proyecto}/${id}"><a href="#${proyecto}/${id}">${nombre}</a></li>`).join('')}</ul></section>`))
        }
        $('piezas').append(nodo('<p class="sin-resultados" hidden>Ninguna pieza coincide con la búsqueda.</p>'))
        filtrar()
    }

    // La dirección guarda el proyecto y la pieza: #dumasoft/copiar
    function ir() {
        const [nuevo, id] = decodeURIComponent(location.hash.slice(1)).split('/')
        const cambia = CATALOGO.proyectos[nuevo] && nuevo !== proyecto
        if (cambia) {
            proyecto = nuevo
            pintar()
        }
        if (id) $(`${proyecto}/${id}`)?.scrollIntoView()
        else if (cambia) window.scrollTo(0, 0)
    }

    $('buscar').addEventListener('input', filtrar)
    window.addEventListener('hashchange', ir)
    pintar()
    ir()
})()
