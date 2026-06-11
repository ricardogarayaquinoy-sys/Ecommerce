import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

import { LoginRequest } from '../models/login-request.model';
import { RegisterRequest } from '../models/register-request.model';
import { AuthResponse } from '../models/auth-response.model';
import { UsuarioResponse } from '../models/usuario-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  private apiUrl = 'http://localhost:8080/api/auth';
  private meUrl = 'http://localhost:8080/api/me';
  private tokenKey = 'token';
  private userKey = 'usuario';

  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, data).pipe(
      tap(response => {
        if (this.isBrowser()) {
          localStorage.setItem(this.tokenKey, response.token);
        }
      })
    );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      tap(response => {
        if (this.isBrowser()) {
          localStorage.setItem(this.tokenKey, response.token);
        }
      })
    );
  }

  getPerfil(): Observable<UsuarioResponse> {
    return this.http.get<UsuarioResponse>(this.meUrl).pipe(
      tap(usuario => {
        if (this.isBrowser()) {
          localStorage.setItem(this.userKey, JSON.stringify(usuario));
        }
      })
    );
  }

  getUsuarioStorage(): UsuarioResponse | null {
    if (!this.isBrowser()) {
      return null;
    }

    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  isAdmin(): boolean {
    const usuario = this.getUsuarioStorage();
    return !!usuario?.roles?.includes('ADMIN');
  }

  logout(): void {
    if (this.isBrowser()) {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.userKey);
    }
  }

  getToken(): string | null {
    if (!this.isBrowser()) {
      return null;
    }
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }
}