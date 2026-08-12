import { Component, EventEmitter, Output } from '@angular/core'
import { NoteService } from '../note.service'
import { NoteColor } from '../note.model'

@Component({
  selector: 'app-colors-palette',
  imports: [],
  templateUrl: './colors-palette-component.html',
  styleUrl: './colors-palette-component.css',
})
export class ColorsPaletteComponent {

  NoteColor = NoteColor;

  @Output() colorSelected = new EventEmitter<NoteColor>();

  onSelectColor(color: NoteColor): void {
    this.colorSelected.emit(color)
  }
}
