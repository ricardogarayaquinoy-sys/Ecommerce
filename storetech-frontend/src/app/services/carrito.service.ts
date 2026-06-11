import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Carrito } from '../models/carrito.model';
import { AgregarCarritoRequest } from '../models/agregar-carrito-request.model';
import { ActualizarCantidadRequest } from '../models/actualizar-cantidad-request.model';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private apiUrl = 'http://localhost:8080/api/carrito';

  constructor(private http: HttpClient) {}

  verCarrito(): Observable<Carrito> {
    return this.http.get<Carrito>(this.apiUrl);
  }

  agregarProducto(data: AgregarCarritoRequest): Observable<Carrito> {
    return this.http.post<Carrito>(`${this.apiUrl}/agregar`, data);
  }

  actualizarCantidad(itemId: number, data: ActualizarCantidadRequest): Observable<Carrito> {
    return this.http.put<Carrito>(`${this.apiUrl}/item/${itemId}`, data);
  }

  eliminarItem(itemId: number): Observable<Carrito> {
    return this.http.delete<Carrito>(`${this.apiUrl}/item/${itemId}`);
  }
}