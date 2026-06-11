package com.example.isotec.repository;

import com.example.isotec.entity.Carrito;
import com.example.isotec.entity.CarritoItem;
import com.example.isotec.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CarritoItemRepository extends JpaRepository<CarritoItem, Long> {
    Optional<CarritoItem> findByCarritoAndProducto(Carrito carrito, Producto producto);
}