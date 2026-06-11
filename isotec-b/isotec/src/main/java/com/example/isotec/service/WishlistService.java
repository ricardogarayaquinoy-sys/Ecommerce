package com.example.isotec.service;

import com.example.isotec.entity.Producto;
import com.example.isotec.entity.Usuario;
import com.example.isotec.entity.Wishlist;
import com.example.isotec.repository.ProductoRepository;
import com.example.isotec.repository.UsuarioRepository;
import com.example.isotec.repository.WishlistRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UsuarioRepository usuarioRepository;
    private final ProductoRepository productoRepository;

    public WishlistService(WishlistRepository wishlistRepository,
                           UsuarioRepository usuarioRepository,
                           ProductoRepository productoRepository) {
        this.wishlistRepository = wishlistRepository;
        this.usuarioRepository = usuarioRepository;
        this.productoRepository = productoRepository;
    }

    public Wishlist agregar(String email, Long productoId) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Producto producto = productoRepository.findById(productoId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        wishlistRepository.findByUsuarioAndProducto(usuario, producto)
                .ifPresent(w -> {
                    throw new RuntimeException("El producto ya está en tu lista de deseos");
                });

        Wishlist wishlist = new Wishlist();
        wishlist.setUsuario(usuario);
        wishlist.setProducto(producto);

        return wishlistRepository.save(wishlist);
    }

    public List<Wishlist> listar(String email) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        return wishlistRepository.findByUsuario(usuario);
    }

    public void eliminar(String email, Long productoId) {
        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Producto producto = productoRepository.findById(productoId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        Wishlist wishlist = wishlistRepository.findByUsuarioAndProducto(usuario, producto)
                .orElseThrow(() -> new RuntimeException("El producto no está en tu lista de deseos"));

        wishlistRepository.delete(wishlist);
    }
}