import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenuStateService } from '../../../core/services/menu.state.service';

@Component({
  selector: 'app-dashboard-usuario-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `

            <!-- Menú lateral de opciones -->
            <div class="">
              <h3 class="text-lg font-semibold text-gray-800 mb-5">Opciones</h3>
              
              <nav class="space-y-2">
                <!-- Opción Registro de Clases -->
                <a 
                  routerLink="/socio/registro-clase"
                  routerLinkActive="bg-blue-50 text-blue-700 border-blue-200"
                  class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-blue-50 hover:text-blue-700 transition-all duration-200"
                >
                  Reservar Clase
                </a>
                
                <!-- Opción Listado de Clases -->
                <a 
                  routerLink="/socio/listado-clases"
                  routerLinkActive="bg-blue-50 text-blue-700 border-blue-200"
                  class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-blue-50 hover:text-blue-700 transition-all duration-200"
                >
                  Listado de Clases
                </a>
                
                <!-- Opción Mis Reservas -->
                <a 
                  routerLink="/socio/reservas-usuario"
                  routerLinkActive="bg-blue-50 text-blue-700 border-blue-200"
                  class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-blue-50 hover:text-blue-700 transition-all duration-200"
                >
                  Mis Reservas
                </a>
              </nav>

              <!-- Separador -->
              <div class="my-5 border-t border-gray-200"></div>

              <!-- Opciones adicionales -->
              <div class="space-y-2">
                <a href="#" class="block px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-all">Inicio</a>
                <a href="#" class="block px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-all">Servicios</a>
                <a href="#" class="block px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-all">Cerrar sesión</a>
              </div>
            </div>
           `
})
export class DashboardUsuarioMenuComponent {


  constructor(public menuService: MenuStateService){}
}