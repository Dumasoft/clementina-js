import {Conversor} from "./elements/tools/conversor";
import {Slider} from "./components/slider";
import {DisclosureMenu} from "./elements/menu/disclosure.menu";
import {DatePicker} from "./elements/calendar/date.picker";
import {Permissions} from "./elements/admin/permissions";

export { Slider as default }

declare global {
    interface Window {
        Slider: typeof Slider
    }

    interface HTMLElementTagNameMap {
        'dumasoft-slider': Slider
    }
}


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

        console.log('------')
        if (!window.customElements.get('dumasoft-slider')) {
            console.log('slider')
            window.Slider = Slider
            window.customElements.define('dumasoft-slider', Slider)
        }
        console.log('------')
    }




}




