import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminPedidoService } from '../../services/admin-pedido.service';
import { PedidoResponse } from '../../models/pedido-response.model';

@Component({
  selector: 'app-admin-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="page-title">Administrar Pedidos de Clientes</h2>
          <p class="subtle-text">Gestiona los despachos, estados de pago y envíos globales</p>
        </div>
      </div>

      <div *ngIf="mensaje" class="message message-success animate-fade-in">
        <span>{{ mensaje }}</span>
      </div>

      <div *ngIf="pedidos.length === 0" class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-inbox"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
        <h3>No hay pedidos registrados</h3>
        <p>Aún no se han realizado compras en la tienda.</p>
      </div>

      <div class="admin-orders-list" *ngIf="pedidos.length > 0">
        <div *ngFor="let pedido of pedidos" class="card admin-order-card">
          <div class="order-meta-info">
            <div>
              <span class="order-id">{{ pedido.numeroPedido }}</span>
              <span class="order-date subtle-text">Fecha: {{ pedido.createdAt | date:'medium' }}</span>
            </div>
            
            <div class="order-status-badge">
              <span class="badge" [ngClass]="{
                'badge-warning': pedido.estado === 'PENDIENTE',
                'badge-info': ['PAGADO', 'EN_PREPARACION', 'ENVIADO'].indexOf(pedido.estado) >= 0,
                'badge-success': pedido.estado === 'ENTREGADO',
                'badge-danger': pedido.estado === 'CANCELADO'
              }">
                {{ pedido.estado }}
              </span>
            </div>
          </div>

          <div class="divider"></div>

          <div class="order-items-summary">
            <div *ngFor="let detalle of pedido.detalles" class="order-item-row">
              <span class="item-name">{{ detalle.nombreProducto }}</span>
              <span class="item-quantity subtle-text">x{{ detalle.cantidad }}</span>
              <span class="item-price">S/ {{ detalle.subtotal }}</span>
            </div>
          </div>

          <div class="divider"></div>

          <div class="order-actions-panel">
            <div class="total-summary">
              <span class="subtle-text">Total del Pedido</span>
              <span class="price-value">S/ {{ pedido.total }}</span>
            </div>

            <div class="status-updater">
              <select [(ngModel)]="pedido.estado" class="status-select">
                <option value="PENDIENTE">PENDIENTE</option>
                <option value="PAGADO">PAGADO</option>
                <option value="EN_PREPARACION">EN_PREPARACION</option>
                <option value="ENVIADO">ENVIADO</option>
                <option value="ENTREGADO">ENTREGADO</option>
                <option value="CANCELADO">CANCELADO</option>
              </select>
              
              <button class="btn btn-primary" (click)="guardarEstado(pedido.id, pedido.estado)">
                Actualizar Estado
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-orders-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .admin-order-card {
      background: rgba(17, 24, 39, 0.4);
      padding: 2rem;
      border-color: rgba(255, 255, 255, 0.05);
    }

    .order-meta-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .order-id {
      display: block;
      font-size: 1.25rem;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 0.25rem;
    }

    .order-date {
      font-size: 0.85rem;
    }

    .divider {
      width: 100%;
      height: 1px;
      background: rgba(255, 255, 255, 0.08);
      margin: 1.25rem 0;
    }

    .order-items-summary {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .order-item-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.95rem;
    }

    .item-name {
      color: #ffffff;
      font-weight: 600;
      flex-grow: 1;
    }

    .item-quantity {
      margin-right: 2rem;
    }

    .item-price {
      font-weight: 700;
      color: var(--accent-cyan);
    }

    .order-actions-panel {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    .total-summary {
      display: flex;
      flex-direction: column;
    }

    .total-summary .price-value {
      font-size: 1.6rem;
      font-weight: 800;
      color: var(--accent-cyan);
    }

    .status-updater {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      flex-wrap: wrap;
    }

    .status-select {
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: var(--radius-sm);
      color: #ffffff;
      padding: 0.8rem 1rem;
      min-width: 180px;
      outline: none;
      font-weight: 600;
    }

    .status-select:focus {
      border-color: var(--primary);
    }

    @media (max-width: 768px) {
      .order-actions-panel {
        flex-direction: column;
        align-items: flex-start;
      }
      .status-updater {
        width: 100%;
      }
      .status-select {
        flex: 1;
        min-width: 0;
      }
      .status-updater button {
        width: 100%;
      }
    }
  `]
})
export class AdminPedidosComponent implements OnInit {
  pedidos: PedidoResponse[] = [];
  mensaje = '';

  constructor(private adminPedidoService: AdminPedidoService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.adminPedidoService.listarTodos().subscribe({
      next: (data) => this.pedidos = data,
      error: (err) => console.error(err)
    });
  }

  guardarEstado(id: number, estado: string): void {
    this.adminPedidoService.actualizarEstado(id, estado).subscribe({
      next: () => {
        this.mensaje = 'Estado actualizado correctamente';
        this.cargar();
      },
      error: (err) => {
        this.mensaje = err?.error?.message || 'Error al actualizar estado';
      }
    });
  }
}