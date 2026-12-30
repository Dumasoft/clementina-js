// Iconos de los enlaces que pone Django junto a los campos relacionados
const RELATED_ICONS: Record<string, string[]> = {
    'add-related': ['fa-sharp', 'fa-plus'],
    'delete-related': ['fa-trash'],
    'view-related': ['fa-duotone', 'fa-pen'],
}

/**
 * Retoques de los formularios del admin de Django.
 */
export class ConfigureAdmin {
    constructor() {
        this.change_icons()
        this.group_date_and_time()
        this.preview_image()
    }

    private change_icons() {
        for (const link of document.querySelectorAll('.related-widget-wrapper-link')) {
            // El de editar en una ventana aparte no se usa
            if (link.classList.contains('change-related')) {
                link.remove()
                continue
            }

            const icon = document.createElement('i')
            icon.classList.add('fa-solid')
            for (const [type, classes] of Object.entries(RELATED_ICONS)) {
                if (link.classList.contains(type)) {
                    icon.classList.add(...classes)
                }
            }

            link.querySelector('img')?.remove()
            link.appendChild(icon)
        }
    }

    private group_date_and_time() {
        for (const box of document.querySelectorAll('form .fieldBox')) {
            const pickers = box.querySelectorAll('.flatpickr')

            if (pickers.length) {
                const container = document.createElement('div')
                container.classList.add('flatpickr--container')
                container.append(...pickers)
                box.appendChild(container)
            }
        }
    }

    // El data-id del campo es el id de la imagen en la que se ve el fichero elegido
    private preview_image() {
        const input = document.querySelector<HTMLInputElement>('input[type=file]')

        input?.addEventListener('change', () => {
            const image = document.getElementById(input.dataset.id ?? '')
            const file = input.files?.[0]

            if (image instanceof HTMLImageElement && file) {
                const reader = new FileReader()
                reader.addEventListener('load', () => image.src = reader.result as string)
                reader.readAsDataURL(file)
            }
        })
    }
}
