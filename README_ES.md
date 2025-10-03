# 🎬 StreamVibe+

![StreamVibe+](https://img.shields.io/badge/StreamVibe+-Platform-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-4-green)
![Axios](https://img.shields.io/badge/Axios-HTTP-yellow)

![Hero Image](img/Hero_img.png)

**🚀 [Demo en Vivo](https://frannkk-1994.github.io/streamvibe-plus/)**  
**📂 [Repositorio GitHub](https://github.com/Frannkk-1994/streamvibe-plus)**

Una plataforma de streaming profesional y pixel-perfect construida con tecnologías web modernas. Este proyecto demuestra habilidades avanzadas de desarrollo en React con enfoque en experiencia de usuario, rendimiento y diseño responsivo.

## 📝 Idiomas Disponibles
- [README en Inglés](./README.md)
- [README en Español](./README_ES.md) (este archivo)

## ✨ Características

### 🎯 Plataforma de Streaming Completa
- **Página Principal**: Sección hero con contenido destacado y llamada a la acción
- **Películas**: Navegar, filtrar por género y buscar películas
- **Búsqueda en Tiempo Real**: Búsqueda instantánea con enrutamiento y resultados
- **Reproductor de Video**: Ver trailers reales de YouTube con soporte para múltiples videos
- **Autenticación de Usuario**: Formularios completos de inicio de sesión/registro con validación
- **Páginas de Detalle**: Páginas ricas de detalles de películas con reparto, trailers y contenido similar

### 🎥 Características Avanzadas de Video
- **Integración de Trailers de YouTube**: Trailers reales desde la API de TMDB
- **Soporte para Múltiples Videos**: Navegar diferentes trailers y teasers
- **Botones de Reproducción Superpuestos**: Reproducir al pasar el mouse (escritorio), siempre visible (móvil)
- **Contenido Relacionado**: Muestra películas similares en el reproductor de video
- **Reproductor de Video Responsivo**: Optimizado para todos los tamaños de pantalla

### 📱 Diseño Responsivo
- **Escritorio**: Navegación completa con efectos hover
- **Tableta**: Layout optimizado para pantallas medianas
- **Móvil**: Interfaz amigable al tacto
- **Adaptativo**: Transiciones suaves entre puntos de quiebre

### 🎨 UI/UX Moderno
- **Colores de Marca StreamVibe+**: Esquema de colores personalizado
- **Animaciones Suaves**: Transiciones potenciadas por CSS
- **Estados de Carga**: Indicadores de carga
- **Elementos Interactivos**: Efectos hover, micro-interacciones

### 🚀 Excelencia Técnica
- **React 18**: Características y patrones más recientes de React
- **Vite**: Desarrollo y builds ultrarrápidos
- **Axios**: Cliente HTTP para llamadas API
- **Listo para Producción**: Builds optimizados

## 🛠️ Stack Tecnológico

- **Framework Frontend**: React 18
- **Herramienta de Build**: Vite
- **Cliente HTTP**: Axios
- **API**: The Movie Database (TMDB)
- **Video**: YouTube Embed API

## 🚦 Comenzando

### Prerequisitos

- Node.js (v16 o superior)
- npm o yarn
- Clave API de TMDB (gratis en [themoviedb.org](https://www.themoviedb.org/settings/api))

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/Frannkk-1994/streamvibe-plus.git
   cd streamvibe-plus
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   Navega a `http://localhost:3000`

### Build de Producción

```bash
# Build para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
streamvibe-plus/
├── img/                      # Assets de imágenes
│   └── Hero_img.png         # Imagen hero para README
├── public/                   # Assets públicos estáticos
├── src/                      # Código fuente
│   ├── components/          # Componentes UI reutilizables
│   │   ├── AuthModal/       # Modal de autenticación
│   │   │   ├── AuthModal.jsx
│   │   │   └── AuthModal.module.css
│   │   ├── ContentRow/      # Filas de contenido de películas
│   │   │   ├── ContentRow.jsx
│   │   │   └── ContentRow.module.css
│   │   ├── Header/          # Header de navegación
│   │   │   ├── Header.jsx
│   │   │   └── Header.module.css
│   │   ├── HeroSection/     # Sección hero banner
│   │   │   ├── HeroSection.jsx
│   │   │   └── HeroSection.module.css
│   │   ├── MovieCard/       # Tarjetas individuales de películas
│   │   │   ├── MovieCard.jsx
│   │   │   └── MovieCard.module.css
│   │   ├── SearchModal/     # Funcionalidad de búsqueda
│   │   │   ├── SearchModal.jsx
│   │   │   └── SearchModal.module.css
│   │   └── VideoPlayer/     # Componente reproductor de video
│   │       ├── VideoPlayer.jsx
│   │       └── VideoPlayer.module.css
│   ├── pages/               # Componentes a nivel de página
│   │   ├── CategoryPage/    # Página de navegación por categorías
│   │   │   ├── CategoryPage.jsx
│   │   │   └── CategoryPage.module.css
│   │   ├── DebugPage/       # Página de información de debug
│   │   │   ├── DebugPage.jsx
│   │   │   └── DebugPage.module.css
│   │   └── TestPage/        # Página de testing de API
│   │       ├── TestPage.jsx
│   │       └── TestPage.module.css
│   ├── utils/               # Funciones utilitarias
│   │   └── api.js          # Configuración y llamadas API
│   ├── constants/           # Constantes de la aplicación
│   │   └── config.js       # Claves API y configuración
│   ├── App.jsx             # Componente principal de la aplicación
│   ├── main.jsx            # Punto de entrada de la aplicación
│   └── index.css           # Estilos globales
├── package.json            # Dependencias del proyecto
├── vite.config.js          # Configuración de Vite
├── README.md               # Documentación del proyecto (Inglés)
└── README_ES.md            # Documentación del proyecto (Español)
```

## 🎨 Sistema de Diseño

### Paleta de Colores
- **Primario**: `#007bff` (Azul StreamVibe)
- **Secundario**: `#0056b3` (Azul Oscuro)
- **Fondo**: `#0a0a0a` (Negro)
- **Superficie**: `#1a1a1a` (Gris Oscuro)
- **Texto**: `#ffffff` (Blanco)

### Tipografía
- **Familia de Fuente**: Inter
- **Encabezados**: Peso 700-900
- **Cuerpo**: Peso 400-500

## 📄 Licencia

Este proyecto es para propósitos educativos y de demostración únicamente. No está afiliado, respaldado por, o conectado con ninguna plataforma de streaming mayor.

## 🤝 Contribuciones

¡Las contribuciones, issues y solicitudes de características son bienvenidas! Siéntete libre de revisar la [página de issues](https://github.com/Frannkk-1994/streamvibe-plus/issues).

## 📧 Contacto

**Frank** - [@Frannkk-1994](https://github.com/Frannkk-1994)

**Link del Proyecto**: [https://github.com/Frannkk-1994/streamvibe-plus](https://github.com/Frannkk-1994/streamvibe-plus)

---

**Construido con ❤️ como demostración de prácticas modernas de desarrollo en React**

### Muestra tu apoyo

¡Dale una ⭐️ si este proyecto te ayudó!