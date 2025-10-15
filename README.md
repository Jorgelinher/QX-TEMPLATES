# 🌐 QX Plantillas Inteligentes

Ecommerce moderno para vender plantillas empresariales inteligentes en Excel, Power BI y Google Sheets.

## 🚀 Características

- **Frontend Moderno**: Next.js 14 con App Router, TailwindCSS y Framer Motion
- **Autenticación**: Clerk para gestión de usuarios
- **Pagos**: Integración completa con Stripe
- **Responsive**: Diseño adaptativo para todos los dispositivos
- **SEO Optimizado**: Meta tags dinámicos y estructura semántica

## 🛠️ Tecnologías

### Frontend
- Next.js 14 (App Router)
- React 18
- TailwindCSS
- Framer Motion
- React Icons
- Lucide React

### Backend & Servicios
- Clerk (Autenticación)
- Stripe (Pagos)
- MongoDB (Base de datos)
- Node.js (APIs)

### Herramientas
- ESLint
- PostCSS
- Autoprefixer

## 📦 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd qx-plantillas-inteligentes
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp env.example .env.local
   ```
   
   Editar `.env.local` con tus credenciales:
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   
   # Stripe Payment
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   
   # Database
   MONGODB_URI=mongodb://localhost:27017/qx-plantillas
   
   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

## 🏗️ Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── api/               # API Routes
│   ├── checkout/          # Páginas de checkout
│   ├── dashboard/         # Dashboard de usuario
│   ├── templates/         # Páginas de plantillas
│   └── globals.css        # Estilos globales
├── components/            # Componentes reutilizables
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── TemplateCard.jsx
│   └── ...
├── context/              # Contextos de React
│   └── CartContext.jsx
├── data/                 # Datos mock
│   └── mockData.js
├── lib/                  # Utilidades y configuraciones
│   └── stripe.js
└── utils/                # Funciones utilitarias
    └── formatPrice.js
```

## 🎨 Componentes Principales

### Páginas
- **Home** (`/`): Landing page con hero, testimonios y CTA
- **Templates** (`/templates`): Catálogo de plantillas con filtros
- **Template Detail** (`/templates/[id]`): Página individual de plantilla
- **About** (`/about`): Información sobre la empresa
- **Contact** (`/contact`): Formulario de contacto
- **Dashboard** (`/dashboard`): Panel de usuario
- **Checkout** (`/checkout`): Proceso de compra
- **Success** (`/checkout/success`): Confirmación de pago

### Componentes
- **Navbar**: Navegación principal con carrito
- **Footer**: Información de la empresa y enlaces
- **HeroSection**: Sección principal con animaciones
- **TemplateCard**: Tarjeta de plantilla con acciones
- **TemplateGrid**: Grid de plantillas con filtros
- **Testimonials**: Testimonios de clientes
- **CTASection**: Llamadas a la acción

## 💳 Integración de Pagos

### Stripe Checkout
```javascript
// Crear sesión de checkout
const response = await fetch('/api/checkout', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ items, customerEmail })
})
```

### Webhook de Stripe
- Endpoint: `/api/webhook`
- Maneja eventos de pago exitoso
- Actualiza estado de órdenes
- Envía emails de confirmación

## 🔐 Autenticación

### Clerk
- Configuración en `src/middleware.js`
- Rutas públicas y protegidas
- Componentes de sign-in/sign-up
- Protección de dashboard

## 🎯 Funcionalidades

### Carrito de Compras
- Context API para estado global
- Persistencia en localStorage
- Agregar/remover productos
- Actualizar cantidades

### Dashboard de Usuario
- Historial de compras
- Descargas de plantillas
- Gestión de perfil
- Configuraciones

### Sistema de Plantillas
- Catálogo con filtros
- Búsqueda por texto
- Categorización (Excel, Power BI, Google Sheets)
- Páginas de detalle

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conectar repositorio a Vercel
2. Configurar variables de entorno
3. Despliegue automático

### Variables de Entorno en Vercel
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
MONGODB_URI
NEXT_PUBLIC_APP_URL
```

## 📱 Responsive Design

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm, md, lg, xl
- **Grid System**: CSS Grid y Flexbox
- **Typography**: Escalas responsivas

## 🎨 Sistema de Diseño

### Colores
- **Primary**: #004AAD (Azul QX)
- **Secondary**: #F8C300 (Dorado)
- **Gray**: Escala de grises para textos
- **Success**: Verde para confirmaciones
- **Error**: Rojo para errores

### Tipografía
- **Display**: Poppins (títulos)
- **Body**: Inter (texto)

### Componentes
- **Botones**: Primary, Secondary, Outline
- **Cards**: Con sombras y hover effects
- **Forms**: Inputs estilizados
- **Navigation**: Sticky navbar

## 🔧 Scripts Disponibles

```bash
npm run dev          # Desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linting
```

## 📊 Datos Mock

El proyecto incluye datos de ejemplo en `src/data/mockData.js`:
- 6 plantillas de ejemplo
- Categorías (Excel, Power BI, Google Sheets)
- Testimonios de clientes
- Posts de blog

## 🛡️ Seguridad

- **Autenticación**: Clerk con JWT
- **Pagos**: Stripe con PCI compliance
- **HTTPS**: Obligatorio en producción
- **CORS**: Configurado para APIs
- **Sanitización**: Inputs validados

## 📈 SEO

- **Meta Tags**: Dinámicos por página
- **Open Graph**: Para redes sociales
- **Sitemap**: Generación automática
- **Robots.txt**: Configurado
- **Structured Data**: JSON-LD

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Soporte

- **Email**: soporte@qxplantillas.com
- **WhatsApp**: +51 999 999 999
- **Documentación**: [docs.qxplantillas.com](https://docs.qxplantillas.com)

---

**Desarrollado con ❤️ por el equipo de QX Plantillas Inteligentes**
