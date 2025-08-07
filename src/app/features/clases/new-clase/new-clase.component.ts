import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClaseService } from '../../../core/services/clase.service';
import { Clase } from '../../../core/models/clase.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-clase',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './new-clase.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewClaseComponent {
  private fb = inject(FormBuilder);
  private claseService = inject(ClaseService);
  private router = inject(Router);

  // Señales para el estado del componente
  loading = signal(false);
  error = signal<string | null>(null);
  success = signal(false);

  // Opciones para los selectores
  diasSemana = [
    { value: 'Lunes', label: 'Lunes' },
    { value: 'Martes', label: 'Martes' },
    { value: 'Miércoles', label: 'Miércoles' },
    { value: 'Jueves', label: 'Jueves' },
    { value: 'Viernes', label: 'Viernes' },
    { value: 'Sábado', label: 'Sábado' },
    { value: 'Domingo', label: 'Domingo' }
  ];

  horariosDisponibles = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00', '22:00'
  ];

  // Formulario reactivo
  claseForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    entrenador: ['', [Validators.required, Validators.minLength(3)]],
    dia: ['', Validators.required],
    horario: ['', Validators.required],
    capacidad: [1, [Validators.required, Validators.min(1), Validators.max(50)]]
  });

  onSubmit(): void {
    if (this.claseForm.valid) {
      this.loading.set(true);
      this.error.set(null);
      this.success.set(false);

      const nuevaClase: Omit<Clase, 'id'> = this.claseForm.value;

      this.claseService.createClase(nuevaClase).subscribe({
        next: (claseCreada) => {
          this.loading.set(false);
          this.success.set(true);
          this.claseForm.reset();
          
          // Redirigir después de 2 segundos
          setTimeout(() => {
            this.router.navigate(['/admin/clases']);
          }, 2000);
        },
        error: (err) => {
          this.loading.set(false);
          this.error.set('Error al crear la clase. Por favor, inténtalo de nuevo.');
          console.error('Error creando clase:', err);
        }
      });
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.claseForm.controls).forEach(key => {
        this.claseForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/clases']);
  }

  // Métodos auxiliares para validación
  isFieldInvalid(fieldName: string): boolean {
    const field = this.claseForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.claseForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${fieldName} es requerido`;
      if (field.errors['minlength']) return `${fieldName} debe tener al menos ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['min']) return `${fieldName} debe ser mayor a ${field.errors['min'].min}`;
      if (field.errors['max']) return `${fieldName} debe ser menor a ${field.errors['max'].max}`;
    }
    return '';
  }
}
