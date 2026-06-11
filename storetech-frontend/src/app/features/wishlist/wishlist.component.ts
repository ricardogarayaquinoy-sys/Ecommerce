import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishlistService } from '../../services/wishlist.service';
import { Wishlist } from '../../models/wishlist.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="page-title">Mi Lista de Deseos</h2>
          <p class="subtle-text">Guarda tus accesorios favoritos para comprarlos más tarde</p>
        </div>
      </div>

      <div *ngIf="mensaje" class="message message-success animate-fade-in">
        <span>{{ mensaje }}</span>
      </div>

      <div *ngIf="wishlist.length === 0" class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        <h3>Tu lista de deseos está vacía</h3>
        <p>Explora nuestro catálogo y agrega los componentes que más te gusten.</p>
        <a routerLink="/" class="btn btn-primary">Ver catálogo</a>
      </div>

      <div class="grid grid-3" *ngIf="wishlist.length > 0">
        <div *ngFor="let item of wishlist" class="card wishlist-card">
          <div class="wishlist-info">
            <span class="wishlist-brand">{{ item.producto.marcaNombre }}</span>
            <h3 class="wishlist-title">{{ item.producto.nombre }}</h3>
            <p class="wishlist-desc subtle-text">{{ item.producto.descripcion }}</p>
            <span class="price-text">S/ {{ item.producto.precio }}</span>
          </div>

          <div class="wishlist-actions">
            <a [routerLink]="['/producto', item.producto.id]" class="btn btn-secondary flex-1">
              Ver detalle
            </a>
            <button class="btn btn-danger" (click)="eliminar(item.producto.id)" title="Eliminar de wishlist">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .wishlist-card {
      background: rgba(17, 24, 39, 0.4);
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 1.5rem;
      gap: 1rem;
    }

    .wishlist-info {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      flex-grow: 1;
    }

    .wishlist-brand {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent-cyan);
    }

    .wishlist-title {
      font-size: 1.2rem;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.3;
    }

    .wishlist-desc {
      font-size: 0.88rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 0.5rem;
    }

    .wishlist-actions {
      display: flex;
      gap: 0.5rem;
      width: 100%;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding-top: 1rem;
    }

    .flex-1 {
      flex: 1;
    }
  `]
})
export class WishlistComponent implements OnInit {
  wishlist: Wishlist[] = [];
  mensaje = '';

  constructor(private wishlistService: WishlistService) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.wishlistService.listar().subscribe({
      next: (data) => this.wishlist = data,
      error: (err) => console.error(err)
    });
  }

  eliminar(productoId: number): void {
    this.wishlistService.eliminar(productoId).subscribe({
      next: (data) => {
        this.mensaje = data;
        this.cargar();
      },
      error: (err) => {
        this.mensaje = err?.error?.message || 'Error al eliminar de wishlist';
      }
    });
  }
}