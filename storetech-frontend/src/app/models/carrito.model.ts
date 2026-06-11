import { CarritoItem } from './carrito-item.model';

export interface Carrito {
  id: number;
  estado: string;
  items: CarritoItem[];
}