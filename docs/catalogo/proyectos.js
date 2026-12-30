// El CSS de cada proyecto sale del catálogo de tofe-css. El orden importa: es el de sus plantillas
window.CATALOGO = {
    piezas: [],
    // Orden de los grupos en el índice
    grupos: ['Web', 'Admin', 'Libros y notas', 'Para programar'],
    proyectos: {
        bookriders: {
            nombre: 'Book Riders', archivo: 'book.riders',
            css: {web: ['bookriders', 'tofe'], admin: ['bookriders', 'tofe', 'admin']}, clase: {web: '', admin: ''},
        },
        dumasoft: {
            nombre: 'Dumasoft', archivo: 'duma.soft',
            css: {web: ['dumasoft', 'tofe'], admin: ['dumasoft', 'tofe', 'admin']}, clase: {web: '', admin: ''},
        },
        hispt: {
            nombre: 'HISPT', archivo: 'hispt',
            css: {web: ['tofe', 'hispt'], admin: ['tofe', 'hispt', 'admin']}, clase: {web: 'hispt', admin: 'hispt-admin'},
        },
    },
}
