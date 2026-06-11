export interface Direccion {
  id?: number;
  departamento: string;
  provincia: string;
  distrito: string;
  direccionLinea: string;
  referencia: string;
  codigoPostal: string;
  predeterminada: boolean;
  activo: boolean;
}