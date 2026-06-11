package com.example.isotec.repository;

import com.example.isotec.entity.Producto;
import com.example.isotec.entity.Usuario;
import com.example.isotec.entity.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WishlistRepository extends JpaRepository<Wishlist, Long> {
    List<Wishlist> findByUsuario(Usuario usuario);
    Optional<Wishlist> findByUsuarioAndProducto(Usuario usuario, Producto producto);
}