import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MenuStateService } from '../../../core/services/menu.state.service';

@Component({
  selector: 'app-panel-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
            <!-- Menú lateral de opciones administrativas -->
            <div class="">
                <h3 class="text-lg font-semibold text-gray-800 mb-5">Panel de Administración</h3>
              
                <nav class="space-y-2">
                  <!-- Opción Traer todos los socios -->
                  <a 
                    routerLink="/admin/socios"
                    routerLinkActive="bg-blue-50 text-blue-700 border-blue-200"
                    class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-blue-50 hover:text-blue-700 transition-all duration-200"
                  >
                    Traer todos los socios
                  </a>
                  
                  <!-- Opción Eliminar Socios -->
                  <a 
                    routerLink="/admin/socios/eliminar"
                    routerLinkActive="bg-red-50 text-red-700 border-red-200"
                    class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-red-50 hover:text-red-700 transition-all duration-200"
                  >
                    Eliminar Socios
                  </a>
                  
                  <!-- Opción Ver todas las reservas -->
                  <a 
                    routerLink="/admin/reservas"
                    routerLinkActive="bg-green-50 text-green-700 border-green-200"
                    class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-green-50 hover:text-green-700 transition-all duration-200"
                  >
                    Ver todas las reservas
                  </a>
                  
                  <!-- Opción Ver todas las clases -->
                  <a 
                    routerLink="/admin/clases"
                    routerLinkActive="bg-purple-50 text-purple-700 border-purple-200"
                    class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-purple-50 hover:text-purple-700 transition-all duration-200"
                  >
                    Ver todas las clases
                  </a>
                  
                  <!-- Opción Crear una nueva clase -->
                  <a 
                    routerLink="/admin/clase/nueva"
                    routerLinkActive="bg-yellow-50 text-yellow-700 border-yellow-200"
                    class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-yellow-50 hover:text-yellow-700 transition-all duration-200"
                  >
                    Crear una nueva clase
                  </a>
                  
                  <!-- Opción Eliminar una clase -->
                  <a 
                    routerLink="/admin/clases/eliminar"
                    routerLinkActive="bg-pink-50 text-pink-700 border-pink-200"
                    class="block w-full px-4 py-3 rounded-lg border border-transparent hover:bg-pink-50 hover:text-pink-700 transition-all duration-200"
                  >
                    Eliminar una clase
                  </a>
                </nav>

                <!-- Separador -->
                <div class="my-5 border-t border-gray-200"></div>
                
              <!-- Opciones adicionales -->
                <div class="space-y-2">
                  <a href="#" class="block px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-all">Inicio</a>
                  <a href="#" class="block px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-all">Configuración</a>
                  <a href="#" class="block px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-all">Cerrar sesión</a>
                </div>
              </div>
           `
})
export class PanelAdminComponent {


  constructor(public menuService: MenuStateService){}
}
