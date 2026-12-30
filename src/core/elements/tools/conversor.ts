/**
 * Conversor de números de HISPT. De momento solo filtra lo que se escribe y lo repite en #result-number.
 */
export class Conversor {
    constructor() {
        const input = document.getElementById('number-conversor') as HTMLInputElement | null
        const result = document.getElementById('result-number')

        if (!input || !result) {
            return
        }

        input.addEventListener('keyup', () => {
            if (input.dataset.type === 'arabic') {
                input.value = input.value.replace(/[^0-9]/g, '')
            }
            if (input.dataset.type === 'roman') {
                input.value = input.value.replace(/[^IVXLCDM]/gi, '').toUpperCase()
            }
            result.textContent = input.value
        })

        for (const radio of document.querySelectorAll<HTMLInputElement>('input[name="conversor"]')) {
            radio.addEventListener('change', () => {
                input.value = ''
                result.textContent = ''
                input.dataset.type = radio.value
            })
        }
    }
}
