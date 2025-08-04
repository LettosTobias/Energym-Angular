import { Usuario } from './usuario.model';
import { Clase } from './clase.model';

export interface Reserva {
  id: number;
  usuarioNombre: string;
  usuarioId: number;
  claseId: number;
  claseNombre:string;
  fechaReserva: Date;
  hora: string;
  asistio: boolean;
  cancelada: boolean;
  usuario: Usuario;
  clase: Clase;
}
