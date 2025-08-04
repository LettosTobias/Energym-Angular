import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PanelAdminComponent } from "../../../shared/components/panel-admin/panel-admin.component";

@Component({
  selector: 'app-dashboard-admin',
  imports: [RouterOutlet, PanelAdminComponent],
  templateUrl: './dashboard-admin.component.html',
})
export class DashboardAdminComponent { }
