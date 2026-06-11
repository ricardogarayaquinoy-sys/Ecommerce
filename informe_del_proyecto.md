# Informe Completo del Proyecto: StoreTech Pro / Isotec Movil

Este documento proporciona una explicación detallada del proyecto de comercio electrónico, compuesto por un backend en **Spring Boot** y un frontend modular en **Angular (v17+)**. Describe de manera exhaustiva de qué trata el proyecto, el alcance de sus funciones actuales, sus limitaciones arquitectónicas y funcionales, y los elementos pendientes de desarrollo para una versión de producción comercial.

---

## 1. De qué trata el Proyecto
**Isotec Movil** (nombre comercial) / **StoreTech Pro** (nombre técnico del backend) es una plataforma web de comercio electrónico especializada en la venta de accesorios de cómputo, componentes de hardware y periféricos premium (diseñada bajo una estética moderna con enfoque gaming y de productividad). 

El sistema sigue una arquitectura desacoplada de tipo **Cliente-Servidor (SPA + API REST)**:
*   **Frontend**: SPA desarrollada en Angular utilizando componentes independientes (*standalone components*), consumiendo endpoints JSON mediante interceptores HTTP y estilizada con CSS Vanilla y efectos modernos de glassmorphism y glow de marca.
*   **Backend**: API RESTful en Java con Spring Boot, Spring Security y persistencia JPA/Hibernate sobre MySQL. Proporciona control de acceso basado en roles (`ROLE_USER`, `ROLE_ADMIN`) mediante tokens de sesión **JWT**.

---

## 2. Alcance Actual del Sistema (Hasta dónde llega)

El proyecto cuenta con flujos completos que van desde el registro de un usuario hasta la gestión administrativa del catálogo de ventas. A continuación se desglosan las funcionalidades operativas actuales:

### A. Página de Inicio (Home) e Interfaz General
*   **Hero Principal Premium**: Cabecera visual interactiva que integra un mockup en perspectiva de un smartphone con la aplicación activa, botones de acción fluidos y badges luminosos.
*   **Módulo de Categorías**: 6 tarjetas de categorías principales (Teclados, Mouse, Audífonos, Accesorios, Cómputo, Móviles) con iconos inlinados de alta fidelidad que redirigen al catálogo aplicando filtros activos.
*   **Productos Destacados**: Vitrina de productos de ejemplo cargando fotografías comerciales realistas, indicadores de calificación (estrellas), distintivos de ofertas y enlaces directos al catálogo.
*   **Banner Promocional e Información de Marca**: Secciones que detallan la propuesta de valor del negocio (envíos rápidos, pagos seguros, soporte) y testimonios reales de clientes verificados.

### B. Módulo de Clientes (Flujo de Compra y Perfil)
*   **Autenticación y Registro con Diseño UISocial**:
    *   Formulario de login moderno en pantalla dividida (diagonal nítida mediante `clip-path`).
    *   Fondo cósmico premium en la sección de marca con información del equipo y controles de slide simulados.
    *   Botón estético de inicio de sesión con Google, inputs redondeados a `12px`, control de visibilidad de contraseña (ojo abrir/cerrar) y pie de página de redes sociales.
    *   Autenticación en backend que genera un hash seguro de contraseñas con **BCrypt** y emite un token **JWT** válido por 24 horas.
*   **Gestión de Direcciones (CRUD)**: Panel privado donde el cliente agrega, edita, elimina y establece direcciones predeterminadas de entrega.
*   **Lista de Deseos (Wishlist)**: El usuario puede marcar productos favoritos desde el detalle, almacenándose en base de datos para consultas posteriores.
*   **Carrito de Compras Transaccional**:
    *   Añadir productos al carrito, incrementar y decrementar cantidades validando dinámicamente el stock en tiempo real.
    *   Cálculo automático de subtotales y total general de la orden.
    *   Selección de dirección de entrega guardada directamente desde el checkout del carrito.
*   **Procesamiento de Pedidos (`confirmarPedido`)**:
    *   Flujo transaccional respaldado por la anotación `@Transactional`.
    *   Valida la existencia del usuario, dirección y stock suficiente.
    *   **Reserva y resta de stock físico** en base de datos.
    *   Generación de un número de orden único (`PED-XXXXXX`).
    *   Vaciado automático del carrito de compras al concretar el pedido.
*   **Historial de Compras ("Mis Pedidos")**: Lista histórica detallada de todas las compras del cliente, desglosando productos, cantidades, precios históricos pagados y el estado del envío.
*   **Perfil de Usuario**: Consulta de datos de perfil personales y visualización de roles otorgados.

### C. Módulo de Administración (Dashboard del Admin)
*   **Gestión de Catálogo (Admin Productos)**:
    *   Visualización general de todos los productos de la tienda (activos y dados de baja).
    *   Formulario completo para crear nuevos productos o editar existentes (nombre, descripción, precio, SKU, stock físico, stock mínimo de alerta e imagen).
    *   Botón rápido para desactivar o reactivar productos, ocultándolos inmediatamente del catálogo público de clientes.
*   **Gestión de Órdenes (Admin Pedidos)**:
    *   Panel donde el administrador ve todos los pedidos realizados en la plataforma.
    *   Permite cambiar y actualizar el estado de entrega de cada pedido (`PENDIENTE`, `ENVIADO`, `ENTREGADO`).

---

## 3. Limitaciones del Sistema Actual

Aunque el sistema cuenta con los flujos lógicos comerciales básicos, presenta las siguientes limitaciones de infraestructura y arquitectura:

