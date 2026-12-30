const real_fetch = window.fetch

// Sustituye fetch por respuestas de prueba y guarda las peticiones que se hacen
export function mock_fetch(respond) {
    const calls = []
    window.fetch = async (url, options) => {
        calls.push({url: String(url), ...options})
        return respond({url: String(url), ...options})
    }
    return calls
}

export function reset() {
    window.fetch = real_fetch
    document.body.innerHTML = ''
}

export const json = (data, status = 200) => new Response(JSON.stringify(data), {status})

export const wait = () => new Promise((resolve) => setTimeout(resolve, 10))
