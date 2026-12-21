import ApexCharts from 'apexcharts';

interface IEvolution {
    categories: string[]
    created: number[]
    done: number[]
}

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre',
    'noviembre', 'diciembre']
const SHORT_MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const SHORT_DAYS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']

export class ApexChartWeb {
    private readonly id_chart = 'chart-evolution'
    // Los datos llegan en un <script type="application/json"> (json_script de Django): nada de eval
    private readonly id_data = 'chart-evolution-data'

    get_evolution() {
        const element_chart = document.getElementById(this.id_chart)
        const element_data = document.getElementById(this.id_data)

        if (!element_chart || !element_data) {
            return
        }

        const evolution: IEvolution = JSON.parse(element_data.textContent || '{}')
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
            // La leyenda ya está en la cabecera de la tarjeta, con los totales
            legend: {show: false},
            grid: {borderColor: '#E6E8EB', strokeDashArray: 4, padding: {left: 8, right: 8}},
            markers: {size: 0, hover: {size: 5}},
            xaxis: {
                type: 'datetime',
                categories: evolution.categories || [],
                labels: {format: 'd MMM', style: {colors: '#8A9099'}},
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
            tooltip: {x: {format: 'd MMMM yyyy'}},
        }

        new ApexCharts(element_chart, options).render().then()
    }
}
