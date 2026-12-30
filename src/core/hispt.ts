import {Conversor} from './elements/tools/conversor'
import {DisclosureMenu} from './elements/menu/disclosure.menu'
import {DatePicker} from './elements/calendar/date.picker'
import {Permissions} from './elements/admin/permissions'
import {welcome} from './util/functions'

export class Hispt {
    constructor(name_app: string) {
        welcome(name_app, '#990000')

        new Conversor()
        DisclosureMenu.init(document)
        // Calendario y reloj de los formularios del admin (flatpickr lo carga el propio campo)
        new DatePicker(document)
        // Contador de permisos elegidos de cada aplicación, en usuarios y grupos
        new Permissions(document)
    }
}
