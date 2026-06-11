import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { UsuarioResponse } from '../../models/usuario-response.model';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="profile-layout" *ngIf="usuario">
        <div class="card profile-card">
          <!-- Avatar del Usuario -->
          <div class="avatar-section">
            <div class="user-avatar-glow"></div>
            <div class="user-avatar-large">
              {{ usuario.nombres.substring(0,1) }}{{ usuario.apellidos.substring(0,1) }}
            </div>
            <h2 class="user-display-name">{{ usuario.nombres }} {{ usuario.apellidos }}</h2>
            <span class="user-email-subtitle subtle-text">{{ usuario.email }}</span>
          </div>

          <div class="divider"></div>

          <!-- Información Detallada -->
          <div class="info-grid">
            <div class="info-field">
              <span class="info-label subtle-text">Nombres</span>
              <span class="info-value">{{ usuario.nombres }}</span>
            </div>
            <div class="info-field">
              <span class="info-label subtle-text">Apellidos</span>
              <span class="info-value">{{ usuario.apellidos }}</span>
            </div>
            <div class="info-field col-span-2">
              <span class="info-label subtle-text">Correo Electrónico</span>
              <span class="info-value">{{ usuario.email }}</span>
            </div>
            <div class="info-field">
              <span class="info-label subtle-text">Estado de Cuenta</span>
              <div>
                <span class="badge" [ngClass]="usuario.activo ? 'badge-success' : 'badge-danger'">
                  {{ usuario.activo ? 'Activa' : 'Suspendida' }}
                </span>
              </div>
            </div>
            <div class="info-field">
              <span class="info-label subtle-text">Roles asignados</span>
              <div class="roles-badges">
                <span *ngFor="let rol of usuario.roles" class="badge badge-info">{{ rol }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-layout {
      max-width: 600px;
      margin: 2rem auto;
    }

    .profile-card {
      background: rgba(17, 24, 39, 0.4);
      padding: 3rem 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .avatar-section {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 1.5rem;
      width: 100%;
    }

    .user-avatar-glow {
      position: absolute;
      width: 110px;
      height: 110px;
      border-radius: 50%;
      background: var(--primary-gradient);
      filter: blur(12px);
      opacity: 0.35;
      z-index: 1;
    }

    .user-avatar-large {
      position: relative;
      z-index: 2;
      width: 96px;
      height: 96px;
      border-radius: 50%;
      background: rgba(15, 23, 42, 0.9);
      border: 2px solid rgba(255, 255, 255, 0.1);
      color: #ffffff;
      font-size: 2.25rem;
      font-weight: 800;
      letter-spacing: -0.05em;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.25rem;
    }

    .user-display-name {
      font-size: 1.5rem;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 0.25rem;
    }

    .user-email-subtitle {
      font-size: 0.95rem;
    }

    .divider {
      width: 100%;
      height: 1px;
      background: rgba(255, 255, 255, 0.08);
      margin: 1.5rem 0;
    }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      width: 100%;
      text-align: left;
    }

    .info-field {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .col-span-2 {
      grid-column: span 2;
    }

    .info-label {
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .info-value {
      font-size: 1rem;
      font-weight: 700;
      color: #ffffff;
    }

    .roles-badges {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    @media (max-width: 640px) {
      .info-grid {
        grid-template-columns: 1fr;
      }
      .col-span-2 {
        grid-column: span 1;
      }
    }
  `]
})
export class PerfilComponent implements OnInit {
  usuario!: UsuarioResponse;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getPerfil().subscribe({
      next: (data) => this.usuario = data,
      error: (err) => console.error(err)
    });
  }
}