export interface Resena {
  id: number;
  calificacion: number;
  comentario: string;
  estado: string;
  usuario?: {
    id: number;
    nombres: string;
    apellidos: string;
    email: string;
  };
}