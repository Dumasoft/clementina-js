import {Menu} from './elements/menu/menu'
import {Layout} from './elements/layout/layout'
import {ApexChartWeb} from './elements/charts/apex.chart.web'
import {Todo} from './elements/todo/todo'
import {ConfigureAdmin} from './elements/admin/configure.admin'
import {Permissions} from './elements/admin/permissions'
import {DatePicker} from './elements/calendar/date.picker'
import {CopyButton} from './elements/copy/copy.button'
import {JsonEditor} from './elements/editor/json.editor'
import {welcome} from './util/functions'

export class DumaSoft {
    constructor(name_app: string) {
        welcome(name_app, '#F8485E')

        new Menu()
        new Layout()
        // Panel de la portada del admin: gráfica de tareas
        new ApexChartWeb().get_evolution()
        new Todo()
        new ConfigureAdmin()
        new Permissions(document)
        new DatePicker(document)
        new CopyButton()
        new JsonEditor()
    }
}
