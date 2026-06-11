package com.example.isotec.controller;

import com.example.isotec.dto.ResenaRequest;
import com.example.isotec.entity.Resena;
import com.example.isotec.service.ResenaService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resenas")
public class ResenaController {

    private final ResenaService resenaService;

    public ResenaController(ResenaService resenaService) {
        this.resenaService = resenaService;
    }

    @PostMapping
    public Resena crear(@Valid @RequestBody ResenaRequest request, Authentication authentication) {
        return resenaService.crear(authentication.getName(), request);
    }

    @GetMapping("/producto/{productoId}")
    public List<Resena> listarPorProducto(@PathVariable Long productoId) {
        return resenaService.listarPorProducto(productoId);
    }
}