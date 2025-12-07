import { Component, inject, Input, SimpleChanges } from '@angular/core';
import { guessModel } from '../../../models/guess-model';
import { GameService } from '../../../services/game-service';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-memory',
  imports: [NgStyle],
  templateUrl: './memory.html',
  styleUrl: './memory.scss',
})

export class Memory {
   gameSrv:GameService=inject(GameService)
   guessArr=this.gameSrv.getAll()

   @Input()
    gameStatus:boolean=false;
    
   ngOnChanges(){
    console.log("changed");
    this.guessArr=this.gameSrv.getAll()
   }
}
