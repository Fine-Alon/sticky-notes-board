import { CommonModule } from '@angular/common'
import { Component, Input } from '@angular/core'
import { Note, NoteColor } from '../note.model'
import { NoteService } from '../note.service'
import { NoteMenuComponent } from '../note-menu/note-menu'

@Component({
  selector: 'app-note',
  standalone: true,
  imports: [CommonModule, NoteMenuComponent],
  templateUrl: './note.html',
  styleUrl: './note.css',
})
export class NoteComponent {
  // get note and it's status from parent
  @Input({ required: true }) note!: Note
  @Input() isSelected: boolean = false;

  NoteColor = NoteColor

  isEditing: boolean = false;
  isColorPaletteOpen: boolean = false;

  constructor(private noteService: NoteService) { }

  onEditNote(event: Event): void {
    event.stopPropagation()
    this.isEditing = true
  }

  onColorPaletteOpen(event: Event): void {
    event.stopPropagation()
    this.isColorPaletteOpen = !this.isColorPaletteOpen
  }

  onDelete(event: Event): void {
    event.stopPropagation()
    if (confirm("Are you sure you want to delete this note?")) {
      this.noteService.deleteNote(this.note.id)
    }
  }

  onEditNoteDone(newText: string, newColor: NoteColor): void {
    this.noteService.updateNote(this.note.id, { text: newText, color: newColor })
    this.isEditing = false
    this.isColorPaletteOpen = false
  }
}
