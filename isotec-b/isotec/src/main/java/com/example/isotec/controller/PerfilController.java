package com.example.isotec.controller;

import com.example.isotec.dto.UsuarioResponse;
import com.example.isotec.entity.Usuario;
import com.example.isotec.repository.UsuarioRepository;
import com.example.isotec.service.ResponseMapperService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/me")
public class PerfilController {

    private final UsuarioRepository usuarioRepository;
    private final ResponseMapperService responseMapperService;

    public PerfilController(UsuarioRepository usuarioRepository,
                            ResponseMapperService responseMapperService) {
        this.usuarioRepository = usuarioRepository;
        this.responseMapperService = responseMapperService;
    }

    @GetMapping
    public UsuarioResponse obtenerPerfil(Authentication authentication) {
        Usuario usuario = usuarioRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        return responseMapperService.toUsuarioResponse(usuario);
    }
}