import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Wishlist } from '../models/wishlist.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  private apiUrl = 'http://localhost:8080/api/wishlist';

  constructor(private http: HttpClient) {}

  listar(): Observable<Wishlist[]> {
    return this.http.get<Wishlist[]>(this.apiUrl);
  }

  agregar(productoId: number): Observable<Wishlist> {
    return this.http.post<Wishlist>(`${this.apiUrl}/${productoId}`, {});
  }

  eliminar(productoId: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${productoId}`, { responseType: 'text' });
  }
}