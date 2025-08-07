import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReservaService } from '../../../core/services/reserva.service';
import { HistorialAsistencias } from '../../../core/models/HistorialAsistencias';
import { AuthService } from '../../../core/services/auth.service';
import { Reserva } from '../../../core/models/reserva.model';





@Component({
  selector: 'app-reservas-por-usuario',
  imports: [],
  providers: [DatePipe],
  templateUrl: './reservasPorUsuario.component.html',
})
export class ReservasPorUsuarioComponent implements OnInit {
  
  private datePipe = inject(DatePipe);
  loading = signal(true);
  error = signal<string | null>(null);
  historial = signal<Reserva[] | null>(null);
  
  constructor(
    private route: ActivatedRoute,
    private reservaService: ReservaService,
    private authService : AuthService,
  ) {}

  ngOnInit(): void {
    this.cargarHistorial();
    console.log("hola");
  }

  cargarHistorial(): void {
    const usuarioId = this.authService.getUserId();
    console.log(usuarioId)
    if (!usuarioId) {
      this.error.set('Usuario no autenticado');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.reservaService.getReservasPorUsuario(usuarioId).subscribe({
      next: (data) => {
        console.log(data)
        this.historial.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error:', err);
        this.error.set('Error al cargar el historial');
        this.loading.set(false);
      }
    });
  }

  formatDate(fecha: Date): string {
    return this.datePipe.transform(fecha, 'dd/MM/yyyy') || '';
  }

  formatTime(fecha: Date): string {
    return this.datePipe.transform(fecha, 'HH:mm') || '';
  }
}
