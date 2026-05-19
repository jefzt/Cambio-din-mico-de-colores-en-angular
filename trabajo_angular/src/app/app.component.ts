import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  colorActual: string = 'white';
  nombreColor: string = 'Blanco';

  colores = [
    { nombre: 'Rojo', valor: 'red' },
    { nombre: 'Azul', valor: 'blue' },
    { nombre: 'Verde', valor: 'green' },
    { nombre: 'Amarillo', valor: 'yellow' }
  ];

  cambiarColor(nombre: string, valor: string) {
    this.colorActual = valor;
    this.nombreColor = nombre;
  }
}