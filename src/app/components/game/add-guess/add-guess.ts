import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { guessModel,colors, marks } from '../../../models/guess-model';
import { Game } from '../game';
import { Memory } from '../memory/memory';
import {FormsModule} from '@angular/forms'
import { GameService } from '../../../services/game-service';

@Component({
  selector: 'app-add-guess',
  imports: [FormsModule],
  templateUrl: './add-guess.html',
  styleUrl: './add-guess.scss',
  
})

  
export class AddGuess {
  gameSrv:GameService=inject(GameService);
  Colors=Object.values(colors).filter(k=>isNaN(Number(k)))
  marks=Object.values(marks).filter(k=>isNaN(Number(k)))
  guess=new guessModel()
  index:number=-1

  // @Input()
  // code:colors[] =[];

  @Output()
  StatusChange=new EventEmitter<boolean>();
ngOnInit(){
  
}
  setColor(c:any){
    if(this.index>-1){
      this.guess.colors[this.index]=c
      this.index=-1
    }
    else if(this.guess.colors.length<4){
      this.guess.colors.push(c)
    }
    console.log(this.guess.colors);
  }

  changeColor(i:any){
      this.index=i
  }
  
  addGuess(){
    if(this.guess.colors.length===4){
      const won = this.gameSrv.calcMark(this.guess)
      if(!won){
        this.gameSrv.addGuess(this.guess)
      }else{
        this.StatusChange.emit(true)
      }
      this.guess=new guessModel()
      this.index=-1
    }
  }
}

