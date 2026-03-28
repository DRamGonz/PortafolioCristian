# Portafolio Barbería - Guía para替换图片

## Índice
1. [Cómo agregar tus propias imágenes](#1-c%C3%B3mo-agregar-tus-propias-im%C3%A1genes)
2. [Cómo actualizar las rutas de imágenes en App.jsx](#2-c%C3%B3mo-actualizar-las-rutas-de-im%C3%A1genes-en-appjsx)
3. [URLs de imágenes placeholder actuales](#3-urls-de-im%C3%A1genes-placeholder-actuales)
4. [Cómo ejecutar el proyecto](#4-c%C3%B3mo-ejecutar-el-proyecto)
5. [Sugerencia: Crear un archivo de configuración](#5-sugerencia-crear-un-archivo-de-configuraci%C3%B3n)

---

## 1. Cómo agregar tus propias imágenes

### Opción A: Usar la carpeta public/images (Recomendado)

1. Coloca tus imágenes en la carpeta:
   ```
   portafolio-barberia/public/images/
   ```

2. Formatos recomendados: **JPG** o **PNG**
3. Nombres sugeridos para las imágenes:
   - `hero.jpg` - Imagen principal (hero)
   - `about.jpg` - Imagen "Sobre Mí"
   - `gallery-1.jpg`, `gallery-2.jpg`, etc. - Imágenes de galería
   - `testimonial-1.jpg`, etc. - Fotos de clientes

### Opción B: Usar URLs externas

Puedes usar cualquier URL de imagen (Unsplash, imgbb, etc.) directamente en el código.

---

## 2. Cómo actualizar las rutas de imágenes en App.jsx

El archivo principal está en: `src/App.jsx`

### Imágenes de la Galería

Busca el array `galleryImages` (línea 19-26):

```jsx
const galleryImages = [
  '/src/assets/hero.png',
  '/src/assets/hero.png',
  '/src/assets/hero.png',
  '/src/assets/hero.png',
  '/src/assets/hero.png',
  '/src/assets/hero.png',
];
```

**Cambia las rutas así:**

```jsx
const galleryImages = [
  '/images/gallery-1.jpg',
  '/images/gallery-2.jpg',
  '/images/gallery-3.jpg',
  '/images/gallery-4.jpg',
  '/images/gallery-5.jpg',
  '/images/gallery-6.jpg',
];
```

### Imagen de "Sobre Mí"

Busca la función `About` (línea 286):

```jsx
<img src="/src/assets/hero.png" alt="Barbero profesional" />
```

**Cámbialo a:**

```jsx
<img src="/images/about.jpg" alt="Barbero profesional" />
```

### Imágenes de Testimonios

Busca el array `testimonials` (líneas 37-42):

```jsx
const testimonials = [
  { id: 1, name: 'Carlos Martínez', date: '15/03/2024', rating: 5, text: '...', image: '/src/assets/hero.png' },
  { id: 2, name: 'Roberto Sánchez', date: '10/03/2024', rating: 5, text: '...', image: '/src/assets/hero.png' },
  // ...
];
```

**Cámbialo a:**

```jsx
const testimonials = [
  { id: 1, name: 'Carlos Martínez', date: '15/03/2024', rating: 5, text: '...', image: '/images/testimonial-1.jpg' },
  { id: 2, name: 'Roberto Sánchez', date: '10/03/2024', rating: 5, text: '...', image: '/images/testimonial-2.jpg' },
  // ...
];
```

---

## 3. URLs de imágenes placeholder actuales

Actualmente el proyecto usa una imagen local placeholder:

| Sección | Ruta actual |
|---------|-------------|
| Galería | `/src/assets/hero.png` (repetida 6 veces) |
| Sobre Mí | `/src/assets/hero.png` |
| Testimonios | `/src/assets/hero.png` (4 veces) |

**Nota:** El proyecto actualmente NO usa imágenes de Unsplash. Si deseas agregar imágenes de Unsplash, puedes usar URLs como:

```jsx
const galleryImages = [
  'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800',
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800',
  'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800',
  // ...
];
```

---

## 4. Cómo ejecutar el proyecto

### Prerequisites
- Node.js instalado
- npm o yarn

### Comandos

```bash
# Navegar al directorio del proyecto
cd portafolio-barberia

# Instalar dependencias (solo la primera vez)
npm install

# Ejecutar el proyecto en modo desarrollo
npm run dev
```

El proyecto se abrirá en: **http://localhost:5173**

### Otros comandos útiles

```bash
# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview
```

---

## 5. Sugerencia: Crear un archivo de configuración

Para facilitar el cambio de imágenes sin modificar el código, crea un archivo `src/images.js`:

```jsx
// src/images.js

export const images = {
  hero: '/images/hero.jpg',
  about: '/images/about.jpg',
  
  gallery: [
    '/images/gallery-1.jpg',
    '/images/gallery-2.jpg',
    '/images/gallery-3.jpg',
    '/images/gallery-4.jpg',
    '/images/gallery-5.jpg',
    '/images/gallery-6.jpg',
  ],
  
  testimonials: [
    { name: 'Carlos Martínez', image: '/images/testimonial-1.jpg' },
    { name: 'Roberto Sánchez', image: '/images/testimonial-2.jpg' },
    { name: 'Miguel Torres', image: '/images/testimonial-3.jpg' },
    { name: 'José Luis García', image: '/images/testimonial-4.jpg' },
  ],
};
```

Luego en `App.jsx`, importa y usa:

```jsx
import { images } from './images';

// En galleryImages:
const galleryImages = images.gallery;

// En testimonials:
const testimonials = images.testimonials.map((t, i) => ({
  id: i + 1,
  name: t.name,
  date: '01/01/2024',
  rating: 5,
  text: 'Excelente servicio',
  image: t.image,
}));

// En About:
<img src={images.about} alt="Barbero profesional" />
```

Así solo necesitas cambiar las rutas en `images.js` cuando quieras actualizar las imágenes.

---

## Tips adicionales

- **Tamaño recomendado**: 1200x800 px para galería y hero
- **Optimización**: Comprime tus imágenes antes de subirlas (usa JPEG a 80% de calidad)
- **Imágenes responsive**: El CSS ajustará las imágenes automáticamente
- **Imágenes de testimonial**: Se muestran en círculo, usa imágenes cuadradas o circulares

¡Listo! Ahora puedes personalizar las imágenes de tu portafolio de barbería.
