import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { LibroService } from '../../services/libro';
import { Libro } from '../../models/libro';

@Component({
  selector: 'app-libro-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './libro-form.html',
  styleUrl: './libro-form.css'
})
export class LibroFormComponent implements OnInit {
  private libroService = inject(LibroService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  esEdicion = false;
  libroId = '';
  categorias = ['Ficción', 'No Ficción', 'Ciencia', 'Historia', 'Romance', 'Terror', 'Infantil', 'Académico', 'Arte'];

  libro: Libro = {
    titulo: '', autor: '', editorial: '', isbn: '',
    categoria: '', anio: new Date().getFullYear(),
    precio: 0, stock: 0, portada: '', descripcion: ''
  };

  ngOnInit() {
    this.libroId = this.route.snapshot.paramMap.get('id') || '';
    if (this.libroId) {
      this.esEdicion = true;
      this.libroService.getLibro(this.libroId).subscribe(data => this.libro = data);
    }
  }

  async guardar() {
    if (this.esEdicion) {
      await this.libroService.actualizarLibro(this.libroId, this.libro);
    } else {
      await this.libroService.agregarLibro(this.libro);
    }
    this.router.navigate(['/']);
  }

  cancelar() { this.router.navigate(['/']); }
}