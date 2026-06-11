import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { DireccionService } from '../../services/direccion.service';
import { Direccion } from '../../models/direccion.model';

@Component({
  selector: 'app-direcciones',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="page-title">Mis Direcciones</h2>
          <p class="subtle-text">Gestiona los destinos de envío para tus compras de tecnología</p>
        </div>
      </div>

      <div *ngIf="mensaje" class="message message-success animate-fade-in">
        <span>{{ mensaje }}</span>
      </div>

      <div class="direcciones-layout">
        <!-- Columna Izquierda: Formulario de Registro -->
        <div class="card form-panel">
          <h3>Añadir Nueva Dirección</h3>
          <p class="subtle-text" style="margin-bottom: 1.5rem;">Completa los detalles de entrega</p>
          
          <form [formGroup]="form" (ngSubmit)="guardar()" class="formulario-direcciones">
            <div class="form-row-2">
              <div class="form-group">
                <label>Departamento</label>
                <input type="text" formControlName="departamento" placeholder="Ej. Lima" />
              </div>
              <div class="form-group">
                <label>Provincia</label>
                <input type="text" formControlName="provincia" placeholder="Ej. Lima" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group">
                <label>Distrito</label>
                <input type="text" formControlName="distrito" placeholder="Ej. Miraflores" />
              </div>
              <div class="form-group">
                <label>Código Postal</label>
                <input type="text" formControlName="codigoPostal" placeholder="Ej. 15074" />
              </div>
            </div>

            <div class="form-group">
              <label>Dirección</label>
              <input type="text" formControlName="direccionLinea" placeholder="Calle, Avenida, Mz y Lote..." />
            </div>

            <div class="form-group">
              <label>Referencia</label>
              <input type="text" formControlName="referencia" placeholder="Frente a parque, portón verde..." />
            </div>

            <button type="submit" class="btn btn-primary w-full" [disabled]="form.invalid">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
              Guardar dirección
            </button>
          </form>
        </div>

        <!-- Columna Derecha: Listado de Direcciones -->
        <div class="direcciones-list-panel">
          <h3>Direcciones Registradas</h3>
          <div class="divider"></div>

          <div *ngIf="direcciones.length === 0" class="empty-state" style="padding: 2.5rem 1.5rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map"><path d="M14.106 5.553a2 2 0 0 0-1.788 0l-3.659 1.83a2 2 0 0 1-1.788 0L3 5.405V18l4.871 2.435a2 2 0 0 0 1.788 0l3.659-1.83a2 2 0 0 1 1.788 0L21 20.595V8l-4.871-2.435A2 2 0 0 0 14.106 5.553Z"/><path d="M9 5.8v14.4"/><path d="M15 3.8v14.4"/></svg>
            <p>No tienes direcciones registradas en tu perfil.</p>
          </div>

          <div class="direcciones-grid" *ngIf="direcciones.length > 0">
            <div *ngFor="let direccion of direcciones" class="card direccion-card">
              <div class="direccion-header">
                <div class="pin-avatar">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div class="direccion-meta">
                  <span class="direccion-location">{{ direccion.distrito }}, {{ direccion.provincia }}</span>
                  <span class="direccion-region subtle-text">{{ direccion.departamento }}</span>
                </div>
              </div>
              <div class="direccion-body">
                <p class="direccion-line"><strong>Dirección:</strong> {{ direccion.direccionLinea }}</p>
                <p class="direccion-ref subtle-text" *ngIf="direccion.referencia"><strong>Ref:</strong> {{ direccion.referencia }}</p>
                <p class="direccion-zip subtle-text" *ngIf="direccion.codigoPostal"><strong>C.P:</strong> {{ direccion.codigoPostal }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .direcciones-layout {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: 2rem;
      align-items: start;
    }

    .form-panel {
      background: rgba(17, 24, 39, 0.4);
      padding: 2rem;
    }

    .formulario-direcciones {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .form-row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .divider {
      width: 100%;
      height: 1px;
      background: rgba(255, 255, 255, 0.08);
      margin: 1rem 0 1.5rem 0;
    }

    .w-full {
      width: 100%;
    }

    .direcciones-grid {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .direccion-card {
      background: rgba(17, 24, 39, 0.5);
      border-color: rgba(255, 255, 255, 0.05);
      padding: 1.25rem;
    }

    .direccion-header {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      margin-bottom: 0.75rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      padding-bottom: 0.75rem;
    }

    .pin-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: rgba(6, 182, 212, 0.15);
      border: 1px solid rgba(6, 182, 212, 0.3);
      color: #22d3ee;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .direccion-meta {
      display: flex;
      flex-direction: column;
    }

    .direccion-location {
      font-weight: 700;
      color: #ffffff;
      font-size: 0.95rem;
    }

    .direccion-region {
      font-size: 0.8rem;
    }

    .direccion-body {
      font-size: 0.9rem;
      line-height: 1.4;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .direccion-line {
      color: #ffffff;
    }

    @media (max-width: 992px) {
      .direcciones-layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DireccionesComponent implements OnInit {
  direcciones: Direccion[] = [];
  mensaje = '';
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private direccionService: DireccionService
  ) {
    this.form = this.fb.group({
      departamento: ['', Validators.required],
      provincia: ['', Validators.required],
      distrito: ['', Validators.required],
      direccionLinea: ['', Validators.required],
      referencia: [''],
      codigoPostal: ['']
    });
  }

  ngOnInit(): void {
    this.cargarDirecciones();
  }

  cargarDirecciones(): void {
    this.direccionService.listar().subscribe({
      next: (data) => this.direcciones = data,
      error: (err) => console.error(err)
    });
  }

  guardar(): void {
    if (this.form.invalid) return;

    const nuevaDireccion: Direccion = {
      departamento: this.form.value.departamento || '',
      provincia: this.form.value.provincia || '',
      distrito: this.form.value.distrito || '',
      direccionLinea: this.form.value.direccionLinea || '',
      referencia: this.form.value.referencia || '',
      codigoPostal: this.form.value.codigoPostal || '',
      predeterminada: true,
      activo: true
    };

    this.direccionService.crear(nuevaDireccion).subscribe({
      next: () => {
        this.mensaje = 'Dirección guardada correctamente';
        this.form.reset();
        this.cargarDirecciones();
      },
      error: (err) => {
        this.mensaje = err?.error?.message || 'Error al guardar dirección';
      }
    });
  }
}