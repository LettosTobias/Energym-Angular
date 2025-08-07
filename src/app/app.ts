import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './shared/components/footer.component';
import { NavBarComponent } from './shared/components/nav-bar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , FooterComponent , NavBarComponent],
    template: `<app-nav-bar />
                <main class="container  w-full min-h-screen pt-23 flex flex-col items-center">
                  <h1 class="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
                      {{title}}
                  </h1>
                  <router-outlet></router-outlet>
                </main>
              <app-footer></app-footer>
              `,
  styleUrl: './app.css'
})
export class App {
  protected title = 'Energym'
}
