export enum NoteColor {
  YELLOW = 'bg-yellow-200',
  PINK = 'bg-pink-200',
  BLUE = 'bg-blue-200',
  GREEN = 'bg-green-200'
}

export const rotationsTailWind = [
  '-rotate-3', '-rotate-2', '-rotate-1',
  'rotate-1', 'rotate-2', 'rotate-3'
]

export interface Note {
  id: number
  text: string
  color: NoteColor
  rotation: string
  createdAt: number
  col: number
  row: number
  isEmpty?: boolean
}

export const BoardConfig = {
  MAX_COLS: 4,
  MAX_ROWS: 3,
  get MAX_NOTES(): number {
    return this.MAX_COLS * this.MAX_ROWS
  }
}

