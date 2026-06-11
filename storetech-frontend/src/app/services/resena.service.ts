import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Resena } from '../models/resena.model';
import { ResenaRequest } from '../models/resena-request.model';

@Injectable({
  providedIn: 'root'
})
export class ResenaService {

  private apiUrl = 'http://localhost:8080/api/resenas';

  constructor(private http: HttpClient) {}

  listarPorProducto(productoId: number): Observable<Resena[]> {
    return this.http.get<Resena[]>(`${this.apiUrl}/producto/${productoId}`);
  }

  crear(data: ResenaRequest): Observable<Resena> {
    return this.http.post<Resena>(this.apiUrl, data);
  }
}