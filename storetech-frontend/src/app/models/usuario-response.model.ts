export interface UsuarioResponse {
  id: number;
  nombres: string;
  apellidos: string;
  email: string;
  activo: boolean;
  bloqueado: boolean;
  roles: string[];
}