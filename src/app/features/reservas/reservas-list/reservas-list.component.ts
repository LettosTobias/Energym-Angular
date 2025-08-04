import { Component, inject } from '@angular/core';
import { ReservaService } from '../../../core/services/reserva.service';
import { DatePipe} from '@angular/common';

@Component({
  selector: 'app-reservas-list',
  imports: [DatePipe ],
  templateUrl: './reservas-list.component.html',
})
export class ReservasListComponent {
  reservaService = inject(ReservaService);

  reservas = this.reservaService.reservas;
  loading = this.reservaService.loading;
  error = this.reservaService.error;

 }
