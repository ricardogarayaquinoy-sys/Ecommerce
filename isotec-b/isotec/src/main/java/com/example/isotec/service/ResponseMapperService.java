package com.example.isotec.service;

import com.example.isotec.dto.*;
import com.example.isotec.entity.*;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ResponseMapperService {

    public UsuarioResponse toUsuarioResponse(Usuario usuario) {
        Set<String> roles = usuario.getRoles()
                .stream()
                .map(Rol::getNombre)
                .collect(Collectors.toSet());

        return new UsuarioResponse(
                usuario.getId(),
                usuario.getNombres(),
                usuario.getApellidos(),
                usuario.getEmail(),
                usuario.getActivo(),
                usuario.getBloqueado(),
                roles
        );
    }

    public ProductoResponse toProductoResponse(Producto producto) {
        ProductoResponse response = new ProductoResponse();
        response.setId(producto.getId());
        response.setNombre(producto.getNombre());
        response.setSku(producto.getSku());
        response.setDescripcion(producto.getDescripcion());
        response.setPrecio(producto.getPrecio());
        response.setStock(producto.getStock());
        response.setStockMinimo(producto.getStockMinimo());
        response.setImagenPrincipal(producto.getImagenPrincipal());
        response.setDestacado(producto.getDestacado());
        response.setActivo(producto.getActivo());

        if (producto.getCategoria() != null) {
            response.setCategoriaId(producto.getCategoria().getId());
            response.setCategoriaNombre(producto.getCategoria().getNombre());
        } else {
            response.setCategoriaNombre("Sin categoría");
        }

        if (producto.getMarca() != null) {
            response.setMarcaId(producto.getMarca().getId());
            response.setMarcaNombre(producto.getMarca().getNombre());
        } else {
            response.setMarcaNombre("Sin marca");
        }

        return response;
    }

    public CarritoItemResponse toCarritoItemResponse(CarritoItem item) {
        CarritoItemResponse response = new CarritoItemResponse();
        response.setId(item.getId());
        response.setProducto(toProductoResponse(item.getProducto()));
        response.setCantidad(item.getCantidad());
        response.setPrecioUnitario(item.getPrecioUnitario());
        response.setSubtotal(item.getSubtotal());
        return response;
    }

    public CarritoResponse toCarritoResponse(Carrito carrito) {
        CarritoResponse response = new CarritoResponse();
        response.setId(carrito.getId());
        response.setEstado(carrito.getEstado());
        response.setItems(
                carrito.getItems()
                        .stream()
                        .map(this::toCarritoItemResponse)
                        .collect(Collectors.toList())
        );
        return response;
    }

    public PedidoResponse toPedidoResponse(Pedido pedido) {
        PedidoResponse response = new PedidoResponse();
        response.setId(pedido.getId());
        response.setNumeroPedido(pedido.getNumeroPedido());
        response.setEstado(pedido.getEstado());
        response.setSubtotal(pedido.getSubtotal());
        response.setCostoEnvio(pedido.getCostoEnvio());
        response.setDescuento(pedido.getDescuento());
        response.setTotal(pedido.getTotal());
        response.setCreatedAt(pedido.getCreatedAt());

        response.setDetalles(
                pedido.getDetalles()
                        .stream()
                        .map(this::toPedidoDetalleResponse)
                        .collect(Collectors.toList())
        );

        return response;
    }

    public PedidoDetalleResponse toPedidoDetalleResponse(PedidoDetalle detalle) {
        PedidoDetalleResponse response = new PedidoDetalleResponse();
        response.setProductoId(detalle.getProducto().getId());
        response.setNombreProducto(detalle.getNombreProducto());
        response.setCantidad(detalle.getCantidad());
        response.setPrecioUnitario(detalle.getPrecioUnitario());
        response.setSubtotal(detalle.getSubtotal());
        return response;
    }
}