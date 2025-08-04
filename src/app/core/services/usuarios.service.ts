import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError, tap, of } from 'rxjs';
import { Usuario } from '../models/usuario.model';


@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private apiUrl = 'http://localhost:9090/api/usuarios';
  
  // Estado privado con signal
  private _state = signal<{
    usuarios: Usuario[];
    loading: boolean;
    error: string | null;
  }>({
    usuarios: [],
    loading: false,
    error: null
  });

  // Señales públicas computadas
  usuarios = computed(() => this._state().usuarios);
  loading = computed(() => this._state().loading);
  error = computed(() => this._state().error);

  constructor(private http: HttpClient) {
    this.cargarUsuarios();
  }

  // Método privado para actualizar el estado
  private _updateState(partialState: Partial<{
    usuarios: Usuario[];
    loading: boolean;
    error: string | null;
  }>): void {
    this._state.update(current => ({
      ...current,
      ...partialState
    }));
  }

  cargarUsuarios(): void {
    this._updateState({ loading: true, error: null });
    
    this.http.get<Usuario[]>(this.apiUrl).pipe(
      tap({
        next: (usuarios) => this._updateState({ 
          usuarios: usuarios, 
          loading: false 
        }),
        error: (err) => this._updateState({ 
          loading: false, 
          error: 'Error cargando usuarios' 
        })
      }),
      catchError(err => {
        console.error('Error:', err);
        return throwError(() => err);
      })
    ).subscribe();
  }

  crearUsuario(usuario: Omit<Usuario, 'id'>): Observable<Usuario> {
    this._updateState({ loading: true });
    
    return this.http.post<Usuario>(this.apiUrl, usuario).pipe(
      tap(() => {
        this.cargarUsuarios(); // Recargamos la lista después de crear
      }),
      catchError(err => {
        this._updateState({ 
          loading: false, 
          error: 'Error creando usuario' 
        });
        return throwError(() => err);
      })
    );
  }

  actualizarUsuario(id: number, usuario: Partial<Usuario>): Observable<Usuario> {
    this._updateState({ loading: true });
    
    return this.http.put<Usuario>(`${this.apiUrl}/${id}`, usuario).pipe(
      tap(updatedUsuario => {
        // Actualización optimista
        this._updateState({
          usuarios: this.usuarios().map(u => 
            u.id === id ? { ...u, ...updatedUsuario } : u
          ),
          loading: false
        });
      }),
      catchError(err => {
        this._updateState({ loading: false, error: 'Error actualizando usuario' });
        return throwError(() => err);
      })
    );
  }

  eliminarUsuario(id: number): Observable<void> {
    this._updateState({ loading: true });
    
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        // Actualización optimista
        this._updateState({
          usuarios: this.usuarios().filter(u => u.id !== id),
          loading: false
        });
      }),
      catchError(err => {
        this._updateState({ loading: false, error: 'Error eliminando usuario' });
        return throwError(() => err);
      })
    );
  }

    getUsuarioById(id: number | null ) : Observable<Usuario>{
    // Primero buscar en el estado actual (cache local)
    const usuarioExistente = this._state().usuarios.find(u => u.id === id);
    
    if (usuarioExistente) {
      return of(usuarioExistente); // Devuelve desde cache
    }

    // Si no está en cache, hacer petición HTTP
    return this.http.get<Usuario>(`${this.apiUrl}/${id}`).pipe(
      tap(usuario => {
        // Actualizar el array de usuarios con el nuevo
        this._state.update(state => ({
          ...state,
          usuarios: [...state.usuarios, usuario] // Agrega el nuevo usuario al array
        }));
      }),
      catchError(err => {
        console.error('Error al obtener usuario:', err);
        return throwError(() => err);
      })
    );
  }


}