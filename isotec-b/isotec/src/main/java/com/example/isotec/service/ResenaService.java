package com.example.isotec.service;

import com.example.isotec.dto.ResenaRequest;
import com.example.isotec.entity.Producto;
import com.example.isotec.entity.Resena;
import com.example.isotec.entity.Usuario;
import com.example.isotec.repository.ProductoRepository;
import com.example.isotec.repository.ResenaRepository;
import com.example.isotec.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResenaService {

    private final ResenaRepository resenaRepository;
    private final UsuarioRepository usuarioRepository;
    private final ProductoRepository productoRepository;

    public ResenaService(ResenaRepository resenaRepository,
                         UsuarioRepository usuarioRepository,
                         ProductoRepository productoRepository) {
        this.resenaRepository = resenaRepository;
        this.usuarioRepository = usuarioRepository;
        this.productoRepository = productoRepository;
    }

    public Resena crear(String email, ResenaRequest request) {
        if (request.getCalificacion() == null || request.getCalificacion() < 1 || request.getCalificacion() > 5) {
            throw new RuntimeException("La calificación debe estar entre 1 y 5");
        }

        Usuario usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Producto producto = productoRepository.findById(request.getProductoId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        Resena resena = new Resena();
        resena.setUsuario(usuario);
        resena.setProducto(producto);
        resena.setCalificacion(request.getCalificacion());
        resena.setComentario(request.getComentario());
        resena.setEstado("ACTIVO");

        return resenaRepository.save(resena);
    }

    public List<Resena> listarPorProducto(Long productoId) {
        Producto producto = productoRepository.findById(productoId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        return resenaRepository.findByProductoAndEstado(producto, "ACTIVO");
    }
}