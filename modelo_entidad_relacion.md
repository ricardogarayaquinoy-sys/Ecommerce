# Modelo Entidad-Relación (Base de Datos) - Isotec

Este documento describe la estructura y relaciones de la base de datos utilizada en el proyecto **Isotec**, construida a partir de las entidades de JPA definidas en el backend.

---

## Diagrama Entidad-Relación (ER)

El siguiente diagrama utiliza la notación Crow's Foot en Mermaid para representar gráficamente las entidades, sus campos clave y cómo se relacionan entre sí:

```mermaid
erDiagram
    usuarios {
        bigint id PK
        varchar nombres
        varchar apellidos
        varchar email UK
        varchar contrasena_hash
        boolean activo
        boolean bloqueado
    }
    roles {
        bigint id PK
        varchar nombre UK
    }
    usuarios_roles {
        bigint usuario_id PK, FK
        bigint rol_id PK, FK
    }
    direcciones {
        bigint id PK
        bigint usuario_id FK
        varchar departamento
        varchar provincia
        varchar distrito
        varchar direccion_linea
        varchar referencia
        varchar codigo_postal
        boolean predeterminada
        boolean activo
    }
    categorias {
        bigint id PK
        varchar nombre UK
        varchar descripcion
        boolean activo
    }
    marcas {
        bigint id PK
        varchar nombre UK
        varchar descripcion
        boolean activo
    }
    productos {
        bigint id PK
        bigint categoria_id FK
        bigint marca_id FK
        varchar nombre
        varchar sku UK
        text descripcion
        decimal precio
        int stock
        int stock_minimo
        varchar imagen_principal
        boolean destacado
        boolean activo
    }
    resenas {
        bigint id PK
        bigint usuario_id FK
        bigint producto_id FK
        int calificacion
        text comentario
        varchar estado
    }
    wishlist {
        bigint id PK
        bigint usuario_id FK
        bigint producto_id FK
    }
    carritos {
        bigint id PK
        bigint usuario_id FK "UK"
        varchar estado
    }
    carrito_items {
        bigint id PK
        bigint carrito_id FK
        bigint producto_id FK
        int cantidad
        decimal precio_unitario
        decimal subtotal
    }
    pedidos {
        bigint id PK
        bigint usuario_id FK
        bigint direccion_id FK
        varchar numero_pedido UK
        varchar estado
        decimal subtotal
        decimal costo_envio
        decimal descuento
        decimal total
        timestamp created_at
    }
    pedido_detalles {
        bigint id PK
        bigint pedido_id FK
        bigint producto_id FK
        varchar nombre_producto
        int cantidad
        decimal precio_unitario
        decimal subtotal
    }

    usuarios ||--o{ usuarios_roles : "tiene"
    roles ||--o{ usuarios_roles : "asignado a"
    usuarios ||--o{ direcciones : "posee"
    usuarios ||--|| carritos : "tiene"
    usuarios ||--o{ wishlist : "agrega"
    usuarios ||--o{ resenas : "escribe"
    usuarios ||--o{ pedidos : "realiza"
    
    direcciones ||--o{ pedidos : "se entrega en"
    
    categorias ||--o{ productos : "clasifica"
    marcas ||--o{ productos : "fabrica"
    
    productos ||--o{ wishlist : "esta en"
    productos ||--o{ resenas : "recibe"
    productos ||--o{ carrito_items : "se agrega a"
    productos ||--o{ pedido_detalles : "se compra en"
    
    carritos ||--o{ carrito_items : "contiene"
    pedidos ||--o{ pedido_detalles : "detalle de"
```

---

## Detalle de las Tablas y sus Atributos

A continuación se detalla la estructura lógica de cada tabla del sistema.

### 1. Gestión de Usuarios y Roles

#### Tabla: `usuarios`
Almacena la información de los usuarios registrados en la plataforma.
- `id` (bigint, PK, auto_increment): Identificador único del usuario.
- `nombres` (varchar, no nulo): Nombres del usuario.
- `apellidos` (varchar, no nulo): Apellidos del usuario.
- `email` (varchar, no nulo, único): Correo electrónico (usado para login).
- `contrasena_hash` (varchar, no nulo): Hash seguro de la contraseña.
- `activo` (boolean, default `true`): Estado de la cuenta (activa/inactiva).
- `bloqueado` (boolean, default `false`): Indica si el usuario está baneado o suspendido.

#### Tabla: `roles`
Define los perfiles de acceso (ej. `ROLE_USER`, `ROLE_ADMIN`).
- `id` (bigint, PK, auto_increment): Identificador único del rol.
- `nombre` (varchar, no nulo, único): Nombre del rol.

#### Tabla Intermedia: `usuarios_roles`
Tabla de asociación (Many-to-Many) entre usuarios y sus roles asignados.
- `usuario_id` (bigint, PK, FK -> `usuarios.id`): Usuario asociado.
- `rol_id` (bigint, PK, FK -> `roles.id`): Rol otorgado.

#### Tabla: `direcciones`
Contiene las direcciones de envío configuradas por los usuarios.
- `id` (bigint, PK, auto_increment): Identificador único de la dirección.
- `usuario_id` (bigint, FK -> `usuarios.id`, no nulo): Usuario dueño de la dirección.
- `departamento` (varchar, no nulo): Departamento/Región geográfica.
- `provincia` (varchar, no nulo): Provincia.
- `distrito` (varchar, no nulo): Distrito.
- `direccion_linea` (varchar, no nulo): Dirección exacta (calle, número, dpto).
- `referencia` (varchar): Referencias para facilitar la entrega.
- `codigo_postal` (varchar): Código postal de la zona.
- `predeterminada` (boolean, default `false`): Indica si es la dirección de envío principal.
- `activo` (boolean, default `true`): Estado de la dirección.

