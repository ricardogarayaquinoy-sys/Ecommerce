import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login.component';
import { RegisterComponent } from './features/auth/register.component';
import { CatalogoComponent } from './features/catalogo/catalogo.component';
import { PerfilComponent } from './features/perfil/perfil.component';
import { CarritoComponent } from './features/carrito/carrito.component';
import { DireccionesComponent } from './features/direcciones/direcciones.component';
import { PedidosComponent } from './features/pedidos/pedidos.component';
import { WishlistComponent } from './features/wishlist/wishlist.component';
import { ProductoDetalleComponent } from './features/producto-detalle/producto-detalle.component';
import { AdminProductosComponent } from './features/admin-productos/admin-productos.component';
import { AdminPedidosComponent } from './features/admin-pedidos/admin-pedidos.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'perfil', component: PerfilComponent, canActivate: [authGuard] },
  { path: 'carrito', component: CarritoComponent, canActivate: [authGuard] },
  { path: 'direcciones', component: DireccionesComponent, canActivate: [authGuard] },
  { path: 'pedidos', component: PedidosComponent, canActivate: [authGuard] },
  { path: 'wishlist', component: WishlistComponent, canActivate: [authGuard] },
  { path: 'producto/:id', component: ProductoDetalleComponent },
  { path: 'admin/productos', component: AdminProductosComponent, canActivate: [adminGuard] },
  { path: 'admin/pedidos', component: AdminPedidosComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];