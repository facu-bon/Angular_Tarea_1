import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  text ='Mi primera aplicación con Angular';
  contador = 0;
  sumar () {
    this.contador++;
  }
  restar () {
    this.contador--;
  }
}
