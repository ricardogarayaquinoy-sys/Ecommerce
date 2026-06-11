package com.example.isotec.controller;

import com.example.isotec.dto.ActualizarCantidadRequest;
import com.example.isotec.dto.AgregarCarritoRequest;
import com.example.isotec.dto.CarritoResponse;
import com.example.isotec.service.CarritoService;
import com.example.isotec.service.ResponseMapperService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/carrito")
public class CarritoController {

    private final CarritoService carritoService;
    private final ResponseMapperService responseMapperService;

    public CarritoController(CarritoService carritoService,
                             ResponseMapperService responseMapperService) {
        this.carritoService = carritoService;
        this.responseMapperService = responseMapperService;
    }

    @PostMapping("/agregar")
    public CarritoResponse agregarProducto(@Valid @RequestBody AgregarCarritoRequest request,
                                           Authentication authentication) {
        return responseMapperService.toCarritoResponse(
                carritoService.agregarProducto(authentication.getName(), request)
        );
    }

    @GetMapping
    public CarritoResponse verCarrito(Authentication authentication) {
        return responseMapperService.toCarritoResponse(
                carritoService.obtenerCarritoDelUsuario(authentication.getName())
        );
    }

    @PutMapping("/item/{itemId}")
    public CarritoResponse actualizarCantidad(@PathVariable Long itemId,
                                              @Valid @RequestBody ActualizarCantidadRequest request,
                                              Authentication authentication) {
        return responseMapperService.toCarritoResponse(
                carritoService.actualizarCantidadItem(authentication.getName(), itemId, request)
        );
    }

    @DeleteMapping("/item/{itemId}")
    public CarritoResponse eliminarItem(@PathVariable Long itemId,
                                        Authentication authentication) {
        return responseMapperService.toCarritoResponse(
                carritoService.eliminarItem(authentication.getName(), itemId)
        );
    }
}