---

### 2. Catálogo de Productos

#### Tabla: `categorias`
Agrupa los productos en categorías del negocio.
- `id` (bigint, PK, auto_increment): Identificador de la categoría.
- `nombre` (varchar, no nulo, único): Nombre de la categoría.
- `descripcion` (varchar): Detalles sobre la categoría.
- `activo` (boolean, default `true`): Estado de la categoría.

#### Tabla: `marcas`
Fabricantes o marcas de los productos.
- `id` (bigint, PK, auto_increment): Identificador de la marca.
- `nombre` (varchar, no nulo, único): Nombre comercial.
- `descripcion` (varchar): Breve reseña de la marca.
- `activo` (boolean, default `true`): Estado de la marca.

#### Tabla: `productos`
Almacena el catálogo de artículos disponibles para la venta.
- `id` (bigint, PK, auto_increment): Identificador único.
- `categoria_id` (bigint, FK -> `categorias.id`, no nulo): Categoría a la que pertenece.
- `marca_id` (bigint, FK -> `marcas.id`, no nulo): Marca del producto.
- `nombre` (varchar, no nulo): Nombre del artículo.
- `sku` (varchar, no nulo, único): Stock Keeping Unit (código único de producto).
- `descripcion` (text): Ficha descriptiva del producto.
- `precio` (decimal, no nulo): Precio unitario de venta.
- `stock` (int, no nulo): Cantidad física disponible.
- `stock_minimo` (int): Límite mínimo para alertas de reabastecimiento.
- `imagen_principal` (varchar): Ruta o URL de la foto representativa.
- `destacado` (boolean, default `false`): Indica si se promociona en portada.
- `activo` (boolean, default `true`): Indica si está visible al público.

#### Tabla: `resenas`
Valoraciones y opiniones que los usuarios dejan en los productos.
- `id` (bigint, PK, auto_increment): Identificador de la reseña.
- `usuario_id` (bigint, FK -> `usuarios.id`, no nulo): Usuario que opina.
- `producto_id` (bigint, FK -> `productos.id`, no nulo): Producto calificado.
- `calificacion` (int, no nulo): Puntaje (normalmente de 1 a 5 estrellas).
- `comentario` (text): Comentarios textuales.
- `estado` (varchar, default `'ACTIVO'`): Control de visibilidad de la opinión (ej. 'MODERADO', 'ACTIVO').

#### Tabla: `wishlist`
Lista de deseos o favoritos de cada usuario.
- `id` (bigint, PK, auto_increment): Identificador de la línea de favorito.
- `usuario_id` (bigint, FK -> `usuarios.id`, no nulo): Usuario que guarda el favorito.
- `producto_id` (bigint, FK -> `productos.id`, no nulo): Producto seleccionado.
- *Nota: Posee una restricción única compuesta `(usuario_id, producto_id)` para evitar duplicados.*

---

### 3. Flujo de Carrito de Compras

#### Tabla: `carritos`
Cabecera del carrito activo de un usuario (relación uno a uno con el usuario).
- `id` (bigint, PK, auto_increment): Identificador del carrito.
- `usuario_id` (bigint, FK -> `usuarios.id`, único, no nulo): Usuario asignado.
- `estado` (varchar, default `'ACTIVO'`): Estado general del carrito.

#### Tabla: `carrito_items`
Detalle de los productos agregados a un carrito.
- `id` (bigint, PK, auto_increment): Línea de ítem en el carrito.
- `carrito_id` (bigint, FK -> `carritos.id`, no nulo): Carrito contenedor.
- `producto_id` (bigint, FK -> `productos.id`, no nulo): Producto agregado.
- `cantidad` (int, no nulo): Unidades seleccionadas.
- `precio_unitario` (decimal, no nulo): Precio unitario en el momento de agregarlo.
- `subtotal` (decimal, no nulo): `cantidad * precio_unitario`.

---

### 4. Transacciones y Pedidos

#### Tabla: `pedidos`
Cabecera que registra una compra completada.
- `id` (bigint, PK, auto_increment): Identificador único del pedido.
- `usuario_id` (bigint, FK -> `usuarios.id`, no nulo): Comprador.
- `direccion_id` (bigint, FK -> `direcciones.id`, no nulo): Dirección física a donde se envía.
- `numero_pedido` (varchar, no nulo, único): Código secuencial legible (ej. PED-0001).
- `estado` (varchar, default `'PENDIENTE'`): Ciclo de vida (ej. `PENDIENTE`, `PAGADO`, `ENVIADO`, `ENTREGADO`, `CANCELADO`).
- `subtotal` (decimal, no nulo): Suma de subtotales de productos.
- `costo_envio` (decimal, default `0`, no nulo): Tarifa de transporte.
- `descuento` (decimal, default `0`, no nulo): Monto de rebaja aplicada.
- `total` (decimal, no nulo): Suma final a cobrar (`subtotal + costo_envio - descuento`).
- `created_at` (timestamp, default `now()`): Fecha y hora exacta de la compra.

#### Tabla: `pedido_detalles`
Detalle histórico de los ítems de un pedido (snapshot inmutable de la compra).
- `id` (bigint, PK, auto_increment): Identificador único de la línea de detalle.
- `pedido_id` (bigint, FK -> `pedidos.id`, no nulo): Pedido padre.
- `producto_id` (bigint, FK -> `productos.id`, no nulo): Producto adquirido.
- `nombre_producto` (varchar, no nulo): Nombre del producto al momento de comprar (protege ante cambios en el catálogo).
- `cantidad` (int, no nulo): Unidades compradas.
- `precio_unitario` (decimal, no nulo): Precio cobrado por unidad.
- `subtotal` (decimal, no nulo): `cantidad * precio_unitario`.
