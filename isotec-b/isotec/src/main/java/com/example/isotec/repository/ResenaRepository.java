package com.example.isotec.repository;

import com.example.isotec.entity.Producto;
import com.example.isotec.entity.Resena;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ResenaRepository extends JpaRepository<Resena, Long> {
    List<Resena> findByProductoAndEstado(Producto producto, String estado);
}