import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop'
import { Component } from '@angular/core'
import { Note } from '../note.model'
import { NoteService } from '../note.service'
import { Observable } from 'rxjs'
import { CommonModule } from '@angular/common'
import { NoteComponent } from '../note/note'

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, DragDropModule, NoteComponent],
  templateUrl: './board.html',
  styleUrl: './board.css',
})

export class BoardComponent {

  // Holds tread observable with our Notes.
  notes$: Observable<Note[]>
  // is note is selected checker
  selectedNoteId: number | null = null

  // Dependency injection on component mount - NoteService
  constructor(private noteService: NoteService) {

    // Connect our variable to the thread of the service.
    this.notes$ = this.noteService.notes$
  }

  // give ID - select note
  onSelectNote(noteId: number): void {
    this.selectedNoteId = noteId
  }

  closeMenu(): void {
    this.selectedNoteId = null
  }

  onAddNote(): void {
    this.noteService.addNote()
  }

  // 3. Method, enable on note DROP
  onDrop(event: CdkDragDrop<Note[]>): void {
    this.noteService.reorderNotes(event.previousIndex, event.currentIndex)
  }
}
