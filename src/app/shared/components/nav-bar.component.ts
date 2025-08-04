import { Component, inject, OnInit, output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AuthService } from "../../core/services/auth.service";
import { CapitalizedPipe } from "../pipes/capitalized-pipe";
import { Router } from "@angular/router";
import { MenuStateService } from "../../core/services/menu.state.service";
@Component({
  selector: 'app-nav-bar',
  imports: [CommonModule, CapitalizedPipe],
  template: `<nav class="bg-gray-800 text-white py-4 fixed top-0 left-0 w-full z-50  shadow-md">
                <div class="max-w-screen-xl mx-auto px-4 flex justify-between items-center">
                          <button (click)="menuService.toggleMenu()"  class="text-white focus:outline-none hover:cursor-pointer">
                            <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                                    d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                          </button>
                    <img [src]="logoUrl" alt="Logo" class="h-15 w-15 rounded-full">
                    <ul class="flex space-x-4">
                        <li *ngIf="userName"><a href="#" class="hover:text-gray-300">{{ userName | capitalized}}</a></li>
                        <li><a href="#" class="hover:text-gray-300">Inicio</a></li>
                        <li><a href="#" class="hover:text-gray-300">Servicios</a></li>
                        <li><a (click)="onLogout()" class="hover:text-gray-300 hover:cursor-pointer">Cerrar sesion</a></li>
                    </ul>
                </div>
            </nav>`,
})



export class NavBarComponent implements OnInit {
  
  protected title = 'NavBar Energym';
  protected logoUrl = 'logo.png';
  private authService = inject(AuthService);
  currentUser = this.authService.currentUser();
  userName : string | null = '';


  constructor(public menuService: MenuStateService) {}

  ngOnInit() {
    this.userName  = this.authService.getNombreUsuario();
  }
  
  onLogout() {
    this.authService.logout();
  }


}

