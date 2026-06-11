export interface ProductoResponse {
  id: number;
  nombre: string;
  sku: string;
  descripcion: string;
  precio: number;
  stock: number;
  stockMinimo: number;
  imagenPrincipal: string;
  destacado: boolean;
  activo: boolean;
  categoriaId: number;
  categoriaNombre: string;
  marcaId: number;
  marcaNombre: string;
}