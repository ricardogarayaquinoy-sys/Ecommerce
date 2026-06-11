import { ProductoResponse } from './producto-response.model';

export interface CarritoItem {
  id: number;
  producto: ProductoResponse;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}