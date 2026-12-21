import {Menu} from "./elements/menu/menu";
import {Layout} from "./elements/layout/layout";
import {Contact} from "./elements/contact/contact";
import {ApexChartWeb} from "./elements/charts/apex.chart.web";
import {Todo} from "./elements/todo/todo";
import {ConfigureAdmin} from "./elements/admin/configure.admin";
import {Permissions} from "./elements/admin/permissions";

export class DumaSoft {
    constructor(name_app: string) {
        console.log(`%c Bienvenido a ${name_app}`, 'color: #F8485E; font-size: 15px; font-weight: bold;')
        this.load_general()
    }

    private load_general() {
        new Menu(null, document)
        new Layout({check_operation_system: false}, document)

        new Contact()

        // Panel de la portada del admin: gráfica de tareas
        new ApexChartWeb().get_evolution()

        new Todo(undefined, document)
        new ConfigureAdmin()
        new Permissions(document)

        if (document.querySelector('.flatpickr-time-date')) {
            // @ts-ignore
            flatpickr('.flatpickr-time-date', {
                dateFormat: 'd/m/Y'
            });
        }

        if (document.querySelector('.flatpickr-time-hour')) {
            // @ts-ignore
            flatpickr('.flatpickr-time-hour', {
                enableTime: true,
                noCalendar: true,
                dateFormat: "H:i",
                time_24hr: true
            });
        }
    }
}
