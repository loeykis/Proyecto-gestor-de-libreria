export interface Libro {
  id?: string;
  titulo: string;
  autor: string;
  editorial: string;
  isbn: string;
  categoria: string;
  anio: number;
  precio: number;
  stock: number;
  portada?: string;
  descripcion?: string;
}