import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MenuStateService {
  private isMenuOpen = signal(false);
  
  // Expone la señal como readonly
  menuState = this.isMenuOpen.asReadonly();

  toggleMenu() {
    this.isMenuOpen.update(current => !current);
  }

  setMenuState(state: boolean) {
    this.isMenuOpen.set(state);
  }
}