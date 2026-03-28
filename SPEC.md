# Portafolio Profesional - Barbería

## 1. Project Overview

- **Nombre del proyecto**: Barbería Moderno Portafolio
- **Tipo**: Single Page Application (SPA) con React
- **Funcionalidad**: Portafolio profesional para barbero con secciones de presentación, galería de trabajos, reseñas de clientes y formulario de contacto
- **Usuario objetivo**: Cliente potencial de barbería que busca servicios de corte de cabello y barba

## 2. UI/UX Specification

### Layout Structure

- **Header**: Navegación fija con logo y menú
- **Hero Section**: Presentación con imagen grande y llamada a acción
- **Sobre Mí**: Historia del barbero
- **Galería**: Carrusel de imágenes de trabajos realizados
- **Servicios**: Lista de servicios ofrecidos
- **Testimonios**: Reseñas de clientes
- **Contacto**: Formulario de contacto
- **Footer**: Información de redes sociales y copyright

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Primary**: #1a1a2e (Azul oscuro/navy)
- **Secondary**: #16213e (Azul más oscuro)
- **Accent**: #e94560 (Rojo/coral vibrante)
- **Gold**: #d4af37 (Dorado elegante)
- **Text Primary**: #f5f5f5 (Blanco cálido)
- **Text Secondary**: #a0a0a0 (Gris claro)
- **Background**: #0f0f1a (Negro muy oscuro)

#### Typography
- **Headings**: "Playfair Display", serif (elegante, profesional)
- **Body**: "Poppins", sans-serif (limpio, moderno)
- **Hero Title**: 4rem desktop, 2.5rem mobile
- **Section Titles**: 2.5rem desktop, 1.8rem mobile
- **Body Text**: 1rem

#### Spacing System
- Section padding: 100px vertical desktop, 60px mobile
- Container max-width: 1200px
- Grid gap: 30px

#### Visual Effects
- Glassmorphism en tarjetas
- Animaciones de fade-in al hacer scroll
- Hover effects en botones y tarjetas
- Parallax en hero section
- Transiciones suaves (0.3s ease)

### Components

#### Header
- Logo (texto estilizado)
- Menú de navegación con links suaves
- Background translúcido con blur
- Estado: normal y con scroll (más opaco)

#### Hero Section
- Imagen de fondo con overlay oscuro
- Título principal animado
- Subtítulo
- Botón CTA "Reservar Cita"
- Efecto de partículas o patrón decorativo

#### Sobre Mí
- Imagen del barbero (circular con borde dorado)
- Texto biográfico
- Años de experiencia
- Badge de certificación

#### Galería (Carrusel)
- Imágenes grandes de trabajos
- Navegación con flechas
- Indicadores de posición
- Auto-play con pause en hover
- Efecto zoom en hover

#### Servicios
- Cards con icono, nombre, descripción y precio
- Grid de 3 columnas desktop
- Hover: elevamiento y borde dorado

#### Testimonios
- Cards de reseñas
- Foto del cliente (circular)
- Nombre y fecha
- Calificación con estrellas
- Slider horizontal

#### Formulario de Contacto
- Campos: Nombre, Email, Teléfono, Mensaje
- Validación visual
- Botón de envío
- Información adicional (ubicación, horarios)

#### Footer
- Logo
- Links rápidos
- Redes sociales con iconos
- Copyright

## 3. Functionality Specification

### Core Features
1. Navegación suave entre secciones
2. Carrusel de imágenes con autoplay
3. Slider de testimonios automático
4. Formulario con validación básica
5. Animaciones scroll-triggered
6. Menú responsive hamburger

### User Interactions
- Click en navegación → scroll suave a sección
- Hover en cards → efectos visuales
- Click en flechas del carrusel → cambia imagen
- Submit formulario → mensaje de éxito
- Click en redes sociales → abre en nueva pestaña

### Data Handling
- Imágenes: importadas localmente (placeholders)
- Testimonios: array de objetos en código
- Formulario: solo validación frontend (sin backend)

## 4. Acceptance Criteria

- [ ] Page carga sin errores
- [ ] Todas las secciones son visibles
- [ ] Navegación funciona correctamente
- [ ] Carrusel de galería avanza automáticamente
- [ ] Slider de testimonios funciona
- [ ] Formulario valida campos requeridos
- [ ] Diseño es responsive en mobile
- [ ] Animaciones son fluidas
- [ ] Colores y tipografía aplican correctamente
