import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { ResenaService } from '../../services/resena.service';
import { WishlistService } from '../../services/wishlist.service';
import { AuthService } from '../../services/auth.service';
import { ProductoResponse } from '../../models/producto-response.model';
import { Resena } from '../../models/resena.model';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container" *ngIf="producto">
      <div *ngIf="mensaje" class="message message-success animate-fade-in">
        <span>{{ mensaje }}</span>
      </div>

      <div class="product-detail-layout">
        <!-- Columna 1: Imagen del Producto -->
        <div class="card product-image-panel">
          <div class="image-wrapper">
            <img 
              [src]="producto.imagenPrincipal || imagenFallback" 
              [alt]="producto.nombre" 
              (error)="onImageError($event)" 
              class="detail-product-image" 
            />
          </div>
        </div>

        <!-- Columna 2: Ficha Técnica e Información -->
        <div class="card detail-info-card">
          <span class="detail-brand">{{ producto.marcaNombre }}</span>
          <h2 class="detail-title">{{ producto.nombre }}</h2>
          <div style="margin-bottom: 1rem;">
            <span class="badge badge-info">{{ producto.categoriaNombre }}</span>
          </div>
          
          <div class="divider"></div>
          
          <h3>Descripción</h3>
          <p class="detail-desc">{{ producto.descripcion }}</p>
          
          <div class="divider"></div>
          
          <div class="spec-row">
            <span class="spec-label">SKU de fábrica:</span>
            <span class="spec-value">{{ producto.sku }}</span>
          </div>
          <div class="spec-row">
            <span class="spec-label">Estado de Stock:</span>
            <span class="badge" [ngClass]="producto.stock > producto.stockMinimo ? 'badge-success' : 'badge-warning'">
              {{ producto.stock }} unidades en tienda
            </span>
          </div>
        </div>

        <!-- Columna 3: Panel de Compra y Wishlist -->
        <div class="product-purchase-sidebar">
          <div class="card purchase-card">
            <span class="price-label">Precio especial</span>
            <div class="price-value">S/ {{ producto.precio }}</div>
            
            <div class="divider"></div>

            <div class="actions-stack">
              <button *ngIf="authService.isLoggedIn()" class="btn btn-primary w-full" (click)="agregarWishlist()">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                Añadir a Wishlist
              </button>
              <a routerLink="/" class="btn btn-secondary w-full">Volver al catálogo</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Sección de Reseñas y Valoración -->
      <div class="reviews-section">
        <!-- Formulario para agregar Reseña -->
        <div class="card review-form-card" *ngIf="authService.isLoggedIn()">
          <h3>Escribir una reseña</h3>
          <p class="subtle-text">Comparte tu opinión sobre este producto con otros usuarios</p>

          <div class="rating-selector-wrapper">
            <label>Tu calificación:</label>
            <div class="stars-selector">
              <button 
                type="button" 
                *ngFor="let star of [1, 2, 3, 4, 5]" 
                (click)="calificacion = star"
                class="star-btn"
                [ngClass]="calificacion >= star ? 'star-filled' : 'star-empty'"
              >★</button>
            </div>
          </div>

          <div class="form-group" style="margin-top: 1rem;">
            <label>Comentario</label>
            <textarea [(ngModel)]="comentario" placeholder="¿Qué te pareció este artículo? Cuéntanos detalles del producto..."></textarea>
          </div>

          <button class="btn btn-primary" (click)="guardarResena()">Enviar reseña</button>
        </div>

        <!-- Listado de Reseñas -->
        <div class="card reviews-list-card">
          <h3>Opiniones de clientes</h3>
          
          <div *ngIf="resenas.length === 0" class="empty-reviews">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <p>Este producto aún no tiene reseñas. ¡Sé el primero en valorarlo!</p>
          </div>

          <div *ngFor="let resena of resenas" class="review-item">
            <div class="review-header">
              <div class="review-user-avatar">U</div>
              <div>
                <span class="review-user-name">Usuario Verificado</span>
                <div class="stars-display">
                  <span *ngFor="let s of [1, 2, 3, 4, 5]" class="star-icon" [ngClass]="resena.calificacion >= s ? 'star-filled' : 'star-empty'">★</span>
                </div>
              </div>
            </div>
            <p class="review-text">{{ resena.comentario }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-detail-layout {
      display: grid;
      grid-template-columns: 1.2fr 1.2fr 1fr;
      gap: 2rem;
      margin-bottom: 2rem;
      align-items: start;
    }

    .product-image-panel {
      padding: 0;
      background: rgba(15, 23, 42, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 350px;
      overflow: hidden;
    }

    .image-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }

    .detail-product-image {
      max-width: 100%;
      max-height: 380px;
      object-fit: contain;
      border-radius: var(--radius-sm);
      transition: transform 0.5s ease;
    }

    .product-image-panel:hover .detail-product-image {
      transform: scale(1.04);
    }

    .detail-info-card {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      align-items: flex-start;
      background: rgba(17, 24, 39, 0.4);
    }

    .detail-brand {
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent-cyan);
    }

    .detail-title {
      font-size: 2rem;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 0.25rem;
    }

    .divider {
      width: 100%;
      height: 1px;
      background: rgba(255, 255, 255, 0.08);
      margin: 0.5rem 0;
    }

    .detail-desc {
      color: var(--text-muted);
      font-size: 1rem;
      line-height: 1.6;
    }

    .spec-row {
      display: flex;
      justify-content: space-between;
      width: 100%;
      padding: 0.5rem 0;
      font-size: 0.95rem;
    }

    .spec-label {
      color: var(--text-muted);
      font-weight: 600;
    }

    .spec-value {
      font-weight: 700;
      color: #ffffff;
    }

    .price-label {
      font-size: 0.85rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .price-value {
      font-size: 2.25rem;
      font-weight: 800;
      color: var(--accent-cyan);
      margin-top: 0.25rem;
    }

    .actions-stack {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .w-full {
      width: 100%;
    }

    .reviews-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      margin-top: 2rem;
    }

    .rating-selector-wrapper {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-top: 1rem;
    }

    .stars-selector {
      display: flex;
      gap: 0.25rem;
    }

    .star-btn {
      background: transparent;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0;
      transition: transform 0.2s ease;
    }

    .star-btn:hover {
      transform: scale(1.15);
    }

    .star-filled {
      color: #fbbf24;
    }

    .star-empty {
      color: rgba(255, 255, 255, 0.15);
    }

    .stars-display {
      display: flex;
      gap: 0.1rem;
      margin-top: 0.2rem;
    }

    .star-icon {
      font-size: 0.9rem;
    }

    .review-item {
      padding: 1.25rem 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .review-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .review-header {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      margin-bottom: 0.75rem;
    }

    .review-user-avatar {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: rgba(99, 102, 241, 0.2);
      border: 1px solid rgba(99, 102, 241, 0.4);
      color: #818cf8;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
    }

    .review-user-name {
      font-weight: 700;
      color: #ffffff;
      font-size: 0.95rem;
    }

    .review-text {
      color: var(--text-muted);
      font-size: 0.95rem;
      line-height: 1.5;
    }

    .empty-reviews {
      text-align: center;
      padding: 3rem 1.5rem;
      color: var(--text-muted);
    }

    .empty-reviews p {
      margin-top: 0.75rem;
    }

    @media (max-width: 992px) {
      .product-detail-layout {
        grid-template-columns: 1fr;
      }
      .reviews-section {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProductoDetalleComponent implements OnInit {
  producto!: ProductoResponse;
  resenas: Resena[] = [];
  productoId!: number;
  calificacion = 5;
  comentario = '';
  mensaje = '';

  imagenFallback =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250">
        <rect width="100%" height="100%" fill="#111827"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
          fill="#6366f1" font-family="'Outfit', sans-serif" font-weight="bold" font-size="22">
          Isotec Movil
        </text>
      </svg>
    `);

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = this.imagenFallback;
  }

  constructor(
    private route: ActivatedRoute,
    private productoService: ProductoService,
    private resenaService: ResenaService,
    private wishlistService: WishlistService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.productoId = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarProducto();
    this.cargarResenas();
  }

  cargarProducto(): void {
    this.productoService.obtenerProductoPorId(this.productoId).subscribe({
      next: (data) => this.producto = data,
      error: (err) => console.error(err)
    });
  }

  cargarResenas(): void {
    this.resenaService.listarPorProducto(this.productoId).subscribe({
      next: (data) => this.resenas = data,
      error: (err) => console.error(err)
    });
  }

  agregarWishlist(): void {
    this.wishlistService.agregar(this.productoId).subscribe({
      next: () => this.mensaje = 'Producto agregado a wishlist',
      error: (err) => this.mensaje = err?.error?.message || 'Error al agregar a wishlist'
    });
  }

  guardarResena(): void {
    this.resenaService.crear({
      productoId: this.productoId,
      calificacion: this.calificacion,
      comentario: this.comentario
    }).subscribe({
      next: () => {
        this.mensaje = 'Reseña guardada correctamente';
        this.comentario = '';
        this.calificacion = 5;
        this.cargarResenas();
      },
      error: (err) => {
        this.mensaje = err?.error?.message || 'Error al guardar reseña';
      }
    });
  }
}