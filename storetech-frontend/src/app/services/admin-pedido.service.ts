import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PedidoResponse } from '../models/pedido-response.model';

@Injectable({
  providedIn: 'root'
})
export class AdminPedidoService {
  private apiUrl = 'http://localhost:8080/api/admin/pedidos';

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<PedidoResponse[]> {
    return this.http.get<PedidoResponse[]>(this.apiUrl);
  }

  actualizarEstado(id: number, estado: string): Observable<PedidoResponse> {
    return this.http.patch<PedidoResponse>(`${this.apiUrl}/${id}/estado`, { estado });
  }
}