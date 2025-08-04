import { Component, Inject } from '@angular/core';
import { ListadoClasesComponent } from "../../clases/listado-clases.component";
import { RegistroClaseComponent } from "../../clases/Registro-clase/Registro-clase.component";
import { ReservasPorUsuarioComponent } from '../../reservas/reservasPorUsuario/reservasPorUsuario.component';
import { RouterModule } from "@angular/router";
import { MenuStateService } from '../../../core/services/menu.state.service';
import { DashboardUsuarioMenuComponent } from "../../../shared/components/dashboard-usuario-menu/dashboard-usuario-menu.component";


@Component({
  selector: 'app-dashboard-usuario',
  imports: [RouterModule, DashboardUsuarioMenuComponent],
  template:`
            @if (menuService.menuState()) {

              <div class=" flex flex-row h-screen bg-gray-50 p-6 text-gray-800 absolute top-23 left-0 z-40 transform transition-transform duration-300 " >
                <app-dashboard-usuario-menu></app-dashboard-usuario-menu>
            </div>  
            }

            <router-outlet></router-outlet>
            ` ,

})
export class DashboardUsuarioComponent { 


  constructor(public menuService: MenuStateService){

  }
}
