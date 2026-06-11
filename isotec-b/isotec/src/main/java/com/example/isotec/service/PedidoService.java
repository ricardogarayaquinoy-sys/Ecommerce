package com.example.isotec.service;

import com.example.isotec.dto.ActualizarEstadoPedidoRequest;
import com.example.isotec.dto.ConfirmarPedidoRequest;
import com.example.isotec.entity.*;
import com.example.isotec.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class PedidoService {

    private final PedidoRepository pedidoRepository;
    private final PedidoDetalleRepository pedidoDetalleRepository;
    private final DireccionRepository direccionRepository;
    private final UsuarioRepository usuarioRepository;
    private final CarritoRepository carritoRepository;
    private final CarritoItemRepository carritoItemRepository;
    private final ProductoRepository productoRepository;

    public PedidoService(PedidoRepository pedidoRepository,
                         PedidoDetalleRepository pedidoDetalleRepository,
                         DireccionRepository direccionRepository,
                         UsuarioRepository usuarioRepository,
                         CarritoRepository carritoRepository,
                         CarritoItemRepository carritoItemRepository,
                         ProductoRepository productoRepository) {
        this.pedidoRepository = pedidoRepository;
        this.pedidoDetalleRepository = pedidoDetalleRepository;
        this.direccionRepository = direccionRepository;
        this.usuarioRepository = usuarioRepository;
        this.carritoRepository = carritoRepository;
        this.carritoItemRepository = carritoItemRepository;
        this.productoRepository = productoRepository;
    }

    @Transactional
    public Pedido confirmarPedido(String email, ConfirmarPedidoRequest request) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Direccion direccion = direccionRepository.findByIdAndUsuario(request.getDireccionId(), usuario)
                .orElseThrow(() -> new RuntimeException("Dirección no encontrada o no pertenece al usuario"));

        Carrito carrito = carritoRepository.findByUsuario(usuario)
                .orElseThrow(() -> new RuntimeException("El carrito no existe"));

        if (carrito.getItems() == null || carrito.getItems().isEmpty()) {
            throw new RuntimeException("El carrito está vacío");
        }

        BigDecimal subtotal = BigDecimal.ZERO;
        List<CarritoItem> itemsCarrito = new ArrayList<>(carrito.getItems());

        for (CarritoItem item : itemsCarrito) {
            Producto producto = productoRepository.findById(item.getProducto().getId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            if (!Boolean.TRUE.equals(producto.getActivo())) {
                throw new RuntimeException("Producto no disponible: " + producto.getNombre());
            }

            if (producto.getStock() < item.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para: " + producto.getNombre());
            }

            subtotal = subtotal.add(item.getSubtotal());
        }

        BigDecimal costoEnvio = BigDecimal.ZERO;
        BigDecimal descuento = BigDecimal.ZERO;
        BigDecimal total = subtotal.add(costoEnvio).subtract(descuento);

        Pedido pedido = new Pedido();
        pedido.setUsuario(usuario);
        pedido.setDireccion(direccion);
        pedido.setNumeroPedido("PED-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        pedido.setEstado("PENDIENTE");
        pedido.setSubtotal(subtotal);
        pedido.setCostoEnvio(costoEnvio);
        pedido.setDescuento(descuento);
        pedido.setTotal(total);

        Pedido pedidoGuardado = pedidoRepository.save(pedido);

        List<PedidoDetalle> detalles = new ArrayList<>();

        for (CarritoItem item : itemsCarrito) {
            Producto producto = productoRepository.findById(item.getProducto().getId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            producto.setStock(producto.getStock() - item.getCantidad());
            productoRepository.save(producto);

            PedidoDetalle detalle = new PedidoDetalle();
            detalle.setPedido(pedidoGuardado);
            detalle.setProducto(producto);
            detalle.setNombreProducto(producto.getNombre());
            detalle.setCantidad(item.getCantidad());
            detalle.setPrecioUnitario(item.getPrecioUnitario());
            detalle.setSubtotal(item.getSubtotal());

            detalles.add(detalle);
        }

        pedidoDetalleRepository.saveAll(detalles);
        pedidoGuardado.setDetalles(detalles);

        carritoItemRepository.deleteAll(itemsCarrito);
        carrito.getItems().clear();
        carritoRepository.save(carrito);

        return pedidoGuardado;
    }

    public List<Pedido> listarMisPedidos(String email) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        return pedidoRepository.findByUsuarioOrderByIdDesc(usuario);
    }

    public Pedido obtenerMiPedidoPorId(String email, Long id) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));

        if (!pedido.getUsuario().getId().equals(usuario.getId())) {
            throw new RuntimeException("No tienes permiso para ver este pedido");
        }

        return pedido;
    }

    public List<Pedido> listarTodos() {
        return pedidoRepository.findAll();
    }

    public Pedido actualizarEstado(Long id, ActualizarEstadoPedidoRequest request) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));

        pedido.setEstado(request.getEstado());
        return pedidoRepository.save(pedido);
    }
}