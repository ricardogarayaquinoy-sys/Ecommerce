import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminProductoService } from '../../services/admin-producto.service';
import { ProductoResponse } from '../../models/producto-response.model';
import { ProductoRequest } from '../../models/producto-request.model';

@Component({
  selector: 'app-admin-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="page-title">Administrar Catálogo</h2>
          <p class="subtle-text">Control de inventario, precios y visualización de productos</p>
        </div>
      </div>

      <div *ngIf="mensaje" class="message animate-pulse" [ngClass]="tipoMensaje === 'error' ? 'message-error' : 'message-success'">
        <span>{{ mensaje }}</span>
      </div>

      <div *ngIf="productos.length === 0" class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-code"><circle cx="10" cy="10" r="7"/><path d="m21 21-6-6"/><path d="m8 8 2 2 4-4"/></svg>
        <h3>No hay productos para administrar</h3>
        <p>El catálogo se encuentra vacío actualmente.</p>
      </div>

      <div class="admin-grid" *ngIf="productos.length > 0">
        <div *ngFor="let producto of productos" class="card admin-product-card" [ngClass]="!producto.activo ? 'product-disabled' : ''">
          <div class="admin-product-header">
            <span class="sku-tag">SKU: {{ producto.sku }}</span>
            <span class="badge" [ngClass]="producto.activo ? 'badge-success' : 'badge-danger'">
              {{ producto.activo ? 'Activo' : 'Inactivo' }}
            </span>
          </div>

          <div class="form-grid-admin">
            <div class="form-group">
              <label>Nombre del Producto</label>
              <input [(ngModel)]="producto.nombre" placeholder="Ej. Mouse Gamer Razer Basilisk" />
            </div>

            <div class="form-group">
              <label>Identificador SKU</label>
              <input [(ngModel)]="producto.sku" placeholder="SKU" />
            </div>

            <div class="form-group col-span-2-admin">
              <label>Descripción detallada</label>
              <textarea [(ngModel)]="producto.descripcion" placeholder="Descripción del producto..."></textarea>
            </div>

            <div class="form-row-3">
              <div class="form-group">
                <label>Precio (S/)</label>
                <input type="number" [(ngModel)]="producto.precio" placeholder="Precio" />
              </div>

              <div class="form-group">
                <label>Stock actual</label>
                <input type="number" [(ngModel)]="producto.stock" placeholder="Stock" />
              </div>

              <div class="form-group">
                <label>Stock Mínimo</label>
                <input type="number" [(ngModel)]="producto.stockMinimo" placeholder="Stock mínimo" />
              </div>
            </div>

            <div class="form-group col-span-2-admin">
              <label>URL de la Imagen Principal</label>
              <input [(ngModel)]="producto.imagenPrincipal" placeholder="https://ejemplo.com/imagen.jpg" />
            </div>
          </div>

          <div class="meta-info-panel">
            <div class="meta-item">
              <span class="meta-label">Categoría:</span>
              <span class="meta-value">{{ producto.categoriaNombre }} (ID: {{ producto.categoriaId }})</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Marca:</span>
              <span class="meta-value">{{ producto.marcaNombre }} (ID: {{ producto.marcaId }})</span>
            </div>
          </div>

          <div class="card-footer-actions">
            <div class="toggles-wrapper">
              <label class="toggle-control">
                <input type="checkbox" [(ngModel)]="producto.destacado" />
                <span class="toggle-text">Destacado</span>
              </label>
              <label class="toggle-control">
                <input type="checkbox" [(ngModel)]="producto.activo" />
                <span class="toggle-text">Activo</span>
              </label>
            </div>

            <div class="actions-row-admin">
              <button class="btn btn-primary" (click)="guardar(producto)">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-save"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                Guardar
              </button>
              <button class="btn btn-danger" (click)="desactivar(producto.id)" *ngIf="producto.activo">
                Desactivar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-grid {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .admin-product-card {
      background: rgba(17, 24, 39, 0.4);
      padding: 2rem;
      border-color: rgba(255, 255, 255, 0.05);
      transition: var(--transition);
    }

    .admin-product-card.product-disabled {
      opacity: 0.6;
      border-color: rgba(239, 68, 68, 0.15);
    }

    .admin-product-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      padding-bottom: 0.75rem;
    }

    .sku-tag {
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }

    .form-grid-admin {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;
    }

    .col-span-2-admin {
      grid-column: span 2;
    }

    .form-row-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 1rem;
      grid-column: span 2;
    }

    .meta-info-panel {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      background: rgba(15, 23, 42, 0.4);
      padding: 1rem 1.5rem;
      border-radius: var(--radius-sm);
      margin: 1.5rem 0;
      border: 1px solid rgba(255, 255, 255, 0.03);
    }

    .meta-item {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }

    .meta-label {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--text-muted);
    }

    .meta-value {
      font-size: 0.9rem;
      font-weight: 700;
      color: #ffffff;
    }

    .card-footer-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      padding-top: 1.25rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .toggles-wrapper {
      display: flex;
      gap: 1.5rem;
    }

    .toggle-control {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--text-muted);
    }

    .toggle-control input[type="checkbox"] {
      width: 18px;
      height: 18px;
      cursor: pointer;
      accent-color: var(--primary);
    }

    .toggle-control input[type="checkbox"]:checked + .toggle-text {
      color: #ffffff;
    }

    .actions-row-admin {
      display: flex;
      gap: 0.75rem;
    }

    @media (max-width: 768px) {
      .form-grid-admin {
        grid-template-columns: 1fr;
      }
      .col-span-2-admin {
        grid-column: span 1;
      }
      .form-row-3 {
        grid-template-columns: 1fr;
        grid-column: span 1;
      }
      .meta-info-panel {
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }
      .card-footer-actions {
        flex-direction: column;
        align-items: flex-start;
      }
      .actions-row-admin {
        width: 100%;
      }
      .actions-row-admin button {
        flex: 1;
      }
    }
  `]
})
export class AdminProductosComponent implements OnInit {
  productos: ProductoResponse[] = [];
  mensaje = '';
  tipoMensaje: 'success' | 'error' = 'success';

  constructor(private adminProductoService: AdminProductoService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.adminProductoService.listarTodos().subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: (err) => {
        console.error(err);
        this.mensaje = err?.error?.message || 'Error al cargar productos';
        this.tipoMensaje = 'error';
      }
    });
  }

  guardar(producto: ProductoResponse): void {
    if (producto.categoriaId == null || producto.marcaId == null) {
      this.mensaje = 'El producto no tiene categoriaId o marcaId válidos. Revisa el backend de admin productos.';
      this.tipoMensaje = 'error';
      return;
    }

    const payload: ProductoRequest = {
      categoriaId: producto.categoriaId,
      marcaId: producto.marcaId,
      nombre: producto.nombre,
      sku: producto.sku,
      descripcion: producto.descripcion,
      precio: Number(producto.precio),
      stock: Number(producto.stock),
      stockMinimo: Number(producto.stockMinimo),
      imagenPrincipal: producto.imagenPrincipal,
      destacado: producto.destacado,
      activo: producto.activo
    };

    console.log('Payload enviado al actualizar producto:', payload);

    this.adminProductoService.actualizar(producto.id, payload).subscribe({
      next: () => {
        this.mensaje = 'Producto actualizado correctamente';
        this.tipoMensaje = 'success';
        this.cargar();
      },
      error: (err) => {
        console.error(err);
        this.mensaje = err?.error?.message || 'Error al actualizar producto';
        this.tipoMensaje = 'error';
      }
    });
  }

  desactivar(id: number): void {
    this.adminProductoService.desactivar(id).subscribe({
      next: () => {
        this.mensaje = 'Producto desactivado correctamente';
        this.tipoMensaje = 'success';
        this.cargar();
      },
      error: (err) => {
        console.error(err);
        this.mensaje = err?.error?.message || 'Error al desactivar producto';
        this.tipoMensaje = 'error';
      }
    });
  }
}