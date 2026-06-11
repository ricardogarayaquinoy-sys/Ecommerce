import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PedidoService } from '../../services/pedido.service';
import { PedidoResponse } from '../../models/pedido-response.model';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="page-title">Mis Pedidos</h2>
          <p class="subtle-text">Historial de compras y estado de envíos en tiempo real</p>
        </div>
      </div>

      <div *ngIf="pedidos.length === 0" class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-receipt"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/></svg>
        <h3>No tienes pedidos registrados</h3>
        <p>Cuando realices una compra, podrás realizar el seguimiento de tu envío aquí.</p>
        <a routerLink="/" class="btn btn-primary">Ir a comprar</a>
      </div>

      <div *ngFor="let pedido of pedidos" class="card pedido-card">
        <div class="pedido-header">
          <div>
            <span class="pedido-id">{{ pedido.numeroPedido }}</span>
            <span class="pedido-date subtle-text">Realizado el: {{ pedido.createdAt | date:'medium' }}</span>
          </div>
          <div class="pedido-total">
            <span class="subtle-text">Total pagado</span>
            <span class="price-value">S/ {{ pedido.total }}</span>
          </div>
        </div>

        <!-- Línea de Tiempo del Estado de Envío -->
        <div class="timeline-wrapper">
          <div class="timeline-track"></div>
          
          <div class="timeline-step" [ngClass]="['PENDIENTE', 'PAGADO', 'EN_PREPARACION', 'ENVIADO', 'ENTREGADO'].indexOf(pedido.estado) >= 0 ? 'step-active' : ''">
            <div class="step-dot">✓</div>
            <span class="step-label">Registrado</span>
          </div>
          
          <div class="timeline-step" [ngClass]="['PAGADO', 'EN_PREPARACION', 'ENVIADO', 'ENTREGADO'].indexOf(pedido.estado) >= 0 ? 'step-active' : ''">
            <div class="step-dot">✓</div>
            <span class="step-label">Pagado</span>
          </div>

          <div class="timeline-step" [ngClass]="['EN_PREPARACION', 'ENVIADO', 'ENTREGADO'].indexOf(pedido.estado) >= 0 ? 'step-active' : ''">
            <div class="step-dot">✓</div>
            <span class="step-label">Preparando</span>
          </div>

          <div class="timeline-step" [ngClass]="['ENVIADO', 'ENTREGADO'].indexOf(pedido.estado) >= 0 ? 'step-active' : ''">
            <div class="step-dot">✓</div>
            <span class="step-label">En camino</span>
          </div>

          <div class="timeline-step" [ngClass]="pedido.estado === 'ENTREGADO' ? 'step-active' : ''">
            <div class="step-dot">✓</div>
            <span class="step-label">Entregado</span>
          </div>
        </div>

        <div *ngIf="pedido.estado === 'CANCELADO'" class="message message-error" style="margin: 1rem 0 0 0; padding: 0.6rem 1rem;">
          <span>Este pedido fue cancelado y no se procesará.</span>
        </div>

        <!-- Detalles de Productos Comprados -->
        <div class="detalles">
          <h4>Detalle de artículos</h4>
          <div class="detalles-grid">
            <div *ngFor="let detalle of pedido.detalles" class="detalle-row">
              <span class="detalle-nombre">{{ detalle.nombreProducto }}</span>
              <span class="detalle-qty subtle-text">Cant: {{ detalle.cantidad }}</span>
              <span class="detalle-price">S/ {{ detalle.subtotal }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pedido-card {
      background: rgba(17, 24, 39, 0.4);
      margin-bottom: 2rem;
      padding: 2rem;
    }

    .pedido-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      padding-bottom: 1.25rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .pedido-id {
      display: block;
      font-size: 1.25rem;
      font-weight: 800;
      color: #ffffff;
    }

    .pedido-date {
      font-size: 0.85rem;
    }

    .pedido-total {
      text-align: right;
    }

    .pedido-total .price-value {
      display: block;
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--accent-cyan);
    }

    /* Estilos Timeline */
    .timeline-wrapper {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      margin: 2rem 0;
      padding: 0 1rem;
    }

    .timeline-track {
      position: absolute;
      top: 15px;
      left: 2rem;
      right: 2rem;
      height: 4px;
      background: rgba(255, 255, 255, 0.08);
      z-index: 1;
    }

    .timeline-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      z-index: 2;
      flex: 1;
    }

    .step-dot {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #1e293b;
      border: 2px solid rgba(255, 255, 255, 0.15);
      color: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.8rem;
      transition: var(--transition);
    }

    .step-label {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-muted);
      margin-top: 0.5rem;
      transition: var(--transition);
    }

    .step-active .step-dot {
      background: var(--primary);
      border-color: #818cf8;
      color: #ffffff;
      box-shadow: 0 0 12px rgba(99, 102, 241, 0.4);
    }

    .step-active .step-label {
      color: #ffffff;
      font-weight: 700;
    }

    /* Detalles de productos */
    .detalles {
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .detalles h4 {
      font-size: 1rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #ffffff;
      margin-bottom: 1rem;
    }

    .detalles-grid {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .detalle-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1rem;
      background: rgba(15, 23, 42, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.03);
      border-radius: var(--radius-sm);
    }

    .detalle-nombre {
      font-weight: 700;
      color: #ffffff;
      flex-grow: 1;
    }

    .detalle-qty {
      font-size: 0.88rem;
      margin-right: 2rem;
    }

    .detalle-price {
      font-weight: 700;
      color: var(--accent-cyan);
    }

    @media (max-width: 640px) {
      .timeline-wrapper {
        flex-direction: column;
        align-items: flex-start;
        gap: 1.5rem;
        padding-left: 2rem;
      }
      .timeline-track {
        left: 2.5rem;
        top: 0.5rem;
        bottom: 0.5rem;
        width: 4px;
        height: calc(100% - 1rem);
      }
      .timeline-step {
        flex-direction: row;
        gap: 1rem;
        width: 100%;
      }
      .step-label {
        margin-top: 0;
      }
      .pedido-header {
        flex-direction: column;
        align-items: flex-start;
      }
      .pedido-total {
        text-align: left;
      }
    }
  `]
})
export class PedidosComponent implements OnInit {
  pedidos: PedidoResponse[] = [];

  constructor(private pedidoService: PedidoService) {}

  ngOnInit(): void {
    this.pedidoService.listarMisPedidos().subscribe({
      next: (data) => this.pedidos = data,
      error: (err) => console.error(err)
    });
  }
}