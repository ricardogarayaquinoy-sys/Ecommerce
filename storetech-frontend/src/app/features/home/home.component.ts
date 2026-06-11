import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface ProductMock {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoriaNombre: string;
  badge: 'Nuevo' | 'Oferta' | 'Popular';
  rating: number;
  imagenUrl: string;
}

interface CategoryMock {
  nombre: string;
  descripcion: string;
}

interface BenefitMock {
  titulo: string;
  descripcion: string;
  svgIcon: string;
}

interface TestimonialMock {
  nombre: string;
  comentario: string;
  rating: number;
  perfilInicial: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  categories: CategoryMock[] = [
    {
      nombre: 'Teclados',
      descripcion: 'Mecánicos, de membrana y ergonómicos con iluminación RGB.'
    },
    {
      nombre: 'Mouse',
      descripcion: 'Gamer e inalámbricos con alta precisión y sensores ópticos.'
    },
    {
      nombre: 'Audífonos',
      descripcion: 'Sonido envolvente, diademas cómodas y micrófonos HD.'
    },
    {
      nombre: 'Accesorios',
      descripcion: 'Soportes de laptop, cables de alta resistencia y más.'
    },
    {
      nombre: 'Cómputo',
      descripcion: 'Componentes de hardware y periféricos esenciales para tu setup.'
    },
    {
      nombre: 'Móviles',
      descripcion: 'Accesorios para tu smartphone: cargadores rápidos y protectores.'
    }
  ];

  featuredProducts: ProductMock[] = [
    {
      id: 1,
      nombre: 'Teclado Mecánico Gamer RGB',
      descripcion: 'Switches mecánicos premium con respuesta táctil ultra-rápida y retroiluminación personalizada.',
      precio: 249.90,
      categoriaNombre: 'Teclados',
      badge: 'Popular',
      rating: 5,
      imagenUrl: 'assets/product_keyboard.png'
    },
    {
      id: 2,
      nombre: 'Mouse Inalámbrico Ergonómico',
      descripcion: 'Conexión estable de 2.4 GHz, DPI ajustable y diseño ergonómico para largas horas de uso.',
      precio: 189.90,
      categoriaNombre: 'Mouse',
      badge: 'Nuevo',
      rating: 4,
      imagenUrl: 'assets/product_mouse.png'
    },
    {
      id: 3,
      nombre: 'Audífonos Bluetooth Noise Cancelling',
      descripcion: 'Cancelación activa de ruido, sonido Hi-Fi inalámbrico y batería de hasta 30 horas continuas.',
      precio: 299.90,
      categoriaNombre: 'Audífonos',
      badge: 'Oferta',
      rating: 5,
      imagenUrl: 'assets/product_headphones.png'
    },
    {
      id: 4,
      nombre: 'Webcam Full HD 1080p con Micrófono',
      descripcion: 'Perfecta para streaming y videoconferencias. Autoenfoque e iluminación adaptativa.',
      precio: 159.90,
      categoriaNombre: 'Accesorios',
      badge: 'Popular',
      rating: 4,
      imagenUrl: 'assets/product_webcam.png'
    },
    {
      id: 5,
      nombre: 'Cable USB-C de Nylon Trenzado 2m',
      descripcion: 'Soporta carga rápida de hasta 100W y transferencia de datos a alta velocidad con conectores de metal.',
      precio: 39.90,
      categoriaNombre: 'Accesorios',
      badge: 'Nuevo',
      rating: 5,
      imagenUrl: 'assets/product_cable.png'
    },
    {
      id: 6,
      nombre: 'Soporte Metálico para Laptop Ventilado',
      descripcion: 'Diseño ajustable de aleación de aluminio que previene sobrecalentamientos y mejora tu postura.',
      precio: 119.90,
      categoriaNombre: 'Accesorios',
      badge: 'Oferta',
      rating: 4,
      imagenUrl: 'assets/product_laptop_stand.png'
    }
  ];

  benefits: BenefitMock[] = [
    {
      titulo: 'Envíos Rápidos',
      descripcion: 'Recibe tus accesorios tecnológicos directamente en la puerta de tu hogar de forma segura y veloz.',
      svgIcon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4"/><path d="M2 10h9"/><path d="M14 4h7l3 5v8h-2"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/><path d="M3 6h5v4H3z"/><path d="M14 17h1"/></svg>`
    },
    {
      titulo: 'Productos Seleccionados',
      descripcion: 'Cada artículo en nuestro catálogo pasa por rigurosas pruebas de rendimiento y calidad.',
      svgIcon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`
    },
    {
      titulo: 'Pagos Seguros',
      descripcion: 'Múltiples métodos de pago cifrados para proteger al 100% tus transacciones.',
      svgIcon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
    },
    {
      titulo: 'Soporte Personalizado',
      descripcion: 'Atención al cliente especializada para resolver cualquier duda sobre tus setups o pedidos.',
      svgIcon: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
    }
  ];

  testimonials: TestimonialMock[] = [
    {
      nombre: 'Ricardo Salinas',
      comentario: 'Encontré el teclado perfecto para mi setup. La página es rápida, fácil de usar y el soporte resolvió mis dudas de inmediato.',
      rating: 5,
      perfilInicial: 'RS'
    },
    {
      nombre: 'Sofía Mendoza',
      comentario: 'Los audífonos Bluetooth tienen una calidad de sonido increíble. Llegó en solo un día a Lima. Totalmente recomendado.',
      rating: 5,
      perfilInicial: 'SM'
    },
    {
      nombre: 'Alejandro Vega',
      comentario: 'Excelente servicio. El soporte metálico para mi laptop es muy robusto y el empaque vino super bien protegido.',
      rating: 4,
      perfilInicial: 'AV'
    }
  ];

  getStarsArray(rating: number): number[] {
    return Array(rating).fill(0);
  }
}
