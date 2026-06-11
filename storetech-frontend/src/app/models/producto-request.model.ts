export interface ProductoRequest {
  categoriaId: number;
  marcaId: number;
  nombre: string;
  sku: string;
  descripcion: string;
  precio: number;
  stock: number;
  stockMinimo: number;
  imagenPrincipal: string;
  destacado: boolean;
  activo: boolean;
}