import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [ReactiveFormsModule , CommonModule]
})
export class LoginComponent {
  loginForm: FormGroup;


  constructor(
                private fb: FormBuilder,
                private authService: AuthService,
                private router: Router
              ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Datos del login:', this.loginForm.value);
      const form = this.loginForm.value;     
    const data = { 
      email: form.email,
      nombre: form.nombre || ' ', 
      apellido: form.apellido || ' ', 
      password: form.password
    };

      this.authService.login(data).subscribe({
        next: (res) => {
          localStorage.removeItem("token");
          localStorage.removeItem("id");
          this.authService.saveTokenAndId(res.token , res.id);

        if (this.authService.isAdmin()) {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/home']);
        }
      },
      error: (err) => {
        console.error('Respuesta de error:', err);
        const mensaje = err?.error?.message || JSON.stringify(err.error) || 'Error desconocido';
        console.log('Error al registrar: ' + mensaje);
        
      }
    });
    }
  }

}