package com.example.isotec.repository;

import com.example.isotec.entity.Direccion;
import com.example.isotec.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DireccionRepository extends JpaRepository<Direccion, Long> {
    List<Direccion> findByUsuario(Usuario usuario);
    Optional<Direccion> findByIdAndUsuario(Long id, Usuario usuario);
}