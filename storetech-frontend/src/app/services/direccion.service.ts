import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Direccion } from '../models/direccion.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DireccionService {

  private apiUrl = 'http://localhost:8080/api/direcciones';

  constructor(private http: HttpClient) {}

  listar(): Observable<Direccion[]> {
    return this.http.get<Direccion[]>(this.apiUrl);
  }

  crear(data: Direccion): Observable<Direccion> {
    return this.http.post<Direccion>(this.apiUrl, data);
  }
}