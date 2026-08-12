import { Component, EventEmitter, Input, Output } from '@angular/core'
import { ColorsPaletteComponent } from '../colors-palette-component/colors-palette-component'
import { CommonModule } from '@angular/common'
import { NoteColor } from '../note.model'

@Component({
  selector: 'app-note-menu',
  standalone: true,
  imports: [CommonModule, ColorsPaletteComponent],
  templateUrl: './note-menu.html',
  styleUrl: './note-menu.css',
})
export class NoteMenuComponent {

  @Input() isColorPaletteOpen: boolean = false;

  @Output() paletteToggled = new EventEmitter<Event>();
  @Output() colorSelected = new EventEmitter<NoteColor>();
  @Output() editTriggered = new EventEmitter<Event>();


  onColorPaletteOpen(event: Event): void {
    this.paletteToggled.emit(event)
  }

  onSelectColor(color: NoteColor): void {
    this.colorSelected.emit(color)
  }

  onEditNote(event: Event): void {
    this.editTriggered.emit(event)
  }
}
