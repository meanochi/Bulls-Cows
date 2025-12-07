import { Component, inject } from '@angular/core';
import { GameService } from '../../services/game-service';
import { colors, guessModel, marks } from '../../models/guess-model';
import { AddGuess } from './add-guess/add-guess';
import { Memory } from './memory/memory';

@Component({
  selector: 'app-game',
  imports: [AddGuess, Memory],
  templateUrl: './game.html',
  styleUrl: './game.scss',
})
export class Game {
  gameSrv:GameService=inject(GameService)
  flag:boolean =true;
  video:boolean = true;
  dis : string = "";
  ngOnInit(){
    this.gameSrv.startGame()
    this.dis = "";
    setTimeout(() => {
      this.dis = "dis"
      this.video = false
    }, 5700);
  }

  statusChange(status:boolean){
      this.flag = !this.flag;

  }


}
