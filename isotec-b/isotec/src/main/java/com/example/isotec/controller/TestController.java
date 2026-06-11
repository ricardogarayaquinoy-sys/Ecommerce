package com.example.isotec.controller;

import com.example.isotec.entity.Categoria;
import com.example.isotec.entity.Marca;
import com.example.isotec.entity.Producto;
import com.example.isotec.repository.CategoriaRepository;
import com.example.isotec.repository.MarcaRepository;
import com.example.isotec.repository.ProductoRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@RestController
public class TestController {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;
    private final MarcaRepository marcaRepository;

    public TestController(ProductoRepository productoRepository,
                          CategoriaRepository categoriaRepository,
                          MarcaRepository marcaRepository) {
        this.productoRepository = productoRepository;
        this.categoriaRepository = categoriaRepository;
        this.marcaRepository = marcaRepository;
    }

    @GetMapping("/api/test")
    public String test() {
        return "Backend funcionando correctamente";
    }

    @GetMapping("/api/test/seed")
    public String seed() {
        try {
            // 1. Crear o recuperar marcas
            Marca logitech = getOrCreateMarca("Logitech", "Accesorios de cómputo Logitech");
            Marca razer = getOrCreateMarca("Razer", "Accesorios gamer Razer");
            Marca stuffsus = getOrCreateMarca("Stuffus", "Accesorios inteligentes Stuffus");
            Marca apple = getOrCreateMarca("Apple", "Dispositivos Apple");
            Marca generic = getOrCreateMarca("Generic", "Accesorios generales");
            Marca sony = getOrCreateMarca("Sony", "Dispositivos de audio y vídeo Sony");
            Marca corsair = getOrCreateMarca("Corsair", "Componentes y periféricos premium Corsair");
            Marca hyperx = getOrCreateMarca("HyperX", "Periféricos gaming HyperX");
            Marca elgato = getOrCreateMarca("Elgato", "Accesorios para streaming y creación de contenido");

            // 2. Crear o recuperar categorías
            Categoria audio = getOrCreateCategoria("Audio", "Auriculares, altavoces y micrófonos");
            Categoria soportes = getOrCreateCategoria("Soportes", "Soportes para smartphones y laptops");
            Categoria limpieza = getOrCreateCategoria("Limpieza", "Limpiadores inteligentes y kits de limpieza");
            Categoria camaras = getOrCreateCategoria("Cámaras", "Cámaras de seguridad y webcams");
            Categoria mouses = getOrCreateCategoria("Mouses", "Mouses gamer e inalámbricos");
            Categoria teclados = getOrCreateCategoria("Teclados", "Teclados mecánicos y de membrana");
            Categoria otros = getOrCreateCategoria("Otros", "Otros accesorios diversos");

            // 3. Actualizar productos existentes que no tengan imagen
            List<Producto> productosExistentes = productoRepository.findAll();
            for (Producto p : productosExistentes) {
                if (p.getImagenPrincipal() == null || p.getImagenPrincipal().trim().isEmpty()) {
                    p.setImagenPrincipal(getFallbackImageForProduct(p.getNombre()));
                    productoRepository.save(p);
                }
            }

            // 4. Crear nuevos productos de referencia de la imagen y gamer premium
            createOrUpdateProducto("Phone Holder Sakti", "SOP-SAKTI-01", "Soporte de aluminio premium ajustable para smartphone.", new BigDecimal("29.90"), 50, 5, "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=80", true, stuffsus, soportes);
            createOrUpdateProducto("Headsound Wireless", "AUD-HEAD-02", "Auriculares inalámbricos ergonómicos con cancelación pasiva de ruido.", new BigDecimal("12.00"), 120, 10, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80", true, stuffsus, audio);
            createOrUpdateProducto("Adudu Cleaner", "LIM-ADUDU-03", "Aspiradora y limpiador robot inteligente para tu escritorio y hogar.", new BigDecimal("29.90"), 30, 2, "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=600&auto=format&fit=crop&q=80", true, stuffsus, limpieza);
            createOrUpdateProducto("CCTV Maling 360", "CAM-CCTV-04", "Cámara de seguridad inteligente wifi 360 con visión nocturna.", new BigDecimal("50.00"), 45, 4, "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80", true, stuffsus, camaras);
            createOrUpdateProducto("Stuffus Peker 32", "OTR-PEKER-05", "Caja organizadora inteligente de escritorio modular.", new BigDecimal("9.90"), 75, 5, "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=600&auto=format&fit=crop&q=80", false, stuffsus, otros);
            createOrUpdateProducto("Stuffus R175 TWS", "AUD-R175-06", "Audífonos TWS compactos con estuche de carga inteligente y sonido Hi-Fi.", new BigDecimal("34.10"), 90, 8, "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80", true, stuffsus, audio);
            createOrUpdateProducto("TWS Bujug Blue", "AUD-BUJUG-07", "Audífonos inalámbricos resistentes al agua con diseño deportivo azul.", new BigDecimal("29.90"), 60, 5, "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80", false, stuffsus, audio);
            createOrUpdateProducto("Headsound Baptis White", "AUD-BAPTIS-08", "Auriculares de diadema blancos con micrófono premium incorporado.", new BigDecimal("12.00"), 40, 3, "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=80", true, stuffsus, audio);
            createOrUpdateProducto("Razer Basilisk V3", "MOU-RAZ-09", "Mouse ergonómico para juegos con 11 botones programables y RGB.", new BigDecimal("79.90"), 35, 3, "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80", true, razer, mouses);
            createOrUpdateProducto("Logitech G Pro X Superlight", "MOU-LOG-10", "Mouse inalámbrico ultra-ligero para e-sports de alta precisión.", new BigDecimal("149.90"), 20, 2, "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?w=600&auto=format&fit=crop&q=80", true, logitech, mouses);
            createOrUpdateProducto("Teclado Keychron K2", "TEC-KEY-11", "Teclado mecánico inalámbrico 75% con switches brown e iluminación RGB.", new BigDecimal("119.90"), 25, 2, "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80", true, generic, teclados);
            createOrUpdateProducto("Logitech G502 LIGHTSPEED", "MOU-LOG-12", "Mouse gamer inalámbrico de alto rendimiento con sensor HERO 25K.", new BigDecimal("139.90"), 40, 3, "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80", true, logitech, mouses);
            createOrUpdateProducto("Razer BlackWidow V4 Pro", "TEC-RAZ-13", "Teclado mecánico premium con switches Razer Green y retroiluminación Chroma.", new BigDecimal("229.90"), 15, 2, "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&auto=format&fit=crop&q=80", true, razer, teclados);
            createOrUpdateProducto("Sony WH-1000XM5", "AUD-SON-14", "Auriculares inalámbricos líderes en cancelación de ruido y sonido premium.", new BigDecimal("399.90"), 25, 2, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80", true, sony, audio);
            createOrUpdateProducto("Razer BlackShark V2 Pro", "AUD-RAZ-15", "Auriculares inalámbricos premium para esports con audio espacial.", new BigDecimal("179.90"), 30, 3, "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80", false, razer, audio);
            createOrUpdateProducto("HyperX QuadCast S", "AUD-HYP-16", "Micrófono USB de condensador con iluminación RGB personalizable.", new BigDecimal("159.90"), 20, 2, "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80", true, hyperx, audio);
            createOrUpdateProducto("Corsair K70 RGB PRO", "TEC-COR-17", "Teclado mecánico para juegos de aluminio cepillado con switches Cherry MX.", new BigDecimal("169.90"), 18, 2, "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80", false, corsair, teclados);
            createOrUpdateProducto("Elgato Facecam", "CAM-ELG-18", "Cámara web profesional de 1080p60fps con lente de vidrio premium.", new BigDecimal("149.90"), 12, 1, "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80", true, elgato, camaras);
            createOrUpdateProducto("Apple AirPods Max Space Gray", "AUD-APL-19", "Auriculares inalámbricos premium con cancelación activa de ruido de Apple.", new BigDecimal("549.90"), 10, 1, "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=600&auto=format&fit=crop&q=80", true, apple, audio);

            return "Base de datos inicializada correctamente. Se actualizaron imágenes y se agregaron nuevos productos.";
        } catch (Exception e) {
            e.printStackTrace();
            return "Error al inicializar la base de datos: " + e.getMessage();
        }
    }

    private Marca getOrCreateMarca(String nombre, String descripcion) {
        return marcaRepository.findAll().stream()
                .filter(m -> m.getNombre().equalsIgnoreCase(nombre))
                .findFirst()
                .orElseGet(() -> {
                    Marca m = new Marca();
                    m.setNombre(nombre);
                    m.setDescripcion(descripcion);
                    m.setActivo(true);
                    return marcaRepository.save(m);
                });
    }

    private Categoria getOrCreateCategoria(String nombre, String descripcion) {
        return categoriaRepository.findAll().stream()
                .filter(c -> c.getNombre().equalsIgnoreCase(nombre))
                .findFirst()
                .orElseGet(() -> {
                    Categoria c = new Categoria();
                    c.setNombre(nombre);
                    c.setDescripcion(descripcion);
                    c.setActivo(true);
                    return categoriaRepository.save(c);
                });
    }

    private void createOrUpdateProducto(String nombre, String sku, String descripcion, BigDecimal precio,
                                        int stock, int stockMinimo, String imagenUrl, boolean destacado,
                                        Marca marca, Categoria categoria) {
        Optional<Producto> opt = productoRepository.findBySku(sku);
        Producto p;
        if (opt.isPresent()) {
            p = opt.get();
        } else {
            p = new Producto();
            p.setSku(sku);
        }
        p.setNombre(nombre);
        p.setDescripcion(descripcion);
        p.setPrecio(precio);
        p.setStock(stock);
        p.setStockMinimo(stockMinimo);
        p.setImagenPrincipal(imagenUrl);
        p.setDestacado(destacado);
        p.setActivo(true);
        p.setMarca(marca);
        p.setCategoria(categoria);
        productoRepository.save(p);
    }

    private String getFallbackImageForProduct(String nombre) {
        String n = nombre.toLowerCase();
        if (n.contains("mouse")) {
            return "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80";
        } else if (n.contains("teclado") || n.contains("keyboard")) {
            return "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80";
        } else if (n.contains("auricular") || n.contains("head") || n.contains("tws") || n.contains("audifono")) {
            return "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80";
        } else if (n.contains("camara") || n.contains("cctv") || n.contains("webcam")) {
            return "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80";
        } else if (n.contains("soporte") || n.contains("holder")) {
            return "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=80";
        } else if (n.contains("cleaner") || n.contains("limpiador")) {
            return "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=600&auto=format&fit=crop&q=80";
        } else {
            return "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=600&auto=format&fit=crop&q=80";
        }
    }
}