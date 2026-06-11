package com.example.isotec.service;

import com.example.isotec.dto.ActualizarCantidadRequest;
import com.example.isotec.dto.AgregarCarritoRequest;
import com.example.isotec.entity.*;
import com.example.isotec.repository.CarritoItemRepository;
import com.example.isotec.repository.CarritoRepository;
import com.example.isotec.repository.ProductoRepository;
import com.example.isotec.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class CarritoService {

    private final CarritoRepository carritoRepository;
    private final CarritoItemRepository carritoItemRepository;
    private final ProductoRepository productoRepository;
    private final UsuarioRepository usuarioRepository;

    public CarritoService(CarritoRepository carritoRepository,
                          CarritoItemRepository carritoItemRepository,
                          ProductoRepository productoRepository,
                          UsuarioRepository usuarioRepository) {
        this.carritoRepository = carritoRepository;
        this.carritoItemRepository = carritoItemRepository;
        this.productoRepository = productoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public Carrito obtenerCarritoDelUsuario(String email) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        return carritoRepository.findByUsuario(usuario)
                .orElseGet(() -> {
                    Carrito nuevoCarrito = new Carrito();
                    nuevoCarrito.setUsuario(usuario);
                    nuevoCarrito.setEstado("ACTIVO");
                    return carritoRepository.save(nuevoCarrito);
                });
    }

    public Carrito agregarProducto(String email, AgregarCarritoRequest request) {
        if (request.getCantidad() == null || request.getCantidad() <= 0) {
            throw new RuntimeException("La cantidad debe ser mayor a 0");
        }

        Carrito carrito = obtenerCarritoDelUsuario(email);

        Producto producto = productoRepository.findById(request.getProductoId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        if (!Boolean.TRUE.equals(producto.getActivo())) {
            throw new RuntimeException("El producto no está disponible");
        }

        if (producto.getStock() < request.getCantidad()) {
            throw new RuntimeException("Stock insuficiente");
        }

        CarritoItem item = carritoItemRepository.findByCarritoAndProducto(carrito, producto)
                .orElseGet(() -> {
                    CarritoItem nuevoItem = new CarritoItem();
                    nuevoItem.setCarrito(carrito);
                    nuevoItem.setProducto(producto);
                    nuevoItem.setCantidad(0);
                    nuevoItem.setPrecioUnitario(producto.getPrecio());
                    nuevoItem.setSubtotal(BigDecimal.ZERO);
                    return nuevoItem;
                });

        int nuevaCantidad = item.getCantidad() + request.getCantidad();

        if (producto.getStock() < nuevaCantidad) {
            throw new RuntimeException("Stock insuficiente para la cantidad total solicitada");
        }

        item.setCantidad(nuevaCantidad);
        item.setPrecioUnitario(producto.getPrecio());
        item.setSubtotal(producto.getPrecio().multiply(BigDecimal.valueOf(nuevaCantidad)));

        carritoItemRepository.save(item);

        return obtenerCarritoDelUsuario(email);
    }

    public Carrito actualizarCantidadItem(String email, Long itemId, ActualizarCantidadRequest request) {
        if (request.getCantidad() == null || request.getCantidad() <= 0) {
            throw new RuntimeException("La cantidad debe ser mayor a 0");
        }

        Carrito carrito = obtenerCarritoDelUsuario(email);

        CarritoItem item = carritoItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item no encontrado"));

        if (!item.getCarrito().getId().equals(carrito.getId())) {
            throw new RuntimeException("No tienes permiso sobre este item");
        }

        Producto producto = item.getProducto();

        if (producto.getStock() < request.getCantidad()) {
            throw new RuntimeException("Stock insuficiente");
        }

        item.setCantidad(request.getCantidad());
        item.setPrecioUnitario(producto.getPrecio());
        item.setSubtotal(producto.getPrecio().multiply(BigDecimal.valueOf(request.getCantidad())));

        carritoItemRepository.save(item);

        return obtenerCarritoDelUsuario(email);
    }

    public Carrito eliminarItem(String email, Long itemId) {
        Carrito carrito = obtenerCarritoDelUsuario(email);

        CarritoItem item = carritoItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item no encontrado"));

        if (!item.getCarrito().getId().equals(carrito.getId())) {
            throw new RuntimeException("No tienes permiso sobre este item");
        }

        carritoItemRepository.delete(item);

        return obtenerCarritoDelUsuario(email);
    }
}