import { Note, NoteColor } from "./note.model"

export const mockNotes: Note[] = [
  {
    id: Date.now(),
    text: "Don't forget to buy coffee.!",
    color: NoteColor.YELLOW,
    rotation: "-rotate-2",
    createdAt: Date.now(),
    col: 2,
    row: 1
  },

  {
    id: Date.now() + 1,
    text: "Call the client at 3:00 PM",
    color: NoteColor.PINK,
    rotation: "rotate-1",
    createdAt: Date.now() + 1,
    col: 4,
    row: 3
  }
]
