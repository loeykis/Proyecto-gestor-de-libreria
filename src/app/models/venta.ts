export interface Venta {
  id?: string;
  libroId: string;
  libroTitulo: string;
  autor: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
  fecha: Date;
}