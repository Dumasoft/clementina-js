import {RangeReplacer} from "../../type/range.replacer";
import {StyleTarget} from "../../type/style.target";
import {TypeEvent} from "../../enums/events/type.event";
import {COLOR_TEXT} from "../../constants/color.editor";
import {ColorOption} from "../../type/color.type";

export class EditorColorPicker {
    private selected_color: string | null = null

    private btn!: HTMLElement
    private container!: HTMLElement
    private dropdown!: HTMLElement
    private color_bar!: HTMLElement
    private grid!: HTMLElement
    private remove_btn!: HTMLElement

    private readonly open_span_re: RegExp
    private readonly full_span_re: RegExp

    constructor(
        private readonly editor: HTMLTextAreaElement,
        private readonly replace_range: RangeReplacer,
        private readonly button_id: string = 'md-color-text',
        private readonly style_target: StyleTarget = 'color'
    ) {
        this.open_span_re = new RegExp(`<span style="${style_target}:[^"]*">$`)
        this.full_span_re = new RegExp(`^<span style="${style_target}:[^"]*">([\\s\\S]*)</span>$`)

        if (!this.resolve_elements()) return
        this.bind_events()
    }

    private resolve_elements(): boolean {
        const btn = document.getElementById(this.button_id)
        if (!btn || !btn.parentElement) return false

        const container = btn.parentElement
        const dropdown = container.querySelector<HTMLElement>('.color-picker-dropdown')
        const color_bar = container.querySelector<HTMLElement>('.color-bar')
        const grid = container.querySelector<HTMLElement>('.color-picker-grid')
        const remove_btn = container.querySelector<HTMLElement>('.color-picker-remove')

        if (!dropdown || !color_bar || !grid || !remove_btn) return false

        this.btn = btn
        this.container = container
        this.dropdown = dropdown
        this.color_bar = color_bar
        this.grid = grid
        this.remove_btn = remove_btn
        return true
    }

    private bind_events(): void {
        this.btn.addEventListener(TypeEvent.CLICK, (e) => this.toggle_dropdown(e))
        this.remove_btn.addEventListener(TypeEvent.CLICK, (e) => {
            e.preventDefault()
            this.clear_color()
        })
        document.addEventListener(TypeEvent.CLICK, (e) => this.handle_outside_click(e))
    }

    /* ---- dropdown ---- */
    private toggle_dropdown(e: Event): void {
        e.preventDefault()
        if (!this.is_open()) this.build_grid()
        this.dropdown.classList.toggle('open')
    }

    private is_open(): boolean {
        return this.dropdown.classList.contains('open')
    }

    private close_dropdown(): void {
        this.dropdown.classList.remove('open')
    }

    private handle_outside_click(e: Event): void {
        if (!this.container.contains(e.target as Node)) this.close_dropdown()
    }

    /* ---- grid ---- */
    private build_grid(): void {
        this.grid.innerHTML = ''
        COLOR_TEXT.forEach(c => this.grid.appendChild(this.create_swatch(c)))
    }

    private create_swatch(color: ColorOption): HTMLElement {
        const sw = document.createElement('div')
        sw.className = 'color-swatch' + (color.hex === this.selected_color ? ' selected' : '')
        sw.style.background = color.hex
        sw.title = color.label
        sw.addEventListener(TypeEvent.CLICK, () => this.select_color(color.hex))
        return sw
    }

    /* ---- selección ---- */
    private select_color(hex: string): void {
        this.selected_color = hex
        this.color_bar.style.background = hex
        this.apply_color(hex)
        this.close_dropdown()
    }

    private clear_color(): void {
        this.selected_color = null
        this.color_bar.style.background = 'transparent'
        this.apply_color(null)
        this.close_dropdown()
    }

    /* ---- aplicar al textarea ---- */
    private apply_color(hex: string | null): void {
        const value = this.editor.value
        let start = this.editor.selectionStart
        let end = this.editor.selectionEnd
        let text = value.substring(start, end)

        if (!text) {
            this.editor.focus()
            return
        }

        // Si la selección está dentro de un span propio, la ampliamos para incluir las etiquetas
        const before_match = value.substring(0, start).match(this.open_span_re)
        const after_match = value.substring(end).match(/^<\/span>/)

        if (before_match && after_match) {
            start -= before_match[0].length
            end += after_match[0].length
            text = value.substring(start, end)
        }

        // Nos quedamos con el texto interior, sin el span externo
        const inner = text.replace(this.full_span_re, '$1')

        if (hex === null) {
            this.replace_range(start, end, inner, start, start + inner.length)
        } else {
            const wrapped = `<span style="${this.style_target}:${hex}">${inner}</span>`
            this.replace_range(start, end, wrapped, start, start + wrapped.length)
        }

        this.editor.focus()
    }
}
