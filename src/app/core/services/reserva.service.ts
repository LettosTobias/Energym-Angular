import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, throwError, forkJoin, map, switchMap, BehaviorSubject } from 'rxjs';
import { Reserva } from '../models/reserva.model';
import { Clase } from '../models/clase.model';
import { ClaseService } from './clase.service';
import { UsuarioService } from './usuarios.service';
import { HistorialAsistencias } from '../models/HistorialAsistencias';
import { ReservaRequest } from '../models/ReservaRequest';

const API_URL = 'http://localhost:9090/api/reservas';


interface ReservasUsuarioState {
  reservas: Reserva[];
  loading: boolean;
  error: string | null;
  usuarioId: number | null;
}

@Injectable({ providedIn: 'root' })
export class ReservaService {

  private _reservasState = signal<{
    reservas: Reserva[];
    loading: boolean;
    error: string | null;
  }>({
    reservas: [],
    loading: false,
    error: null
  });

  private usuarioService = inject(UsuarioService);
  private claseService = inject(ClaseService);
  
  reservas = computed(() => this._reservasState().reservas);
  loading = computed(() => this._reservasState().loading);
  error = computed(() => this._reservasState().error);

  private _reservasUsuarioState = signal<ReservasUsuarioState>({
    reservas: [],
    loading: false,
    error: null,
    usuarioId: null
  });

  // Exponer solo la parte necesaria del estado
  reservasUsuario = this._reservasUsuarioState.asReadonly();



  constructor(
    private http: HttpClient,
    ) {
      this.cargarReservas();
  }

  // Método privado para actualizar el estado
  private _actualizarEstado(partialState: Partial<{
    reservas: Reserva[];
    loading: boolean;
    error: string | null;
  }>): void {
    this._reservasState.update(current => ({
      ...current,
      ...partialState
    }));
  }
  cargarReservas(): void {
    this._actualizarEstado({ loading: true, error: null });
    
    this.http.get<any[]>(API_URL).pipe(
      switchMap(reservas => {
        // Preparamos las solicitudes para obtener usuarios y clases
        const solicitudes = reservas.map((reserva: any) => {
          return forkJoin({
            usuario : this.usuarioService.getUsuarioById(reserva.usuarioId),
            clase: this.claseService.getClaseById(reserva.claseId)
          }).pipe(
            map(detalles => ({
              ...reserva,
              usuario: detalles.usuario,
              clase: detalles.clase 
            }))
          );
        });
       
        // Combinamos todas las solicitudes
        return forkJoin(solicitudes);
        
      }),
      tap({
        next: (reservasCompletas) => {
          this._actualizarEstado({ 
            reservas: reservasCompletas, 
            loading: false 
          });
        },
        error: (err) => {
          this._actualizarEstado({ 
            loading: false, 
            error: 'Error cargando reservas' 
          });
          console.error('Error:', err);
        }
      })
    ).subscribe();
  }


  crearReserva(reserva: ReservaRequest): Observable<any>{
        return this.http.post<Reserva>(`${API_URL}`, reserva)
    }

  borrarReserva(id: number): Observable<any> {
    this._actualizarEstado({ loading: true });
    
    return this.http.delete(`${API_URL}/${id}`).pipe(
      tap(() => {
        // Actualización optimista - eliminamos la reserva del estado local
        this._actualizarEstado({
          reservas: this._reservasState().reservas.filter(r => r.id !== id),
          loading: false
        });
      }),
      catchError(err => {
        this._actualizarEstado({ loading: false, error: 'Error eliminando reserva' });
        return throwError(() => err);
      })
    );
  }

  getReservaPorId(id: number): Observable<Reserva> {
    return this.http.get<Reserva>(`${API_URL}/${id}`);
  }

  getHistorialAsistencias(usuarioId: number): Observable<HistorialAsistencias> {
    return this.http.get<HistorialAsistencias>(`${API_URL}/asistencias/${usuarioId}`);

  }

  getReservasPorUsuario(usuarioId: number): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(`${API_URL}/usuario/${usuarioId}`);
  }
  getClasesMasDemandadas(): Observable<Clase[]> {
    return this.http.get<Clase[]>(`${API_URL}/clases`);
  }

  getDisponibilidadClase(claseId: number): Observable<any> {
    return this.http.get(`${API_URL}/disponibilidad/${claseId}`);
  }

  editarReserva(id: number, reserva: any): Observable<Reserva> {
    return this.http.put<Reserva>(`${API_URL}/${id}`, reserva).pipe(
      tap(() => this.cargarReservas())
    );
  }

  marcarAsistencia(id: number): Observable<number> {
    return this.http.put<number>(`${API_URL}/${id}/asistio`, {}).pipe(
      tap(() => this.cargarReservas())
    );
  } 

  cancelarReserva(id: number): Observable<Reserva> {
    return this.http.put<Reserva>(`${API_URL}/${id}/cancelar`, {}).pipe(
      tap(() => this.cargarReservas()) 
    );
  }
}