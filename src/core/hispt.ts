import {Conversor} from "./elements/tools/conversor";
import {DisclosureMenu} from "./elements/menu/disclosure.menu";
import {DatePicker} from "./elements/calendar/date.picker";
import {Permissions} from "./elements/admin/permissions";

export class Hispt {
    constructor(name_app: string) {
        console.log(`%c Bienvenido a ${name_app}`, 'color: #990000; font-size: 15px; font-weight: bold;')
        this.load_general()
    }

    load_general() {
        new Conversor()
        DisclosureMenu.init(document)
        // Calendario y reloj de los formularios del admin (flatpickr lo carga el propio campo)
        new DatePicker(document)
        // Contador de permisos elegidos de cada aplicación, en usuarios y grupos
        new Permissions(document)
    }
}
