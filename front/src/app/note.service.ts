import { Injectable } from "@angular/core"
import { HttpClient } from "@angular/common/http"
import { BehaviorSubject, Observable } from "rxjs"
import { Note, NoteColor, rotationsTailWind } from "./note.model"
import { moveItemInArray } from '@angular/cdk/drag-drop'

@Injectable({ providedIn: "root" })
export class NoteService {
  private apiUrl = 'http://localhost:8000/notes';

  private noteSubject = new BehaviorSubject<Note[]>(this.initializeBoard([]));
  notes$: Observable<Note[]> = this.noteSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadNotes()
  }

  // GET
  loadNotes(): void {
    this.http.get<Note[]>(this.apiUrl).subscribe((notes) => {
      const fullBoard = this.initializeBoard(notes)
      this.noteSubject.next(fullBoard)
    })
  }

  // POST
  addNote(): void {
    const currentNotes = [...this.noteSubject.value]

    const emptyIndex = currentNotes.findIndex(note => note.isEmpty)

    if (emptyIndex === -1) {
      alert("Board is full! There is no available space..")
      return
    }

    const newNoteData = {
      text: "Text...",
      color: this.getRandomColor(),
      rotation: this.getRandomRotation(),
      col: (emptyIndex % 4) + 1,
      row: Math.floor(emptyIndex / 4) + 1
    }

    this.http.post<Note>(this.apiUrl, newNoteData).subscribe((newNote) => {
      currentNotes[emptyIndex] = { ...newNote, isEmpty: false }
      this.noteSubject.next(currentNotes)
    })
  }

  // PUT: Обновление карточки
  updateNote(id: number, dataChanges: Partial<Note>): void {
    this.http.put<Note>(`${this.apiUrl}/${id}`, dataChanges).subscribe((updatedNote) => {
      const currentNotes = this.noteSubject.value
      const updatedNotes = currentNotes.map((note) =>
        note.id === id ? { ...updatedNote, isEmpty: false } : note
      )
      this.noteSubject.next(updatedNotes)
    })
  }

  // DELETE
  deleteNote(id: number): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      const currentNotes = this.noteSubject.value

      const updatedNotes = currentNotes.map(note => {
        if (note.id === id) {
          return this.createEmptySlot(new Date().getTime())
        }
        return note
      })

      this.noteSubject.next(updatedNotes)
    })
  }

  // REORDER:
  reorderNotes(previousIndex: number, currentIndex: number): void {
    const currentNotes = [...this.noteSubject.value]

    // Move note locally
    moveItemInArray(currentNotes, previousIndex, currentIndex)
    this.noteSubject.next(currentNotes)

    // Recalculate the coordinates over the board
    currentNotes.forEach((note, index) => {
      if (!note.isEmpty) {
        // Calculate the new column and row based on the index of array
        const newCol = (index % 4) + 1
        const newRow = Math.floor(index / 4) + 1

        // If the position of the NOTE is really changed, send the PUT request to the server
        if (note.col !== newCol || note.row !== newRow) {
          this.updateNote(note.id, { col: newCol, row: newRow })
        }
      }
    })
  }

  private initializeBoard(existingNotes: Note[]): Note[] {
    // First, I will create twelve transferred notes
    const board: Note[] = []
    for (let i = 0; i < 12; i++) {
      board.push(this.createEmptySlot(new Date().getTime() + i))
    }

    // Go through out notes out of database.
    existingNotes.forEach(note => {
      const targetIndex = (note.row - 1) * 4 + (note.col - 1)

      if (targetIndex >= 0 && targetIndex < 12) {
        board[targetIndex] = note
      }
    })

    return board
  }

  private createEmptySlot(id: number): Note {
    return {
      id: id,
      text: '',
      color: NoteColor.YELLOW,
      rotation: '',
      createdAt: 0,
      col: 0,
      row: 0,
      isEmpty: true
    }
  }

  private getRandomRotation(): string {
    const randomIndex = Math.floor(Math.random() * rotationsTailWind.length)
    return rotationsTailWind[randomIndex]
  }

  private getRandomColor(): NoteColor {
    const colors = Object.values(NoteColor)
    const randomIndex = Math.floor(Math.random() * colors.length)
    return colors[randomIndex]
  }
}
