import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-counter-button',
  standalone: false,
  templateUrl: './counter-button.component.html',
  styleUrls: ['./counter-button.component.scss']
})
export class CounterButtonComponent {
  @Input() nombre: string = '';
  @Output() colorSeleccionado = new EventEmitter<void>();

  onClick() {
    this.colorSeleccionado.emit();
  }
}