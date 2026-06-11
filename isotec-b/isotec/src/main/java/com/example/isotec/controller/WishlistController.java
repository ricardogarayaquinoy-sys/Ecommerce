package com.example.isotec.controller;

import com.example.isotec.entity.Wishlist;
import com.example.isotec.service.WishlistService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    @PostMapping("/{productoId}")
    public Wishlist agregar(@PathVariable Long productoId, Authentication authentication) {
        return wishlistService.agregar(authentication.getName(), productoId);
    }

    @GetMapping
    public List<Wishlist> listar(Authentication authentication) {
        return wishlistService.listar(authentication.getName());
    }

    @DeleteMapping("/{productoId}")
    public String eliminar(@PathVariable Long productoId, Authentication authentication) {
        wishlistService.eliminar(authentication.getName(), productoId);
        return "Producto eliminado de la lista de deseos";
    }
}