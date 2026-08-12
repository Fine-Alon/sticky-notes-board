import { Component } from '@angular/core'
import { NoteService } from '../note.service'

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {

  constructor(private noteService: NoteService) { }

  onAddNote(): void {
    this.noteService.addNote()
  }
}
