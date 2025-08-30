# 🚀 Manuel Álvarez - Portfolio Personal

Un portafolio personal moderno y responsivo construido con React y Tailwind CSS, diseñado para mostrar habilidades, proyectos y experiencia en desarrollo web.

## ✨ Características

- **🎨 Diseño Moderno**: Interfaz limpia y profesional con gradientes y animaciones
- **📱 Totalmente Responsivo**: Optimizado para dispositivos móviles, tablets y escritorio
- **🌐 Multiidioma**: Soporte completo para Español e Inglés
- **🎯 Navegación Suave**: Scroll suave entre secciones
- **📧 Formulario de Contacto**: Integración con EmailJS para envío de mensajes
- **⚡ Rendimiento Optimizado**: Construido con Vite para carga rápida

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 19** - Biblioteca de JavaScript para interfaces de usuario
- **Tailwind CSS 4** - Framework de CSS utilitario
- **React Icons** - Íconos vectoriales
- **React Scroll** - Navegación suave entre secciones
- **React i18next** - Internacionalización

### Comunicación
- **EmailJS** - Servicio de envío de emails
- **React Leaflet** - Mapas interactivos (preparado para uso)

### Herramientas de Desarrollo
- **Vite** - Herramienta de construcción y desarrollo
- **ESLint** - Linter para JavaScript/React

## 📋 Secciones del Portfolio

1. **🏠 Home** - Presentación principal con CTA
2. **👨‍💻 About** - Información personal detallada con estadísticas
3. **🛠️ Skills** - Habilidades técnicas organizadas por categorías
4. **💼 Work** - Galería de proyectos con descripciones
5. **📞 Contact** - Formulario de contacto e información
6. **🔗 Footer** - Enlaces adicionales y información de contacto

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/malvarezgayral/manuelalvarezs-webportfolio.git

# Navegar al directorio
cd manuelalvarezs-webportfolio

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Configuración de EmailJS
1. Crear cuenta en [EmailJS](https://www.emailjs.com/)
2. Configurar servicio de email
3. Actualizar las credenciales en `src/components/Contact.jsx`:
   ```javascript
   emailjs.sendForm(
     'tu_service_id',
     'tu_template_id', 
     formRef.current,
     'tu_public_key'
   )
   ```

## 🎨 Personalización

### Colores del Tema
Los colores principales se pueden modificar en `tailwind.config.js`:
- **Primary**: `#ec4899` (pink-600)
- **Secondary**: `#22d3ee` (cyan-400)
- **Background**: `#0a192f` (navy blue)
- **Text**: `#8892b0` (gray-blue)

### Contenido
- **Traducciones**: Editar archivos en `src/locales/`
- **Proyectos**: Modificar `src/utils/constants.jsx`
- **Información Personal**: Actualizar componentes individuales

### Imágenes
- Reemplazar `src/assets/manuelprofile.png` con tu foto
- Agregar imágenes de proyectos en `src/assets/workitemsimgs/`

## 📁 Estructura del Proyecto

```
manuelalvarezs-webportfolio/
├── src/
│   ├── components/           # Componentes React
│   │   ├── mobile/          # Componentes para móvil
│   │   └── screen/          # Componentes para pantalla
│   ├── assets/              # Recursos estáticos
│   ├── locales/             # Archivos de traducción
│   │   ├── en/              # Traducciones en inglés
│   │   └── es/              # Traducciones en español
│   ├── utils/               # Utilidades y constantes
│   └── ...
├── public/                  # Archivos públicos
└── ...
```

## 🌟 Características Destacadas

### Responsive Design
- **Mobile First**: Diseñado primero para móviles
- **Breakpoints**: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px)
- **Layout Flexible**: Grid y Flexbox para layouts adaptativos

### Animaciones
- **Hover Effects**: Transiciones suaves en botones y tarjetas
- **Scroll Animations**: Elementos que aparecen al hacer scroll
- **Loading States**: Indicadores de carga elegantes

### Accesibilidad
- **Contraste**: Colores que cumplen estándares WCAG
- **Navigation**: Navegación por teclado
- **Alt Text**: Descripciones de imágenes
- **Focus States**: Estados de foco visibles

## 📦 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo

# Construcción
npm run build        # Construir para producción
npm run preview      # Previsualizar build de producción

# Linting
npm run lint         # Ejecutar ESLint
```

## 🚀 Despliegue

### Netlify/Vercel
1. Conectar repositorio de GitHub
2. Comando de build: `npm run build`
3. Directorio de salida: `dist`

### GitHub Pages
```bash
npm run build
# Subir contenido de dist/ a rama gh-pages
```

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más información.

## 📞 Contacto

**Manuel Álvarez**
- 💼 LinkedIn: [manuelalvarezgayral](https://www.linkedin.com/in/manuelalvarezgayral/)
- 🐙 GitHub: [malvarezgayral](https://github.com/malvarezgayral)
- 📧 Email: dsimonel@gmail.com

## 🙏 Agradecimientos

- **React Team** por la excelente biblioteca
- **Tailwind Labs** por el increíble framework CSS
- **Vite Team** por la herramienta de desarrollo ultrarrápida
- **Unsplash** por las imágenes de alta calidad

---
⭐ ¡No olvides dar una estrella al proyecto si te ha sido útil!
