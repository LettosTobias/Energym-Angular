import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Clase } from '../../../core/models/clase.model';

@Component({
  selector: 'app-clase-card',
  templateUrl: './clase-card.component.html' ,
  standalone: true,
  imports: []
})
export class ClaseCardComponent {
  @Input({ required: true }) clase!: Clase;
  @Output() onDelete = new EventEmitter<number>();

  constructor(private router: Router) {
  }


  get isDeleteMode(): boolean {
    return this.router.url.includes('/eliminar');
  }

  eliminarClase(): void {
    this.onDelete.emit(this.clase.id);
  }
}