import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './shared/components/footer.component';
import { NavBarComponent } from './shared/components/nav-bar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , FooterComponent , NavBarComponent],
    template: `<app-nav-bar />
                <main class="container  w-full min-h-screen pt-23 flex flex-col items-center">
                  <h1 class="text-4xl font-bold underline">{{title}}</h1>
                  <router-outlet></router-outlet>
                </main>
              <app-footer></app-footer>
              `,
  styleUrl: './app.css'
})
export class App {
  protected title = 'Energym'
}
