import {show_error} from '../../util/functions'

type EvolutionUnit = 'day' | 'week' | 'month'

interface IEvolution {
    unit?: EvolutionUnit
    categories: string[]
    created: number[]
    done: number[]
}

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre',
    'noviembre', 'diciembre']
const SHORT_MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const SHORT_DAYS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']

const AXIS_FORMATS: Record<EvolutionUnit, string> = {day: 'd MMM', week: 'd MMM', month: 'MMM yyyy'}

function tooltip_date(time: number, unit: EvolutionUnit): string {
    const date = new Date(time)
    const month = `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`

    if (unit === 'month') return month
    return `${unit === 'week' ? 'Semana del ' : ''}${date.getUTCDate()} ${month}`
}

export class ApexChartWeb {
    private readonly id_chart = 'chart-evolution'
    private readonly id_data = 'chart-evolution-data'

    async get_evolution() {
        const element_chart = document.getElementById(this.id_chart)
        const element_data = document.getElementById(this.id_data)

        if (!element_chart || !element_data) {
            return
        }

        const evolution: IEvolution = JSON.parse(element_data.textContent || '{}')
        const unit = evolution.unit || 'day'
        const styles = getComputedStyle(document.documentElement)
        const color_created = styles.getPropertyValue('--secondary-color').trim() || '#1A2D3C'
        const color_done = styles.getPropertyValue('--principal-color').trim() || '#F8485E'

        const options = {
            series: [
                {name: 'Creadas', data: evolution.created || []},
                {name: 'Terminadas', data: evolution.done || []},
            ],
            chart: {
                type: 'area',
                height: 260,
                fontFamily: getComputedStyle(document.body).fontFamily,
                toolbar: {show: false},
                zoom: {enabled: false},
                locales: [{
                    name: 'es',
                    options: {months: MONTHS, shortMonths: SHORT_MONTHS, days: DAYS, shortDays: SHORT_DAYS},
                }],
                defaultLocale: 'es',
            },
            colors: [color_created, color_done],
            dataLabels: {enabled: false},
            stroke: {curve: 'smooth', width: 2.5},
            fill: {
                type: 'gradient',
                gradient: {shadeIntensity: 1, opacityFrom: .28, opacityTo: 0, stops: [0, 95]},
            },
            legend: {show: false},
            grid: {borderColor: '#E6E8EB', strokeDashArray: 4, padding: {left: 8, right: 8}},
            markers: {size: 0, hover: {size: 5}},
            xaxis: {
                type: 'datetime',
                categories: evolution.categories || [],
                labels: {format: AXIS_FORMATS[unit], style: {colors: '#8A9099'}},
                axisBorder: {show: false},
                axisTicks: {show: false},
                tooltip: {enabled: false},
            },
            yaxis: {
                min: 0,
                forceNiceScale: true,
                labels: {
                    style: {colors: '#8A9099'},
                    formatter: (value: number) => Number.isInteger(value) ? `${value}` : '',
                },
            },
            tooltip: {x: {formatter: (time: number) => tooltip_date(time, unit)}},
        }

        try {
            // ApexCharts pesa unos 500 KB: se descarga solo en las páginas que tienen la gráfica
            const {default: ApexCharts} = await import(/* webpackChunkName: "apexcharts" */ 'apexcharts')
            await new ApexCharts(element_chart, options).render()
        } catch (error) {
            console.error(error)
            show_error(element_chart, 'No se ha podido cargar la gráfica.')
        }
    }
}
