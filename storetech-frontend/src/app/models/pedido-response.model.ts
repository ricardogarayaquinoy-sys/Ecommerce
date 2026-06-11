import { PedidoDetalleResponse } from './pedido-detalle-response.model';

export interface PedidoResponse {
  id: number;
  numeroPedido: string;
  estado: string;
  subtotal: number;
  costoEnvio: number;
  descuento: number;
  total: number;
  createdAt: string;
  detalles: PedidoDetalleResponse[];
}