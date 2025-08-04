import { Routes } from '@angular/router';
import { DashboardHomeComponent } from './features/dashboard/DashboardHome/DashboardHome.component';
import { SociosListComponent } from './features/usuarios/socios-list/socios-list.component';
import { DeleteSociosComponent } from './features/usuarios/delete-socios/delete-socios.component';
import { ReservasListComponent } from './features/reservas/reservas-list/reservas-list.component';
import { ListadoClasesComponent } from './features/clases/listado-clases.component';
import { NewClaseComponent } from './features/clases/new-clase/new-clase.component';
import { ClaseCardComponent} from './features/clases/clase-card/clase-card.component';
import { DashboardAdminComponent } from './features/dashboard/dashboard-admin/dashboard-admin.component';
import { RoleGuard } from './core/guards/auth.guard';
import { ClasesComponent } from './features/clases/clases/clases.component';
import { DashboardUsuarioComponent } from './features/dashboard/dashboard-usuario/dashboard-usuario.component';
import { RegistroClaseComponent } from './features/clases/Registro-clase/Registro-clase.component';
import { ReservasPorUsuarioComponent } from './features/reservas/reservasPorUsuario/reservasPorUsuario.component';

export const routes: Routes = [


    {  
      path: 'home', 
      component: DashboardHomeComponent,
    },
    { 
      path: 'register',
      loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) 
    },
    {
      path: 'login',
      loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
    },
    {
      path:'admin',
      component: DashboardAdminComponent,
       canActivate: [RoleGuard],
          children: [ // Rutas hijas
            {
              path: 'socios',
              component: SociosListComponent,
              children: [
                        {
                          path: 'eliminar',
                          component: DeleteSociosComponent // /admin/socios/eliminar
                        },
              ]
            },
            {
              path: 'reservas',
              component: ReservasListComponent // /admin/reservas
            },
            {
              path: 'clases',
              component: ClasesComponent, // /admin/clases
              children: [ // Sub-rutas hijas
                {
                  path: 'eliminar',
                  component: ClaseCardComponent // /admin/clases/eliminar
                }
              ]
            },
            {
                  path: 'clase/nueva',
                  component: NewClaseComponent // /admin/clases/nueva
            },
          ]
    },
  {
    path: "socio",
    component: DashboardUsuarioComponent,
    children: [
      { path: 'registro-clase', component: ListadoClasesComponent },
      { path: 'listado-clases', component: ClasesComponent },
      { path: 'reservas-usuario', component: ReservasPorUsuarioComponent },
      { path: '', redirectTo: 'registro-clase', pathMatch: 'full' }
    ]
  },
    {
        path:'**',
        redirectTo: 'home'
    }
];
