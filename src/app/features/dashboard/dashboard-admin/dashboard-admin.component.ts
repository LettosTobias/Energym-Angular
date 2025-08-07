import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PanelAdminComponent } from "../../../shared/components/panel-admin/panel-admin.component";
import { MenuStateService } from '../../../core/services/menu.state.service';
import { DashboardUsuarioMenuComponent } from "../../../shared/components/dashboard-usuario-menu/dashboard-usuario-menu.component";

@Component({
  selector: 'app-dashboard-admin',
  imports: [RouterOutlet, PanelAdminComponent],
  templateUrl: './dashboard-admin.component.html',
})
export class DashboardAdminComponent { 


  constructor(public menuService: MenuStateService){} 

}
