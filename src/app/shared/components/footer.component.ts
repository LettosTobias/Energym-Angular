import { Component } from "@angular/core";

@Component({
  selector: 'app-footer',
  imports: [],
  template: `<footer class="bg-gray-800 text-white py-6 mt-10 w-full absolute z-9">
                <div class="max-w-screen-xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    
                    <p class="text-sm text-gray-400">
                    © {{ currentYear }} Gimnasio Energym 💪🏽. Todos los derechos reservados.
                    </p>

                    <ul class="flex space-x-4 text-sm text-gray-300">
                    <li><a href="#" class="hover:text-white transition">Inicio</a></li>
                    <li><a href="#" class="hover:text-white transition">Contacto</a></li>
                    <li><a href="#" class="hover:text-white transition">Términos</a></li>
                    </ul>
                </div>
            </footer>`,
})


export class FooterComponent {
  protected title = 'Footer Energym';
    currentYear = new Date().getFullYear();
}