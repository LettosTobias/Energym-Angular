import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClaseService } from '../../core/services/clase.service';
import { CapitalizedPipe } from "../../shared/pipes/capitalized-pipe";
import { FormsModule } from '@angular/forms';
import { ReservaService } from '../../core/services/reserva.service';
import { UsuarioService } from '../../core/services/usuarios.service';
import { AuthService } from '../../core/services/auth.service';
import { Reserva} from '../../core/models/reserva.model';
import { Clase } from '../../core/models/clase.model';
import { ReservaRequest } from '../../core/models/ReservaRequest';
import { lastValueFrom } from 'rxjs';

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


  ngOnInit(): void {
    this.claseService.getClases(); // Carga las clases al iniciar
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

      await lastValueFrom(this.reservaService.crearReserva(nuevaReserva));
      // Recarga las reservas después de crear una nueva
      this.reservaService.cargarReservas();
    } catch (error) {
      console.error('Error:', error);
    }
  }



  cargarReservas(): void {

    this.reservaService.cargarReservas();
    
  }
  onClaseSeleccionadaChange() {
  }
}