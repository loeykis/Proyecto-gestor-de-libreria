import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Libro } from '../../models/libro';
import { LibroService } from '../../services/libro';

@Component({
  selector: 'app-libro-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './libro-card.html',
  styleUrl: './libro-card.css'
})
export class LibroCardComponent {
  @Input() libro!: Libro;
  @Output() eliminar = new EventEmitter<string>();
  @Output() vendido = new EventEmitter<void>();

  mostrarModal = false;
  cantidad = 1;

  constructor(private libroService: LibroService) {}

  onVender() { this.mostrarModal = true; this.cantidad = 1; }
  cerrarModal() { this.mostrarModal = false; }
  incrementar() { if (this.cantidad < this.libro.stock) this.cantidad++; }
  decrementar() { if (this.cantidad > 1) this.cantidad--; }

  async confirmarVenta() {
    await this.libroService.venderLibro(this.libro, this.cantidad);
    this.mostrarModal = false;
    this.vendido.emit();
  }
}