import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent implements OnInit {


  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.form = this.fb.group({  
      email: ['', [Validators.required, Validators.email]],
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      password: ['', Validators.required]
    });
  }
  
  switchToLogin() {
    this.router.navigate(['/login']); // Navega a /login
  }
  
  closeModal() {
    throw new Error('Method not implemented.');
  }
  
  onSubmit() {

    const data = { 
      email: this.form.get('email')?.value,
      nombre: this.form.get('nombre')?.value,
      apellido:this.form.get('apellido')?.value,
      password: this.form.get('password')?.value
    };

    console.log(data);
    this.authService.register(data).subscribe({
      next: (res) => {
        console.log('Registro exitoso:', res);
        this.router.navigate(['/login']); // Redirige al login después del registro exitoso
      },
      error: (err) => {
        console.error('Respuesta de error:', err);
        const mensaje = err?.error?.message || JSON.stringify(err.error) || 'Error desconocido';
        console.log('Error al registrar: ' + mensaje);
        
      }
    });
  }
}
