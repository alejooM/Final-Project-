# CornerSec - Sitio Web Profesional

Sitio web profesional para formación y servicios de ethical hacking. Desarrollado con Next.js 14, TypeScript y estilos CSS Modules.

## 🎨 Características

- **Diseño profesional** con paleta de colores hacker (negro #0b0b0b, blanco #ffffff, verde terminal #00ff7f)
- **Efectos visuales**: Matrix background, typewriter, glitch en hover
- **Responsive**: Optimizado para desktop, tablet y móvil
- **Accesible**: ARIA labels, contraste adecuado, respeta preferencias de movimiento reducido
- **Multi-página**: Home, Cursos, Labs, Servicios, Blog, Contacto, Login, Dashboard
- **Formularios validados**: Validación cliente con mensajes de error claros
- **SEO optimizado**: Meta tags, OpenGraph, keywords

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn

## 🚀 Instalación y Ejecución Local

1. **Instalar dependencias:**
```bash
npm install
```

2. **Ejecutar en modo desarrollo:**
```bash
npm run dev
```

3. **Abrir en el navegador:**
```
http://localhost:3000
```

## 🏗️ Build para Producción

```bash
npm run build
npm start
```

## 📦 Deploy

### Vercel (Recomendado)

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

O conecta tu repositorio GitHub directamente en [vercel.com](https://vercel.com)

### Netlify

1. Instala Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build y deploy:
```bash
npm run build
netlify deploy --prod
```

O arrastra la carpeta `.next` a [netlify.com](https://netlify.com)

## 🔧 Configuración de Placeholders

### Pagos (Stripe/PayPal)

Los formularios de compra actualmente son placeholders. Para integrar pagos reales:

1. **Stripe:**
   - Crea una cuenta en [stripe.com](https://stripe.com)
   - Instala: `npm install @stripe/stripe-js @stripe/react-stripe-js`
   - Configura las variables de entorno en `.env.local`:
     ```
     NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
     STRIPE_SECRET_KEY=sk_test_...
     ```
   - Reemplaza los placeholders en `/app/cursos/[id]/page.tsx`

2. **PayPal:**
   - Crea una cuenta en [paypal.com](https://paypal.com)
   - Instala: `npm install @paypal/react-paypal-js`
   - Configura las credenciales en `.env.local`
   - Integra en los componentes de pago

### Email

Para enviar emails reales desde el formulario de contacto:

1. **Resend (Recomendado):**
   - Crea cuenta en [resend.com](https://resend.com)
   - Instala: `npm install resend`
   - Configura API key en `.env.local`:
     ```
     RESEND_API_KEY=re_...
     ```
   - Crea API route en `/app/api/contact/route.ts`

2. **Nodemailer:**
   - Instala: `npm install nodemailer`
   - Configura SMTP en `.env.local`
   - Crea API route para manejar envíos

### Backend y Base de Datos

Actualmente los datos se guardan en `localStorage` (solo cliente). Para producción:

1. **Base de datos:**
   - Opciones: PostgreSQL, MongoDB, Supabase, Firebase
   - Instala el cliente correspondiente
   - Crea modelos/schemas para usuarios, cursos, solicitudes

2. **Autenticación:**
   - Opciones: NextAuth.js, Clerk, Auth0
   - Implementa hashing de contraseñas con bcrypt o Argon2
   - **NUNCA** almacenes contraseñas en texto plano

3. **API Routes:**
   - Crea endpoints en `/app/api/` para:
     - Login/registro
     - Gestión de cursos
     - Solicitudes de pentest
     - Facturas

## 🔒 Seguridad

### Headers de Seguridad (CSP, CORS)

Crea un archivo `middleware.ts` en la raíz:

```typescript
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  
  // Content Security Policy
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
  )
  
  // CORS
  response.headers.set('Access-Control-Allow-Origin', 'https://tudominio.com')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE')
  
  return response
}
```

### HTTPS

Asegúrate de usar HTTPS en producción. Vercel y Netlify lo proporcionan automáticamente.

## 📁 Estructura del Proyecto

```
cornersec/
├── app/                    # App Router de Next.js
│   ├── blog/              # Páginas del blog
│   ├── contacto/          # Formulario de contacto
│   ├── cursos/            # Páginas de cursos
│   ├── dashboard/         # Área privada
│   ├── labs/              # Página de laboratorios
│   ├── login/             # Página de login
│   ├── servicios/         # Página de servicios
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Home
│   └── globals.css        # Estilos globales
├── components/            # Componentes reutilizables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   ├── MatrixBackground.tsx
│   └── Typewriter.tsx
├── public/                # Archivos estáticos
└── package.json
```

## 🎯 Funcionalidades Implementadas

- ✅ Home con hero, efecto matrix y typewriter
- ✅ Página de cursos con 3 ejemplos
- ✅ Página de Labs/Dojo con guías
- ✅ Página de servicios con paquetes
- ✅ Formulario de contacto completo con validación
- ✅ Blog con posts de ejemplo
- ✅ Login y Dashboard (UI completa)
- ✅ Contrato de ejemplo descargable
- ✅ Footer con enlaces legales
- ✅ Responsive design
- ✅ Accesibilidad básica

## 📝 TODOs para Completar el Sitio

Ver archivo `TODOS.md` para la lista completa de tareas pendientes.

## 📄 Licencia

Este proyecto es un ejemplo/template. Ajusta según tus necesidades.

## 🤝 Soporte

Para preguntas o soporte, contacta: contacto@cornersec.com

---

**Importante:** Este sitio está diseñado para promover la práctica ética y legal del ethical hacking. Todos los servicios se realizan con autorización expresa y contrato.

