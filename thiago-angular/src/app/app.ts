import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
nombre:string="pepaldo";
edad:string="19";
ciudad:string="villa alicia";
activo:boolean=true;

toggle():void{
this.activo = !this.destacado;
}
destacado:boolean=false
toggleDestacado():void{
  this.destacado = !this.destacado
}

}


