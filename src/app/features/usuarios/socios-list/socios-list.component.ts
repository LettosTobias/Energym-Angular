import { Component, inject } from '@angular/core';
import { UsuarioService } from '../../../core/services/usuarios.service';
import { Usuario } from '../../../core/models/usuario.model';

@Component({
  selector: 'app-socios-list',
  imports: [],
  templateUrl: './socios-list.component.html',
})
export class SociosListComponent { 

  usuarioService = inject(UsuarioService)

  currentPage = 1;
  itemsPerPage = 15; // 15 registros por página

  getPaginatedUsers() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.usuarioService.usuarios().slice(startIndex, endIndex);
  }

  getTotalPages() {
    return Math.ceil(this.usuarioService.usuarios().length / this.itemsPerPage);
  }

  getFirstItemOnPage() {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  getLastItemOnPage() {
    const endIndex = this.currentPage * this.itemsPerPage;
    return endIndex > this.usuarioService.usuarios().length 
      ? this.usuarioService.usuarios().length 
      : endIndex;
  }

  getPages() {
    const totalPages = this.getTotalPages();
    const pages = [];
    
    // Mostrar máximo 5 páginas en la navegación
    let startPage = Math.max(1, this.currentPage - 2);
    let endPage = Math.min(totalPages, startPage + 4);
    
    if (endPage - startPage < 4) {
      startPage = Math.max(1, endPage - 4);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage() {
    if (this.currentPage < this.getTotalPages()) {
      this.currentPage++;
    }
  }

  goToPage(page: number) {
    this.currentPage = page;
  }



  eliminarUsuario(usuario:Usuario){
    this.usuarioService.eliminarUsuario(usuario.id).subscribe({
      next: () => {
        console.log('Usuario eliminado en backend y señal actualizada');
      },
      error: (err) => {
        console.error('Error al eliminar:', err);
        // La señal ya se habrá revertido automáticamente (gracias al catchError en el servicio)
      }
    });
    
  }



}
