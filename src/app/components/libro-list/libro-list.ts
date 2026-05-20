import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LibroService } from '../../services/libro';
import { LibroCardComponent } from '../libro-card/libro-card';
import { Libro } from '../../models/libro';

@Component({
  selector: 'app-libro-list',
  standalone: true,
  imports: [CommonModule, FormsModule, LibroCardComponent],
  templateUrl: './libro-list.html',
  styleUrl: './libro-list.css'
})
export class LibroListComponent {
  private libroService = inject(LibroService);

  libros = signal<Libro[]>([]);
  busqueda = signal('');
  filtroCategoria = signal('');
  filtroStock = signal('todos');

  categorias = ['Ficción', 'No Ficción', 'Ciencia', 'Historia', 'Romance', 'Terror', 'Infantil', 'Académico', 'Arte'];

  librosFiltrados = computed(() => {
    return this.libros().filter(l => {
      const matchBusqueda = l.titulo.toLowerCase().includes(this.busqueda().toLowerCase()) ||
                            l.autor.toLowerCase().includes(this.busqueda().toLowerCase()) ||
                            l.isbn.includes(this.busqueda());
      const matchCat = !this.filtroCategoria() || l.categoria === this.filtroCategoria();
      const matchStock = this.filtroStock() === 'todos' ||
                         (this.filtroStock() === 'disponible' && l.stock > 0) ||
                         (this.filtroStock() === 'agotado' && l.stock === 0) ||
                         (this.filtroStock() === 'bajo' && l.stock > 0 && l.stock <= 3);
      return matchBusqueda && matchCat && matchStock;
    });
  });

  totalStock = computed(() => this.libros().reduce((a, b) => a + b.stock, 0));
  librosAgotados = computed(() => this.libros().filter(l => l.stock === 0).length);
  valorInventario = computed(() => this.libros().reduce((a, b) => a + (b.precio * b.stock), 0));

  constructor() {
    this.libroService.getLibros().subscribe(data => this.libros.set(data));
  }

  eliminar(id: string) {
    if (confirm('¿Eliminar este producto?')) {
      this.libroService.eliminarLibro(id);
    }
  }

  onVendido() { console.log('Venta registrada'); }
}