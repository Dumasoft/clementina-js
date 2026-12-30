import {get_csrf, is_same_origin} from './functions'

type Method = 'GET' | 'POST' | 'PATCH' | 'DELETE'

/**
 * Hace una petición a este sitio con el token CSRF y devuelve el JSON de la respuesta, o null si no trae contenido.
 */
export async function send_request<T = unknown>(
    method: Method,
    url: string,
    data?: Record<string, string>
): Promise<T | null> {
    // La petición lleva el token CSRF: no debe salir a otro dominio
    if (!is_same_origin(url)) {
        throw new Error('La petición no es de este sitio')
    }

    const token = get_csrf()
    let body: FormData | undefined

    if (data) {
        body = new FormData()
        for (const [name, value] of Object.entries({...data, csrfmiddlewaretoken: token})) {
            body.append(name, value)
        }
    }

    const response = await fetch(url, {
        method,
        body,
        headers: {'X-CSRFToken': token, 'X-Requested-With': 'XMLHttpRequest'},
    })

    if (!response.ok) {
        throw new Error(`Error ${response.status} en la petición`)
    }

    return response.status === 204 ? null : await response.json()
}
