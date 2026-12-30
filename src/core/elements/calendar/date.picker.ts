// La carga la propia página, con el campo de fecha
declare function flatpickr(input: HTMLInputElement, options: object): {toggle(): void}

const LOCALE = {
    firstDayOfWeek: 1,
    weekdays: {
        shorthand: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
        longhand: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
    },
    months: {
        shorthand: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
        longhand: [
            'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
            'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
        ],
    },
    ordinal: () => 'º',
}

const DATE_OPTIONS = {dateFormat: 'd/m/Y'}
const TIME_OPTIONS = {enableTime: true, noCalendar: true, dateFormat: 'H:i', time_24hr: true}

export class DatePicker {
    constructor(document: Document) {
        this.load(document)
        document.addEventListener('formset:added', (event) => this.load(event.target as HTMLElement))
    }

    private load(root: Document | HTMLElement) {
        for (const element of root.querySelectorAll<HTMLElement>('.flatpickr')) {
            if (!element.closest('.empty-form')) {
                this.prepare(element)
            }
        }
    }

    private prepare(element: HTMLElement) {
        const input = element.querySelector<HTMLInputElement>('.flatpickr-time-date, .flatpickr-time-hour')
        const icon = element.querySelector<HTMLElement>('[data-toggle]')

        if (!input || '_flatpickr' in input) return

        const options = input.classList.contains('flatpickr-time-date') ? DATE_OPTIONS : TIME_OPTIONS
        const picker = flatpickr(input, {
            ...options,
            locale: LOCALE,
            allowInput: true,
            ignoredFocusElements: icon ? [icon] : [],
        })

        icon?.addEventListener('click', (event) => {
            event.preventDefault()
            picker.toggle()
        })
        icon?.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                picker.toggle()
            }
        })
    }
}
