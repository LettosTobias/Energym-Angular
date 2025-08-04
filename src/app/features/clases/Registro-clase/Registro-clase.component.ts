import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ClaseService } from '../../../core/services/clase.service';
import { Clase } from '../../../core/models/clase.model';

@Component({
  selector: 'app-registro-clase',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro-clase.component.html',
})
export class RegistroClaseComponent{

}
