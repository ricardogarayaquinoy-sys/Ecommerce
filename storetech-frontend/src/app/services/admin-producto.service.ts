import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductoResponse } from '../models/producto-response.model';
import { ProductoRequest } from '../models/producto-request.model';

@Injectable({
  providedIn: 'root'
})
export class AdminProductoService {
  private apiUrl = 'http://localhost:8080/api/admin/productos';

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<ProductoResponse[]> {
    return this.http.get<ProductoResponse[]>(this.apiUrl);
  }

  actualizar(id: number, data: ProductoRequest): Observable<ProductoResponse> {
    return this.http.put<ProductoResponse>(`${this.apiUrl}/${id}`, data);
  }

  desactivar(id: number): Observable<ProductoResponse> {
    return this.http.patch<ProductoResponse>(`${this.apiUrl}/${id}/desactivar`, {});
  }
}