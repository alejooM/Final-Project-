# CornerSec - Sitio Web Estático HTML

Sitio web profesional para formación y servicios de ethical hacking. Desarrollado como sitio estático HTML/CSS/JavaScript.

## 🎨 Características

- **Diseño profesional** con paleta de colores hacker (negro #0b0b0b, blanco #ffffff, verde terminal #00ff7f)
- **Efectos visuales**: Matrix background, typewriter, glitch en hover
- **Responsive**: Optimizado para desktop, tablet y móvil
- **Accesible**: ARIA labels, contraste adecuado, respeta preferencias de movimiento reducido
- **Multi-página**: Home, Cursos, Labs, Servicios, Blog, Contacto, Login, Dashboard
- **Formularios validados**: Validación cliente con mensajes de error claros
- **SEO optimizado**: Meta tags, OpenGraph, keywords

## 📁 Estructura del Proyecto

```
cornersec/
├── index.html              # Página principal
├── cursos.html             # Página de cursos
├── labs.html               # Página de laboratorios
├── servicios.html          # Página de servicios
├── contacto.html           # Formulario de contacto
├── blog.html               # Listado de blog
├── login.html              # Página de login
├── dashboard.html          # Área privada
├── css/
│   ├── styles.css          # Estilos principales
│   └── pages.css           # Estilos de páginas
└── js/
    ├── matrix.js           # Efecto matrix
    ├── typewriter.js       # Efecto typewriter
    ├── menu.js             # Menú responsive
    └── contact-form.js     # Validación formulario
```

## 🚀 Uso

### Opción 1: Abrir directamente

Simplemente abre `index.html` en tu navegador. Algunas funcionalidades pueden requerir un servidor local.

### Opción 2: Servidor local simple

**Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Node.js (http-server):**
```bash
npx http-server -p 8000
```

**PHP:**
```bash
php -S localhost:8000
```

Luego abre `http://localhost:8000` en tu navegador.

## 📦 Deploy

### Netlify

1. Arrastra la carpeta del proyecto a [netlify.com/drop](https://app.netlify.com/drop)
2. O conecta tu repositorio GitHub

### Vercel

1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel` en la carpeta del proyecto

### GitHub Pages

1. Sube los archivos a un repositorio GitHub
2. Ve a Settings > Pages
3. Selecciona la rama main y la carpeta raíz
4. Tu sitio estará en `https://tuusuario.github.io/repositorio`

### Otros servicios

Cualquier servicio de hosting estático funcionará:
- Surge.sh
- Firebase Hosting
- AWS S3 + CloudFront
- Azure Static Web Apps

## 🔧 Personalización

### Cambiar colores

Edita las variables CSS en `css/styles.css`:

```css
:root {
  --color-bg: #0b0b0b;
  --color-text-primary: #ffffff;
  --color-accent: #00ff7f;
  --color-card-bg: #ffffff;
  --color-card-border: #0b0b0b;
}
```

### Desactivar efecto Matrix

El efecto matrix se puede desactivar desde el botón en la esquina inferior derecha, o edita `index.html` y elimina las líneas del canvas y el script `matrix.js`.

### Agregar más páginas

1. Crea un nuevo archivo HTML (ej: `nueva-pagina.html`)
2. Copia la estructura de header y footer de otra página
3. Agrega el enlace en el menú de navegación

## 📝 Notas

- Los formularios guardan datos en `localStorage` (placeholder para backend)
- Para producción, conecta los formularios a un backend real
- Las contraseñas deben hashearse en el servidor (nunca en cliente)
- Reemplaza los placeholders de email y contacto

## 🔒 Seguridad

- Todos los servicios requieren autorización expresa
- El contenido técnico se orienta a entornos controlados
- No se incluyen instrucciones para atacar sistemas reales

## 📄 Licencia

Este proyecto es un ejemplo/template. Ajusta según tus necesidades.

---

**Importante:** Este sitio está diseñado para promover la práctica ética y legal del ethical hacking. Todos los servicios se realizan con autorización expresa y contrato.

