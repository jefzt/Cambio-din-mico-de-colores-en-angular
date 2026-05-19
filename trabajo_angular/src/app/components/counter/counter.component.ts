import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: false,
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.scss']
})
export class CounterComponent {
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