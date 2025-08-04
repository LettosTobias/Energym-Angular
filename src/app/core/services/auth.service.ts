import { HttpClient } from "@angular/common/http";
import { Injectable, signal } from "@angular/core";
import { Observable, tap } from "rxjs";
import { RegisterRequest } from "../models/RegisterRequest";
import { jwtDecode } from "jwt-decode";
import { Router } from "@angular/router";
import { LoginResponse } from "../models/LoginResponse";



interface JwtPayload {
  sub: string;
  nombre: string;
  id:number;
  rol: string;
  exp: number;
}


@Injectable({ providedIn: 'root' })
export class AuthService {

  currentUser = signal<{nombre:string , rol:string  , id: number } | null>(null);
  private apiUrl = 'http://localhost:9090/api/auth';

  constructor(private http: HttpClient , private router:Router) {
  }

  register(request: RegisterRequest): Observable<any> {

   return this.http.post(`${this.apiUrl}/register`, request);
  }

  login(request : RegisterRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request)
            .pipe(
                tap(response => {
                  console.log(response.id)
                    this.saveTokenAndId(response.token , response.id);
                    const nombreUsuario = this.getNombreUsuario();
                    if (nombreUsuario) {
                        this.currentUser.set({ nombre: nombreUsuario, rol: this.getRol() ?? '' ,  id: response.id });
                    }
                })
            );
  }
    
    saveTokenAndId(token: string , usuarioId: number): void {
        localStorage.setItem('token', token);
        localStorage.setItem('userId' , usuarioId.toString());
    }

    getRol(): string | null {
        const token = localStorage.getItem('token');
        if (!token) return null;
        try {
            const payload = jwtDecode<JwtPayload>(token);
            return payload.rol;
        } catch (error) {
            console.error("❌ Error al decodificar token:", error);
            return null;
        }
    }

    getUserId(): number | null {
        const token = localStorage.getItem('token');
        if (!token) return null;
        try {
          const payload = jwtDecode<JwtPayload>(token);
          return payload.id;
        } catch (error) {
          console.error("❌ Error al decodificar token:", error);
          return null;
        }

    }


    isAdmin(): boolean {
        return this.getRol() === 'ADMIN';
    }

    logout() {
      this.currentUser.set(null);
      localStorage.removeItem('token');
      this.router.navigate(['/login']);

    }

    getNombreUsuario(): string | null {
        const token = localStorage.getItem('token');
        if (!token) return null;

        try {
        const payload = jwtDecode<JwtPayload>(token);
        return payload.nombre;
        } catch (error) {
        console.error("❌ Error al decodificar token:", error);
        return null;
        }
   }
}
