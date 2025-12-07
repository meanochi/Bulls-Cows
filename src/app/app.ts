import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddGuess } from './components/game/add-guess/add-guess';
import { Memory } from './components/game/memory/memory';
import { Game } from './components/game/game';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,AddGuess,Memory,Game],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('HittingBallGame');
}
