import { Component, OnDestroy, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ProductoService } from '../../services/producto.service';
import { ProductoResponse } from '../../models/producto-response.model';
import { CarritoService } from '../../services/carrito.service';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject, filter, takeUntil } from 'rxjs';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <!-- Sección Hero Premium -->
    <div class="hero-section">
      <div class="hero-glow"></div>
      <div class="hero-content">
        <span class="hero-tag">Tecnología de Vanguardia</span>
        <h1 class="hero-title">Accesorios de Cómputo que Elevan tu Potencial</h1>
        <p class="hero-subtitle">
          Explora la colección definitiva de componentes de alta gama para potenciar tu setup gamer y de productividad.
        </p>
        <div class="hero-actions" *ngIf="!authService.isLoggedIn()">
          <a routerLink="/register" class="btn btn-primary">Crear Cuenta</a>
          <a routerLink="/login" class="btn btn-secondary">Iniciar Sesión</a>
        </div>
      </div>
    </div>

    <div class="container">
      <!-- Barra de Búsqueda Premium -->
      <div class="search-bar-container card">
        <div class="search-wrapper">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input 
            type="text" 
            [(ngModel)]="searchQuery" 
            (ngModelChange)="filtrarProductos()" 
            placeholder="Buscar accesorios o componentes (ej: mouse, teclado, apple...)" 
            class="search-input"
          />
        </div>
        <button class="btn btn-primary search-btn" (click)="filtrarProductos()">Buscar</button>
      </div>

      <div *ngIf="mensaje" class="message animate-pulse" [ngClass]="tipoMensaje === 'error' ? 'message-error' : 'message-success'">
        <span>{{ mensaje }}</span>
      </div>

      <!-- Diseño Principal con Sidebar de Filtros -->
      <div class="catalogo-layout">
        <!-- Sidebar Izquierda: Filtros y Categorías -->
        <aside class="sidebar-filters card">
          <div class="filter-group">
            <h3 class="filter-title">Categorías</h3>
            <div class="category-list">
              <button 
                *ngFor="let cat of categorias" 
                class="category-item-btn" 
                [ngClass]="selectedCategory === cat ? 'active' : ''"
                (click)="selectCategory(cat)"
              >
                <span class="category-name-wrapper">
                  <span class="category-icon" [innerHTML]="getCategoryIcon(cat)"></span>
                  <span>{{ cat }}</span>
                </span>
                <span class="category-count">{{ getCategoryCount(cat) }}</span>
              </button>
            </div>
          </div>

          <div class="divider"></div>

          <div class="filter-group">
            <h3 class="filter-title">Ordenar por</h3>
            <div class="sort-selector">
              <select [(ngModel)]="sortBy" (change)="filtrarProductos()" class="form-control select-dark">
                <option value="none">Por defecto</option>
                <option value="price-asc">Precio: Menor a Mayor</option>
                <option value="price-desc">Precio: Mayor a Menor</option>
                <option value="name-asc">Nombre: A-Z</option>
              </select>
            </div>
          </div>
        </aside>

        <!-- Contenido Principal: Grilla de Productos -->
        <main class="productos-main">
          <div *ngIf="cargando" class="empty-state">
            <div class="loader-spinner"></div>
            <h3>Cargando productos</h3>
            <p>Estamos buscando las mejores opciones de hardware para ti...</p>
          </div>

          <div *ngIf="!cargando && productosFiltrados.length === 0" class="empty-state animate-fade-in">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package-open"><path d="M12 22v-9"/><path d="M15.17 2.22c-.17-.11-.37-.17-.57-.22L12 1.3 9.4 2c-.2.05-.4.11-.57.22L3.1 6c-.36.24-.57.65-.57 1.09v8.82c0 .44.21.85.57 1.09l5.73 3.82c.17.11.37.17.57.22l2.6.7c.2-.05.4-.11.57-.22l5.73-3.82c.36-.24.57-.65.57-1.09V7.11c0-.44-.21-.85-.57-1.09z"/><path d="M12 13l5.73-3.82"/><path d="M12 13L6.27 9.18"/><path d="M20.7 7.18L12 13 3.3 7.18"/><path d="M17 12v3a1 1 0 0 1-1 1h-3"/></svg>
            <h3>No se encontraron productos</h3>
            <p>Intenta cambiar el término de búsqueda o la categoría seleccionada.</p>
          </div>

          <div class="grid grid-3 animate-fade-in" *ngIf="!cargando && productosFiltrados.length > 0">
            <div *ngFor="let producto of productosFiltrados" class="card producto-card">
              <div class="producto-imagen-wrapper">
                <span class="badge card-category-badge">{{ producto.categoriaNombre }}</span>
                <img
                  class="producto-imagen"
                  [src]="producto.imagenPrincipal || imagenFallback"
                  [alt]="producto.nombre"
                  (error)="onImageError($event)"
                />
              </div>

              <div class="producto-info">
                <span class="producto-brand">{{ producto.marcaNombre }}</span>
                <h3 class="producto-titulo">{{ producto.nombre }}</h3>
                <p class="producto-desc subtle-text">{{ producto.descripcion }}</p>
                
                <div class="producto-meta">
                  <span class="price-text">S/ {{ producto.precio }}</span>
                </div>

                <!-- Visualización del Stock con Barra de Progreso -->
                <div class="stock-container">
                  <div class="stock-header">
                    <span>Disponibilidad:</span>
                    <span class="stock-number" [ngClass]="producto.stock <= producto.stockMinimo ? 'low-stock' : ''">
                      {{ producto.stock }} unidades
                    </span>
                  </div>
                  <div class="stock-bar-bg">
                    <div class="stock-bar" 
                      [style.width.%]="(producto.stock / (producto.stock + 10)) * 100"
                      [ngClass]="producto.stock <= producto.stockMinimo ? 'stock-bar-low' : 'stock-bar-ok'"
                    ></div>
                  </div>
                </div>
              </div>

              <div class="producto-acciones">
                <a [routerLink]="['/producto', producto.id]" class="btn btn-secondary flex-1">
                  Ver detalle
                </a>

                <!-- Selector de Cantidad Premium -->
                <div *ngIf="authService.isLoggedIn() && producto.stock > 0" class="cart-controls">
                  <div class="stepper">
                    <button type="button" class="stepper-btn" (click)="decrementCantidad(producto.id)" [disabled]="cantidades[producto.id] <= 1">-</button>
                    <span class="stepper-value">{{ cantidades[producto.id] }}</span>
                    <button type="button" class="stepper-btn" (click)="incrementCantidad(producto.id, producto.stock)" [disabled]="cantidades[producto.id] >= producto.stock">+</button>
                  </div>
                  <button class="btn btn-primary" (click)="agregarAlCarrito(producto.id)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    Añadir
                  </button>
                </div>
                
                <span *ngIf="authService.isLoggedIn() && producto.stock <= 0" class="badge badge-danger text-center w-full" style="padding: 0.8rem;">
                  Agotado
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .hero-section {
      position: relative;
      background: radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.05) 50%, transparent 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      padding: 5rem 2rem;
      text-align: center;
      margin-bottom: 2rem;
      overflow: hidden;
    }

    .hero-glow {
      position: absolute;
      top: -50%;
      left: -20%;
      width: 150%;
      height: 200%;
      background: radial-gradient(800px circle at 50% 50%, rgba(99, 102, 241, 0.08), transparent 80%);
      pointer-events: none;
    }

    .hero-content {
      max-width: 800px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    .hero-tag {
      display: inline-block;
      padding: 0.35rem 1rem;
      background: rgba(99, 102, 241, 0.15);
      border: 1px solid rgba(99, 102, 241, 0.3);
      color: #818cf8;
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      margin-bottom: 1.5rem;
    }

    .hero-title {
      font-size: 3rem;
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.15;
      margin-bottom: 1.5rem;
      background: linear-gradient(to right, #ffffff 30%, #a5b4fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-subtitle {
      font-size: 1.15rem;
      color: var(--text-muted);
      margin-bottom: 2.5rem;
      line-height: 1.6;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }

    /* Barra de búsqueda */
    .search-bar-container {
      display: flex;
      gap: 1rem;
      align-items: center;
      padding: 0.75rem 1.25rem;
      margin-bottom: 2.5rem;
      background: rgba(17, 24, 39, 0.4);
      border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .search-wrapper {
      position: relative;
      flex-grow: 1;
      display: flex;
      align-items: center;
    }

    .search-icon {
      position: absolute;
      left: 1rem;
      color: var(--text-muted);
      pointer-events: none;
    }

    .search-input {
      width: 100%;
      padding: 0.75rem 1rem 0.75rem 2.75rem;
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-sm);
      color: #ffffff;
      font-family: inherit;
      font-size: 0.95rem;
      transition: all 0.3s ease;
    }

    .search-input:focus {
      outline: none;
      border-color: var(--accent-cyan);
      box-shadow: 0 0 0 2px rgba(6, 182, 212, 0.15);
    }

    .search-btn {
      padding: 0.75rem 1.75rem;
      font-size: 0.95rem;
    }

    /* Layout general */
    .catalogo-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 2rem;
      align-items: start;
      margin-bottom: 3rem;
    }

    .sidebar-filters {
      background: rgba(17, 24, 39, 0.4);
      padding: 1.5rem;
      border: 1px solid rgba(255, 255, 255, 0.05);
      position: sticky;
      top: 90px;
      z-index: 10;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .filter-group {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .filter-title {
      font-size: 1.05rem;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 0.25rem;
      letter-spacing: -0.01em;
    }

    .category-list {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .category-item-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      background: transparent;
      border: none;
      color: var(--text-muted);
      padding: 0.6rem 0.75rem;
      border-radius: var(--radius-sm);
      cursor: pointer;
      text-align: left;
      font-family: inherit;
      font-size: 0.9rem;
      transition: all 0.25s ease;
    }

    .category-item-btn:hover {
      background: rgba(255, 255, 255, 0.03);
      color: #ffffff;
    }

    .category-item-btn.active {
      background: rgba(99, 102, 241, 0.12);
      border: 1px solid rgba(99, 102, 241, 0.25);
      color: #818cf8;
      font-weight: 700;
    }

    .category-name-wrapper {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .category-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      opacity: 0.8;
    }

    .category-count {
      font-size: 0.75rem;
      background: rgba(255, 255, 255, 0.05);
      padding: 0.1rem 0.45rem;
      border-radius: 9999px;
      color: var(--text-muted);
      transition: all 0.25s ease;
    }

    .category-item-btn:hover .category-count {
      background: rgba(255, 255, 255, 0.1);
      color: #ffffff;
    }

    .category-item-btn.active .category-count {
      background: rgba(99, 102, 241, 0.2);
      color: #a5b4fc;
    }

    .select-dark {
      width: 100%;
      padding: 0.65rem 0.75rem;
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-sm);
      color: #ffffff;
      font-family: inherit;
      font-size: 0.9rem;
    }

    .select-dark:focus {
      outline: none;
      border-color: var(--accent-cyan);
    }

    .divider {
      width: 100%;
      height: 1px;
      background: rgba(255, 255, 255, 0.08);
      margin: 0.25rem 0;
    }

    .productos-main {
      min-width: 0;
    }

    /* Cartas de producto */
    .producto-card {
      display: flex;
      flex-direction: column;
      height: 100%;
      gap: 0;
      padding: 0;
      background: rgba(17, 24, 39, 0.4);
      position: relative;
    }

    .producto-imagen-wrapper {
      position: relative;
      width: 100%;
      height: 220px;
      overflow: hidden;
      background: rgba(15, 23, 42, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }

    .card-category-badge {
      position: absolute;
      top: 0.75rem;
      left: 0.75rem;
      z-index: 2;
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(4px);
      font-weight: 700;
      font-size: 0.7rem;
      padding: 0.25rem 0.6rem;
    }

    .producto-imagen {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .producto-card:hover .producto-imagen {
      transform: scale(1.08);
    }

    .producto-info {
      padding: 1.25rem;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .producto-brand {
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent-cyan);
    }

    .producto-titulo {
      font-size: 1.15rem;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.3;
      margin: 0.15rem 0;
    }

    .producto-desc {
      font-size: 0.85rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 0.5rem;
      line-height: 1.5;
    }

    .producto-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
      padding-top: 0.25rem;
    }

    .price-text {
      font-size: 1.35rem;
      font-weight: 800;
      color: #ffffff;
    }

    .stock-container {
      margin-top: 0.5rem;
    }

    .stock-header {
      display: flex;
      justify-content: space-between;
      font-size: 0.78rem;
      color: var(--text-muted);
      margin-bottom: 0.25rem;
    }

    .stock-number {
      font-weight: 700;
      color: #ffffff;
    }

    .stock-number.low-stock {
      color: var(--danger);
    }

    .stock-bar-bg {
      height: 6px;
      width: 100%;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 3px;
      overflow: hidden;
    }

    .stock-bar {
      height: 100%;
      border-radius: 3px;
      transition: width 0.5s ease;
    }

    .stock-bar-ok {
      background: linear-gradient(to right, var(--primary), var(--accent-cyan));
    }

    .stock-bar-low {
      background: var(--danger);
      box-shadow: 0 0 8px rgba(239, 68, 68, 0.4);
    }

    .producto-acciones {
      padding: 1rem 1.25rem 1.25rem 1.25rem;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .cart-controls {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      width: 100%;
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

    .loader-spinner {
      border: 3px solid rgba(255, 255, 255, 0.05);
      border-top: 3px solid var(--primary);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      margin: 0 auto 1.5rem auto;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @media (max-width: 992px) {
      .catalogo-layout {
        grid-template-columns: 1fr;
      }
      .sidebar-filters {
        position: static;
        margin-bottom: 1.5rem;
      }
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.2rem;
      }
      .hero-subtitle {
        font-size: 1rem;
      }
    }
  `]
})
export class CatalogoComponent implements OnInit, OnDestroy {
  private productoService = inject(ProductoService);
  private carritoService = inject(CarritoService);
  public authService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);
  private destroy$ = new Subject<void>();

  productos: ProductoResponse[] = [];
  productosFiltrados: ProductoResponse[] = [];
  cantidades: { [key: number]: number } = {};
  mensaje = '';
  tipoMensaje: 'success' | 'error' = 'success';
  cargando = true;
  searchQuery = '';
  selectedCategory = 'Todos';
  sortBy = 'none';
  categorias: string[] = [];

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

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.cargarProductos();

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event) => {
        const nav = event as NavigationEnd;
        if (nav.urlAfterRedirects === '/') {
          this.cargarProductos();
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  cargarProductos(): void {
    this.cargando = true;

    this.productoService.listarProductos().subscribe({
      next: (data) => {
        this.productos = data;

        // Extraer categorías únicas
        const uniqueCats = this.productos.map(p => p.categoriaNombre);
        this.categorias = ['Todos', ...new Set(uniqueCats)];

        this.productos.forEach(p => {
          if (!this.cantidades[p.id]) {
            this.cantidades[p.id] = 1;
          }
        });

        this.filtrarProductos();
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.productos = [];
        this.productosFiltrados = [];
        this.categorias = ['Todos'];
        this.cargando = false;
      }
    });
  }

  selectCategory(categoria: string): void {
    this.selectedCategory = categoria;
    this.filtrarProductos();
  }

  getCategoryCount(catName: string): number {
    if (catName === 'Todos') {
      return this.productos.length;
    }
    return this.productos.filter(p => p.categoriaNombre === catName).length;
  }

  getCategoryIcon(catName: string): string {
    const icons: { [key: string]: string } = {
      'Todos': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
      'Audio': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-headphones"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
      'Soportes': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
      'Limpieza': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5z"/><path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/></svg>`,
      'Cámaras': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-video"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>`,
      'Mouses': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mouse"><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/></svg>`,
      'Teclados': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-keyboard"><rect width="20" height="12" x="2" y="6" rx="2"/><path d="M6 10h.01"/><path d="M10 10h.01"/><path d="M14 10h.01"/><path d="M18 10h.01"/><path d="M6 14h.01"/><path d="M18 14h.01"/><path d="M10 14h4"/></svg>`,
      'Otros': `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-box"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`
    };
    return icons[catName] || `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-box"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`;
  }

  filtrarProductos(): void {
    let filtered = [...this.productos];

    // 1. Filtrar por categoría
    if (this.selectedCategory !== 'Todos') {
      filtered = filtered.filter(p => p.categoriaNombre === this.selectedCategory);
    }

    // 2. Filtrar por búsqueda
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(p => 
        p.nombre.toLowerCase().includes(q) || 
        p.descripcion.toLowerCase().includes(q) ||
        p.marcaNombre.toLowerCase().includes(q) ||
        p.categoriaNombre.toLowerCase().includes(q)
      );
    }

    // 3. Ordenar
    if (this.sortBy === 'price-asc') {
      filtered.sort((a, b) => a.precio - b.precio);
    } else if (this.sortBy === 'price-desc') {
      filtered.sort((a, b) => b.precio - a.precio);
    } else if (this.sortBy === 'name-asc') {
      filtered.sort((a, b) => a.nombre.localeCompare(b.nombre));
    }

    this.productosFiltrados = filtered;
  }

  agregarAlCarrito(productoId: number): void {
    const cantidad = this.cantidades[productoId] || 1;

    this.carritoService.agregarProducto({ productoId, cantidad }).subscribe({
      next: () => {
        this.mensaje = 'Producto agregado al carrito correctamente';
        this.tipoMensaje = 'success';
      },
      error: (err) => {
        this.mensaje = err?.error?.message || 'Error al agregar al carrito';
        this.tipoMensaje = 'error';
      }
    });
  }

  decrementCantidad(productoId: number): void {
    if (this.cantidades[productoId] > 1) {
      this.cantidades[productoId]--;
    }
  }

  incrementCantidad(productoId: number, stock: number): void {
    if (this.cantidades[productoId] < stock) {
      this.cantidades[productoId]++;
    }
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = this.imagenFallback;
  }
}