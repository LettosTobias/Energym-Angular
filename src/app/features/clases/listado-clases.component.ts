import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClaseService } from '../../core/services/clase.service';
import { CapitalizedPipe } from "../../shared/pipes/capitalized-pipe";
import { FormsModule } from '@angular/forms';
import { ReservaService } from '../../core/services/reserva.service';
import { UsuarioService } from '../../core/services/usuarios.service';
import { AuthService } from '../../core/services/auth.service';

import { Clase } from '../../core/models/clase.model';
import { ReservaRequest } from '../../core/models/ReservaRequest';
import { lastValueFrom } from 'rxjs';
import { Reserva } from '../../core/models/reserva.model';

@Component({
  selector: 'app-listado-clases',
  standalone: true,
  imports: [CommonModule, CapitalizedPipe , FormsModule],
  templateUrl: './listado-clases.component.html'
})
export class ListadoClasesComponent implements OnInit {


  claseService = inject(ClaseService);
  usuarioService = inject(UsuarioService);
  reservaService = inject(ReservaService);
  authService = inject(AuthService);
  
  // Estado del componente
  clases = this.claseService.clases;
  loading = this.claseService.loading;
  claseSeleccionada: Clase | null = null;
  mensajeError = signal<string | null>(null);
  mostrarModalError: boolean = false;
  reservaCreada = signal<Reserva | null>(null);
  visible = signal(false);





  ngOnInit(): void {
    this.claseService.getClases(); // Carga las clases al iniciar
  }


  cerrarModal(): void {

    this.mensajeError.set(null);
  }


 async crearReserva(): Promise<void> {
    if (!this.claseSeleccionada) return;
    
    try {
      const userId = this.authService.getUserId();
      if (!userId) return;

      const usuario = await lastValueFrom(this.usuarioService.getUsuarioById(userId));
      
      const nuevaReserva: ReservaRequest = {
        claseId: this.claseSeleccionada.id,
        claseNombre: this.claseSeleccionada.nombre,
        usuarioId: usuario.id,
        usuarioNombre: usuario.nombre,
        fechaReserva: new Date()
      };


      this.reservaCreada.set(await lastValueFrom(this.reservaService.crearReserva(nuevaReserva)));
      this.mensajeError.set(null);
      this.visible.set(true);

      
      setTimeout(() => {
        this.visible.set(false);
        // Espera 1 segundo para que termine la transición antes de limpiar reservaCreada
        setTimeout(() => this.reservaCreada.set(null), 1000);
      }, 3000);
    }     
    catch (error: any) {
      console.error('Error al crear reserva:', error.message);
      
      if (error?.error?.message) {
        this.mensajeError.set(error.error.message);
      } else if (error?.error?.mensaje) {
        this.mensajeError.set(error.error.mensaje);
      } else {
        this.mensajeError.set('Ocurrió un error al crear la reserva.');
      }
    } 
  }



  cargarReservas(): void {

    this.reservaService.cargarReservas();
    
  }
  onClaseSeleccionadaChange() {
  }
}