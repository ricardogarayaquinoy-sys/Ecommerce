package com.example.isotec.controller;

import com.example.isotec.entity.Direccion;
import com.example.isotec.entity.Usuario;
import com.example.isotec.repository.DireccionRepository;
import com.example.isotec.repository.UsuarioRepository;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/direcciones")
public class DireccionController {

    private final DireccionRepository direccionRepository;
    private final UsuarioRepository usuarioRepository;

    public DireccionController(DireccionRepository direccionRepository,
                               UsuarioRepository usuarioRepository) {
        this.direccionRepository = direccionRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @GetMapping
    public List<Direccion> listar(Authentication authentication) {
        Usuario usuario = usuarioRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        return direccionRepository.findByUsuario(usuario);
    }

    @PostMapping
    public Direccion crear(@RequestBody Direccion request,
                           Authentication authentication) {
        Usuario usuario = usuarioRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        request.setId(null);
        request.setUsuario(usuario);

        return direccionRepository.save(request);
    }
}