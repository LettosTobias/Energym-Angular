import { Component } from '@angular/core';
import { DashboardUsuarioComponent } from "../dashboard-usuario/dashboard-usuario.component";
import { DashboardAdminComponent } from "../dashboard-admin/dashboard-admin.component";
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard-home',
  imports: [DashboardUsuarioComponent, DashboardAdminComponent],
  template: `
          <main class="container flex w-full">
            @if (auth.isAdmin()) {
              <app-dashboard-admin class=" flex w-full"/>
            } @else {
              <app-dashboard-usuario class=" flex w-full"/>
            }
          </main>
        `,

})
export class DashboardHomeComponent {
  constructor(public auth: AuthService) {
  }
 }
