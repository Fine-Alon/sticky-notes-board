import { Component } from '@angular/core'
import { HeaderComponent } from './header/header'
import { BoardComponent } from './board/board'

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, BoardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App { }