1.  **Persistencia de Imágenes de Productos**:
    *   *Limitación*: El backend no dispone de almacenamiento de archivos físico ni conectores en la nube (como AWS S3 o Cloudinary). Las imágenes de productos se almacenan únicamente como cadenas de texto (URLs o rutas locales en la base de datos).
    *   *Impacto*: Para agregar un nuevo producto con imagen en producción, el administrador debe subir la imagen a un servidor externo de manera manual y pegar el enlace de internet en el campo de formulario.
2.  **Pasarela de Pago Simulada (Fake Checkout)**:
    *   *Limitación*: Al pulsar el botón "Confirmar pedido", la compra se registra instantáneamente como exitosa y el stock disminuye. No hay integración con proveedores de pago ni validación de transacciones financieras reales.
3.  **Filtrado e Inventario en Memoria (Catálogo)**:
    *   *Limitación*: El filtro por categorías, el ordenamiento de precios y la barra de búsqueda en la sección `/catalogo` se procesan enteramente en el frontend (en la memoria del navegador de Angular) a partir de la lista total de productos descargada.
    *   *Impacto*: Si el catálogo de la tienda crece a miles de productos, el tiempo de carga inicial y el consumo de memoria del navegador se elevarán críticamente.
4.  **Autenticación Social Incompleta**:
    *   *Limitación*: El botón "Iniciar sesión con Google" en el login es una pieza gráfica interactiva de diseño; no hay una integración OAuth2 real con Google Identity Services para autenticar cuentas externas.
5.  **Entorno y Despliegue Local**:
    *   *Limitación*: Tanto la base de datos MySQL, el servidor Tomcat y el dev-server de Angular están configurados en entornos locales (`localhost`), requiriendo configuraciones adicionales para operar en la nube (producción).
6.  **Falta de Resiliencia ante Expiración de Token**:
    *   *Limitación*: Si el token JWT expira mientras el usuario está navegando, el frontend podría fallar silenciosamente en peticiones protegidas en lugar de redirigir limpiamente al login o renovar el token con un *Refresh Token*.

---

## 4. Elementos Faltantes (Cosas que NO tiene)

Para que Isotec Movil sea una tienda virtual lista para el mercado real, requiere la implementación de las siguientes características ausentes en esta versión:

### A. Integraciones Financieras y de Logística
*   **Pasarelas de Pago Reales**: Integración de SDKs de pago seguros como **Stripe**, **PayPal** o **MercadoPago** para autorizar cobros reales con tarjetas de débito/crédito.
*   **Cálculo Dinámico de Envíos**: Integración con APIs de couriers locales (como Olva Courier, DHL o Shippify) para cotizar el precio exacto del envío según el distrito, provincia y el peso volumétrico del paquete.

### B. Funcionalidades del Catálogo y UI
*   **Carga Directa de Archivos (File Upload)**: Endpoint en Spring Boot y botón de carga de archivos en el formulario administrativo para permitir al administrador seleccionar una foto de su computadora y subirla automáticamente a la plataforma (almacenada en un CDN).
*   **Paginación del Lado del Servidor (Server-side Pagination)**: Modificación de los controladores del catálogo para devolver datos paginados (`Pageable` de Spring Data), solicitando únicamente lotes de 12 o 24 productos al backend según la página activa.
*   **Filtros Avanzados**: Búsqueda por rango de precios, marcas específicas y atributos técnicos de producto (ej. tipo de switch en teclados) procesados en consultas SQL directas en base de datos.
*   **Comentarios y Valoraciones Reales**: Aunque existe la entidad `Resena` en base de datos y la vista en la interfaz, falta conectar el formulario de creación de reseñas del detalle de producto en Angular para persistirlas en el backend.

### C. Seguridad, Notificaciones y Operación
*   **Notificaciones por Correo Electrónico (Mailing)**: Integración con **Spring Boot Starter Mail** (SMTP / SendGrid) para despachar correos automáticos al cliente:
    *   Al registrarse (Bienvenida).
    *   Al confirmarse una compra (Boleta/Factura digital con desglose de pedido).
    *   Al cambiar el estado del envío ("Tu pedido ha sido enviado").
*   **Recuperación de Contraseña**: Flujo de seguridad para enviar un correo de restablecimiento de contraseña con un token temporal seguro de corta duración.
*   **Carrito de Compras para Invitados (Guest Cart)**: Capacidad para que un visitante no registrado agregue productos al carrito (guardados en `localStorage`), y que al iniciar sesión o registrarse, esos productos se fusionen automáticamente con su carrito guardado en la base de datos.
*   **Dashboard de Analíticas Administrativas**: Gráficos interactivos de ingresos en tiempo real (ej. ventas por mes), conteo de productos más vendidos y alertas visuales cuando un producto cae por debajo del stock mínimo establecido.

---

## 5. Recomendaciones y Hoja de Ruta Sugerida

Para avanzar con la evolución del proyecto de manera organizada, se sugiere la siguiente priorización de desarrollo:

1.  **Fase 1: Conexión de Componentes y Ajustes Críticos (Inmediato)**:
    *   Completar el guardado de reseñas en la base de datos desde el frontend.
    *   Integrar un sistema de subida de imágenes (usando Cloudinary o un bucket de AWS S3 con SDK Java).
2.  **Fase 2: Escalabilidad y Notificaciones (Mediano Plazo)**:
    *   Implementar paginación y ordenamiento en las consultas JPA de `Producto`.
    *   Configurar el servicio de correo SMTP para despachar confirmaciones automáticas de compra.
3.  **Fase 3: Pasarela e Integración de Producción (Lanzamiento)**:
    *   Implementar Stripe o MercadoPago en modo Sandbox y migrar los flujos de confirmación de pedido a eventos webhook de pago exitoso.
    *   Desplegar el backend en una nube PaaS (como Render, AWS Beanstalk o Heroku) y la base de datos en un gestor administrado (como Aiven o PlanetScale).
