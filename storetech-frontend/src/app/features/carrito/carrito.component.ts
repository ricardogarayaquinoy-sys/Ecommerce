import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';
import { Carrito } from '../../models/carrito.model';
import { FormsModule } from '@angular/forms';
import { Direccion } from '../../models/direccion.model';
import { DireccionService } from '../../services/direccion.service';
import { PedidoService } from '../../services/pedido.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="page-title">Mi Carrito de Compras</h2>
          <p class="subtle-text">Gestiona los accesorios seleccionados para tu orden</p>
        </div>
        <a routerLink="/direcciones" class="btn btn-secondary">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          Gestionar direcciones
        </a>
      </div>

      <div *ngIf="mensaje" class="message message-success animate-fade-in">
        <span>{{ mensaje }}</span>
      </div>

      <div *ngIf="!carrito || carrito.items.length === 0" class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-bag"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <h3>Tu carrito está vacío</h3>
        <p>Parece que aún no has agregado ningún accesorio de cómputo a tu compra.</p>
        <a routerLink="/" class="btn btn-primary">Ir al catálogo</a>
      </div>

      <div class="cart-layout" *ngIf="carrito && carrito.items.length > 0">
        <!-- Columna Izquierda: Artículos del Carrito -->
        <div class="cart-items-list">
          <div class="card item-card" *ngFor="let item of carrito.items">
            <div class="item-details">
              <span class="item-brand">{{ item.producto.marcaNombre }}</span>
              <h3 class="item-title">{{ item.producto.nombre }}</h3>
              <p class="item-desc subtle-text">{{ item.producto.descripcion }}</p>
              
              <div class="item-price-breakdown">
                <span class="subtle-text">Precio unitario: S/ {{ item.precioUnitario }}</span>
                <span class="item-subtotal">Subtotal: S/ {{ item.subtotal }}</span>
              </div>
            </div>

            <div class="item-actions">
              <div class="stepper">
                <button type="button" class="stepper-btn" (click)="actualizarCantidad(item.id, item.cantidad - 1)" [disabled]="item.cantidad <= 1">-</button>
                <span class="stepper-value">{{ item.cantidad }}</span>
                <button type="button" class="stepper-btn" (click)="actualizarCantidad(item.id, item.cantidad + 1)">+</button>
              </div>
              
              <button class="btn btn-danger" (click)="eliminarItem(item.id)">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                Eliminar
              </button>
            </div>
          </div>
        </div>

        <!-- Columna Derecha: Resumen de Compra -->
        <div class="cart-summary-sidebar">
          <div class="card summary-card">
            <h3>Resumen de Compra</h3>
            <div class="divider"></div>

            <div class="summary-row">
              <span class="subtle-text">Subtotal</span>
              <span>S/ {{ calcularTotal() }}</span>
            </div>
            <div class="summary-row">
              <span class="subtle-text">Envío</span>
              <span class="text-accent">Gratis</span>
            </div>
            
            <div class="divider"></div>

            <div class="summary-row total-row">
              <span>Total estimado</span>
              <span class="price-text">S/ {{ calcularTotal() }}</span>
            </div>

            <div class="divider"></div>

            <div class="form-group">
              <label for="direccion">Dirección de Entrega</label>
              <select id="direccion" [(ngModel)]="direccionSeleccionadaId">
                <option [ngValue]="null">-- Selecciona una dirección --</option>
                <option *ngFor="let direccion of direcciones" [ngValue]="direccion.id">
                  {{ direccion.departamento }} - {{ direccion.direccionLinea }}
                </option>
              </select>
              <p *ngIf="direcciones.length === 0" class="subtle-text" style="margin-top: 0.5rem; font-size: 0.85rem;">
                No tienes direcciones registradas. <a routerLink="/direcciones">Registrar dirección</a>
              </p>
            </div>

            <button class="btn btn-success w-full confirmar-btn" (click)="confirmarPedido()" [disabled]="!direccionSeleccionadaId">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-credit-card"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
              Confirmar Pedido
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-layout {
      display: grid;
      grid-template-columns: 2.2fr 1fr;
      gap: 2rem;
      align-items: start;
    }

    .cart-items-list {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .item-card {
      background: rgba(17, 24, 39, 0.4);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1.5rem;
      padding: 1.5rem;
    }

    .item-details {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      flex-grow: 1;
    }

    .item-brand {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent-cyan);
    }

    .item-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #ffffff;
    }

    .item-desc {
      font-size: 0.88rem;
      margin-bottom: 0.75rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .item-price-breakdown {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    .item-subtotal {
      font-weight: 700;
      color: #ffffff;
      font-size: 1.05rem;
    }

    .item-actions {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      align-items: flex-end;
      min-width: 150px;
    }

    .stepper {
      display: inline-flex;
      align-items: center;
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-sm);
      height: 42px;
      padding: 0 0.5rem;
    }

    .stepper-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 1.2rem;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      border-radius: 4px;
      padding: 0;
    }

    .stepper-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.05);
      color: #ffffff;
    }

    .stepper-btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .stepper-value {
      font-weight: 700;
      width: 30px;
      text-align: center;
      font-size: 0.95rem;
    }

    .summary-card {
      background: rgba(17, 24, 39, 0.6);
      position: sticky;
      top: 100px;
    }

    .divider {
      width: 100%;
      height: 1px;
      background: rgba(255, 255, 255, 0.08);
      margin: 1rem 0;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.95rem;
      margin-bottom: 0.75rem;
    }

    .total-row {
      font-size: 1.15rem;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 0;
    }

    .w-full {
      width: 100%;
    }

    .confirmar-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    @media (max-width: 992px) {
      .cart-layout {
        grid-template-columns: 1fr;
      }
      .item-card {
        flex-direction: column;
        align-items: flex-start;
      }
      .item-actions {
        width: 100%;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
    }
  `]
})
export class CarritoComponent implements OnInit {
  carrito!: Carrito;
  direcciones: Direccion[] = [];
  direccionSeleccionadaId: number | null = null;
  mensaje = '';

  constructor(
    private carritoService: CarritoService,
    private direccionService: DireccionService,
    private pedidoService: PedidoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarCarrito();
    this.cargarDirecciones();
  }

  cargarCarrito(): void {
    this.carritoService.verCarrito().subscribe({
      next: (data) => {
        this.carrito = data;
      },
      error: (err) => console.error(err)
    });
  }

  cargarDirecciones(): void {
    this.direccionService.listar().subscribe({
      next: (data) => {
        this.direcciones = data;
      },
      error: (err) => console.error(err)
    });
  }

  actualizarCantidad(itemId: number, cantidad: number): void {
    this.carritoService.actualizarCantidad(itemId, { cantidad }).subscribe({
      next: (data) => {
        this.carrito = data;
        this.mensaje = 'Cantidad actualizada correctamente';
      },
      error: (err) => {
        this.mensaje = err?.error?.message || 'Error al actualizar cantidad';
      }
    });
  }

  eliminarItem(itemId: number): void {
    this.carritoService.eliminarItem(itemId).subscribe({
      next: (data) => {
        this.carrito = data;
        this.mensaje = 'Producto eliminado del carrito';
      },
      error: (err) => {
        this.mensaje = err?.error?.message || 'Error al eliminar producto';
      }
    });
  }

  confirmarPedido(): void {
    if (!this.direccionSeleccionadaId) {
      this.mensaje = 'Debes seleccionar una dirección';
      return;
    }

    this.pedidoService.confirmarPedido({ direccionId: this.direccionSeleccionadaId }).subscribe({
      next: () => {
        this.mensaje = 'Pedido confirmado correctamente';
        this.router.navigate(['/pedidos']);
      },
      error: (err) => {
        this.mensaje = err?.error?.message || 'Error al confirmar pedido';
      }
    });
  }

  calcularTotal(): number {
    if (!this.carrito || !this.carrito.items) return 0;
    return this.carrito.items.reduce((acc, item) => acc + item.subtotal, 0);
  }
}