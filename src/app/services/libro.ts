import { Injectable, inject } from '@angular/core';
import {
  Firestore, collection, collectionData,
  doc, addDoc, updateDoc, deleteDoc, docData
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro';
import { Venta } from '../models/venta';

@Injectable({ providedIn: 'root' })
export class LibroService {
  private firestore = inject(Firestore);
  private librosRef = collection(this.firestore, 'libros');
  private ventasRef = collection(this.firestore, 'ventas');

  getLibros(): Observable<Libro[]> {
    return collectionData(this.librosRef, { idField: 'id' }) as Observable<Libro[]>;
  }

  getLibro(id: string): Observable<Libro> {
    const libroDoc = doc(this.firestore, `libros/${id}`);
    return docData(libroDoc, { idField: 'id' }) as Observable<Libro>;
  }

  agregarLibro(libro: Libro): Promise<any> {
    return addDoc(this.librosRef, libro);
  }

  actualizarLibro(id: string, libro: Partial<Libro>): Promise<void> {
    const libroDoc = doc(this.firestore, `libros/${id}`);
    return updateDoc(libroDoc, libro);
  }

  eliminarLibro(id: string): Promise<void> {
    const libroDoc = doc(this.firestore, `libros/${id}`);
    return deleteDoc(libroDoc);
  }

  registrarVenta(venta: Venta): Promise<any> {
    return addDoc(this.ventasRef, { ...venta, fecha: new Date() });
  }

  getVentas(): Observable<Venta[]> {
    return collectionData(this.ventasRef, { idField: 'id' }) as Observable<Venta[]>;
  }

  async venderLibro(libro: Libro, cantidad: number): Promise<void> {
    const nuevoStock = libro.stock - cantidad;
    await this.actualizarLibro(libro.id!, { stock: nuevoStock });
    await this.registrarVenta({
      libroId: libro.id!,
      libroTitulo: libro.titulo,
      autor: libro.autor,
      cantidad,
      precioUnitario: libro.precio,
      total: libro.precio * cantidad,
      fecha: new Date()
    });
  }
}