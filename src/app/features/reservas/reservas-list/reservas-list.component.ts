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




  marcarAsistencia(reservaId: number) {
    this.reservaService.marcarAsistencia(reservaId).subscribe(() => {
      // Actualizá la reserva localmente
      const reserva = this.reservaService.reservas().find(r => r.id === reservaId);
      if (reserva) {
        reserva.asistio = true;
        reserva.cancelo = false;
      }
    });
  }
  
  cancelarReserva(reservaId: number) {
    this.reservaService.cancelarReserva(reservaId).subscribe(() => {
      const reserva = this.reservaService.reservas().find(r => r.id === reservaId);
      console.log(reserva);
      if (reserva) {
        reserva.cancelo = true;
        reserva.asistio = false;
      }
    });
  }


 }
