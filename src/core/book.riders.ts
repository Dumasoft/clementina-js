import {Menu} from './elements/menu/menu'
import {Layout} from './elements/layout/layout'
import {Note} from './notes/note'
import {ConfigureAdmin} from './elements/admin/configure.admin'
import {DatePicker} from './elements/calendar/date.picker'
import {Editor} from './elements/editor/editor'
import {Book} from './library/book'
import {welcome} from './util/functions'

export class BookRiders {
    constructor(name_app: string) {
        welcome(name_app, '#990000')

        new Menu()
        new Layout()
        new Note()
        new Book()
        new ConfigureAdmin()
        new DatePicker(document)
        new Editor()
    }
}
