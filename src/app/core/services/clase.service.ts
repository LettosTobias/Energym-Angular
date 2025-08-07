import { HttpClient } from "@angular/common/http";
import { Injectable, signal, computed } from "@angular/core";
import { tap, Observable, catchError, throwError, map } from "rxjs";
import { Clase } from "../models/clase.model";

@Injectable({ providedIn: 'root' })
export class ClaseService {
  private apiUrl = 'http://localhost:9090/api/clases';
  
  private _clasesState = signal<{
    clases: Clase[];
    loading: boolean;
    error: string | null;
  }>({
    clases: [],
    loading: false,
    error: null
  });

  // Señales computadas
  clases = computed(() => this._clasesState().clases);
  loading = computed(() => this._clasesState().loading);
  error = computed(() => this._clasesState().error);

  constructor(private http: HttpClient) {
    this.getClases();
  }
  
  
  private _updateState(partialState: Partial<{
    clases: Clase[];
    loading: boolean;
    error: string | null;
  }>): void {
    this._clasesState.update(current => ({
      ...current,
      ...partialState
    }));
  }


  getClases(): void {
    // Si ya tenemos clases cargadas y no estamos cargando, no hacer nueva petición
    const currentState = this._clasesState();
    if (currentState.clases.length > 0 && !currentState.loading) {
      return;
    }

    // Si ya estamos cargando, no hacer otra petición
    if (currentState.loading) {
      return;
    }

    this._updateState({ loading: true, error: null });

    this.http.get<Clase[]>(this.apiUrl).pipe(
      map(clases => [...new Map(clases.map(clase => [clase.id, clase])).values()]),
      tap({
        next: (clasesUnicas) => this._updateState({ clases: clasesUnicas, loading: false }),
        error: (err) => this._updateState({ loading: false, error: 'Error al cargar clases' })
      }),
      catchError(err => {
        this._updateState({ loading: false, error: 'Error al cargar clases' });
        return throwError(() => err);
      })
    ).subscribe();
  }

  // Método para forzar la recarga de clases (por ejemplo, después de crear/eliminar)
  forceReloadClases(): void {
    this._updateState({ clases: [], loading: false, error: null });
    this.getClases();
  }

  getClaseById(id: number): Observable<Clase> {
    return this.http.get<Clase>(`${this.apiUrl}/${id}`).pipe(
      tap({
        next: (clase) => {
          const clasesActuales = this._clasesState().clases;
          const claseExiste = clasesActuales.some(c => c.id === clase.id);
          
          if (!claseExiste) {
            this._updateState({ clases: [...clasesActuales, clase], loading: false });
          } else {
            this._updateState({ loading: false });
          }
        },
        error: (err) => this._updateState({ loading: false, error: 'Error al cargar clase' })
      })
    );
  }

  createClase(clase: Omit<Clase, 'id'>): Observable<Clase> {
    this._updateState({ loading: true, error: null });
    
    return this.http.post<Clase>(this.apiUrl, clase).pipe(
      tap((nuevaClase) => {
        this._updateState({
          clases: [...this._clasesState().clases, nuevaClase],
          loading: false
        });
      }),
      catchError(err => {
        this._updateState({ loading: false, error: 'Error al crear clase' });
        return throwError(() => err);
      })
    );
  }

  deleteClase(id: number): Observable<void> {
    this._updateState({ loading: true, error: null });
    
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this._updateState({
          clases: this._clasesState().clases.filter(c => c.id !== id),
          loading: false
        });
      }),
      catchError(err => {
        this.getClases();
        this._updateState({ loading: false, error: 'Error al eliminar clase' });
        return throwError(() => err);
      })
    );
  }
}