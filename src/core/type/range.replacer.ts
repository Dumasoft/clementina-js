export type RangeReplacer = (
    start: number,
    end: number,
    text: string,
    cursor_start: number,
    cursor_end: number
) => void
