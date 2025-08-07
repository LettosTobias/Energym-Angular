import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carrusel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrusel.component.html',
})
export class CarruselComponent {
  imagenes = [
    'gym1.jpg',
    'gym2.jpg',
    'gym3.jpg',
    'gym4.jpg',
    'gym5.jpg',
    'gym6.jpg',
  ];

  indiceActual = signal(0);

  constructor() {
    // cambio automático cada 5 segundos
    setInterval(() => this.siguiente(), 5000);
  }

  siguiente() {
    this.indiceActual.set((this.indiceActual() + 1) % this.imagenes.length);
  }

  anterior() {
    this.indiceActual.set(
      (this.indiceActual() - 1 + this.imagenes.length) % this.imagenes.length
    );
  }
}
