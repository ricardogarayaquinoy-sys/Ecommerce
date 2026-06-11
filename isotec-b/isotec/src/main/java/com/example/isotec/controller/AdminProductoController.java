package com.example.isotec.controller;

import com.example.isotec.dto.ProductoRequest;
import com.example.isotec.dto.ProductoResponse;
import com.example.isotec.service.ProductoService;
import com.example.isotec.service.ResponseMapperService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/productos")
public class AdminProductoController {

    private final ProductoService productoService;
    private final ResponseMapperService responseMapperService;

    public AdminProductoController(ProductoService productoService,
                                   ResponseMapperService responseMapperService) {
        this.productoService = productoService;
        this.responseMapperService = responseMapperService;
    }

    @GetMapping
    public List<ProductoResponse> listarTodos() {
        return productoService.listarTodos()
                .stream()
                .map(responseMapperService::toProductoResponse)
                .toList();
    }

    @PutMapping("/{id}")
    public ProductoResponse actualizar(@PathVariable Long id,
                                       @Valid @RequestBody ProductoRequest request) {
        return responseMapperService.toProductoResponse(
                productoService.actualizarProducto(id, request)
        );
    }

    @PatchMapping("/{id}/desactivar")
    public ProductoResponse desactivar(@PathVariable Long id) {
        return responseMapperService.toProductoResponse(
                productoService.desactivarProducto(id)
        );
    }
}