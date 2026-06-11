package com.example.isotec.repository;

import com.example.isotec.entity.Pedido;
import com.example.isotec.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    List<Pedido> findByUsuarioOrderByIdDesc(Usuario usuario);
}