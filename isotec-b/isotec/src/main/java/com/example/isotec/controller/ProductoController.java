package com.example.isotec.controller;

import com.example.isotec.dto.ProductoRequest;
import com.example.isotec.dto.ProductoResponse;
import com.example.isotec.service.ProductoService;
import com.example.isotec.service.ResponseMapperService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/productos")
public class ProductoController {

    private final ProductoService productoService;
    private final ResponseMapperService responseMapperService;

    public ProductoController(ProductoService productoService,
                              ResponseMapperService responseMapperService) {
        this.productoService = productoService;
        this.responseMapperService = responseMapperService;
    }

    @PostMapping
    public ProductoResponse crearProducto(@Valid @RequestBody ProductoRequest request) {
        return responseMapperService.toProductoResponse(productoService.crearProducto(request));
    }

    @GetMapping
    public List<ProductoResponse> listarProductos() {
        return productoService.listarProductosActivos()
                .stream()
                .map(responseMapperService::toProductoResponse)
                .toList();
    }

    @GetMapping("/{id}")
    public ProductoResponse obtenerProductoPorId(@PathVariable Long id) {
        return responseMapperService.toProductoResponse(productoService.obtenerProductoPorId(id));
    }
}