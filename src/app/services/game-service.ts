import { Injectable } from '@angular/core';
import { colors, guessModel, marks } from '../models/guess-model';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  guessArr:guessModel[]=[]
  code:colors[]=[]
  Colors=Object.values(colors).filter(k=>isNaN(Number(k)))
  marks=Object.values(marks).filter(k=>isNaN(Number(k)))
  restart(){
    this.guessArr=[]
  }
  getAll(){
    return this.guessArr
  }
  addGuess(guess:guessModel){
    this.guessArr.push(guess)
    console.log(guess);
  }
  getRandomColor(){   
    return this.Colors[Math.floor(Math.random()*this.Colors.length)];
  }
  startGame(){
    // this.restart();
    this.guessArr=[]
    for(let i=0;i<4;i++){
      this.code[i]= this.getRandomColor();
    }
    console.log(this.code);
  }
  calcMark(guess:guessModel){
    for(let i=0;i<4;i++){
      if(guess.colors[i]===this.code[i])
        guess.marks.push(this.marks[1])
      else if(this.code.includes(this.Colors[i])) 
        guess.marks.push(this.marks[0])
      }
    if(guess.marks.length===4){
      if(guess.marks.every(m=>m===this.marks[1])){
        this.win()
        return true
      }
  }
    return false;
}
  win(){
        alert("you won!!!")
        this.startGame()
  }
}
