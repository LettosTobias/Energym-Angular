import { Component, inject } from '@angular/core';
import { ClaseCardComponent } from "../clase-card/clase-card.component";
import { CommonModule } from '@angular/common';
import { ClaseService } from '../../../core/services/clase.service';

@Component({
  selector: 'app-clases',
  standalone: true,
  imports: [ClaseCardComponent, CommonModule],
  template: `
    <div class="clases-list">
      @if (loading()) {
        <div class="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      } @else {
        @for (clase of clases(); track $index) {
          <app-clase-card 
            [clase]="clase"
            (onDelete)="deleteClase($event)">
          </app-clase-card>
        }
      }
    </div>
  `
})
export class ClasesComponent {
  claseService = inject(ClaseService);

  // Accede a las señales del servicio
  clases = this.claseService.clases;
  loading = this.claseService.loading;
  error = this.claseService.error;
  deleteClase(id: number): void {
    this.claseService.deleteClase(id).subscribe({
      next: () => console.log('Eliminado exitosamente'),
      error: (err) => console.error('Error eliminando:', err)
    });
  }
}