package com.example.isotec.service;

import com.example.isotec.dto.ProductoRequest;
import com.example.isotec.entity.Categoria;
import com.example.isotec.entity.Marca;
import com.example.isotec.entity.Producto;
import com.example.isotec.repository.CategoriaRepository;
import com.example.isotec.repository.MarcaRepository;
import com.example.isotec.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;
    private final MarcaRepository marcaRepository;

    public ProductoService(ProductoRepository productoRepository,
                           CategoriaRepository categoriaRepository,
                           MarcaRepository marcaRepository) {
        this.productoRepository = productoRepository;
        this.categoriaRepository = categoriaRepository;
        this.marcaRepository = marcaRepository;
    }

    @Transactional
    public Producto crearProducto(ProductoRequest request) {
        Categoria categoria = categoriaRepository.findById(request.getCategoriaId())
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        Marca marca = marcaRepository.findById(request.getMarcaId())
                .orElseThrow(() -> new RuntimeException("Marca no encontrada"));

        Producto producto = new Producto();
        producto.setCategoria(categoria);
        producto.setMarca(marca);
        producto.setNombre(request.getNombre());
        producto.setSku(request.getSku());
        producto.setDescripcion(request.getDescripcion());
        producto.setPrecio(request.getPrecio());
        producto.setStock(request.getStock());
        producto.setStockMinimo(request.getStockMinimo());
        producto.setImagenPrincipal(request.getImagenPrincipal());
        producto.setDestacado(request.getDestacado() != null ? request.getDestacado() : false);
        producto.setActivo(request.getActivo() != null ? request.getActivo() : true);

        return productoRepository.save(producto);
    }

    public List<Producto> listarProductosActivos() {
        return productoRepository.findByActivoTrue();
    }

    public Producto obtenerProductoPorId(Long id) {
        return productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    public List<Producto> listarTodos() {
        return productoRepository.findAll();
    }

    @Transactional
    public Producto actualizarProducto(Long id, ProductoRequest request) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        if (request.getCategoriaId() == null) {
            throw new RuntimeException("La categoría es obligatoria");
        }

        if (request.getMarcaId() == null) {
            throw new RuntimeException("La marca es obligatoria");
        }

        Categoria categoria = categoriaRepository.findById(request.getCategoriaId())
                .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));

        Marca marca = marcaRepository.findById(request.getMarcaId())
                .orElseThrow(() -> new RuntimeException("Marca no encontrada"));

        producto.setCategoria(categoria);
        producto.setMarca(marca);
        producto.setNombre(request.getNombre());
        producto.setSku(request.getSku());
        producto.setDescripcion(request.getDescripcion());
        producto.setPrecio(request.getPrecio());
        producto.setStock(request.getStock());
        producto.setStockMinimo(request.getStockMinimo());
        producto.setImagenPrincipal(request.getImagenPrincipal());
        producto.setDestacado(request.getDestacado() != null ? request.getDestacado() : false);
        producto.setActivo(request.getActivo() != null ? request.getActivo() : true);

        return productoRepository.save(producto);
    }

    @Transactional
    public Producto desactivarProducto(Long id) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        producto.setActivo(false);
        return productoRepository.save(producto);
    }
}