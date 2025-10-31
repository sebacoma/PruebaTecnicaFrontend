# Amplifica Frontend - React + Vite

## 📋 Descripción

Frontend moderno desarrollado en **React + Vite** para consumir la API de Amplifica. Proporciona una interfaz completa para la gestión de productos, pedidos y cotización de envíos.

### ✨ Características Principales

- ✅ **Dashboard** con resumen general del sistema
- ✅ **Gestión de Productos** con CRUD completo y modales
- ✅ **Sistema de Pedidos** con creación y visualización de detalles
- ✅ **Cotización de Envíos** integrada con API externa
- ✅ **Navegación fluida** con React Router
- ✅ **Interfaz moderna** con componentes personalizados
- ✅ **Responsive Design** adaptable a diferentes dispositivos

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm o yarn
- API Backend funcionando (puerto 8000)

### Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/sebacoma/PruebaTecnicaFrontend.git
cd PruebaTecnicaFrontend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar la URL de la API**
   
   El frontend está configurado para conectarse a `http://localhost:8000` por defecto. Si tu API está en otra URL, puedes modificar el archivo `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8000'; // Cambia aquí si es necesario
```

4. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

5. **Acceder a la aplicación**
   - Frontend: http://localhost:5173 (o el puerto que asigne Vite)

## 📚 Funcionalidades

### 🏪 Dashboard
- Vista general del sistema
- Navegación rápida a todas las secciones
- Diseño limpio y moderno

### 📦 Gestión de Productos
- **Listar productos** con información detallada
- **Crear productos** con validación de campos
- **Editar productos** con modal intuitivo
- **Eliminar productos** con confirmación
- **Campos soportados**: nombre, precio, peso, dimensiones, stock

### 📋 Sistema de Pedidos
- **Listar pedidos** con totales y fechas
- **Crear pedidos** seleccionando productos existentes
- **Ver detalles** de pedidos con productos incluidos
- **Eliminar pedidos** con confirmación
- **Cálculo automático** de totales

### 🚚 Cotización de Envíos
- **Seleccionar comuna** para entrega
- **Agregar productos** desde la base de datos o personalizados
- **Obtener cotizaciones** de múltiples transportistas
- **Interfaz clara** para comparar precios

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18**: Biblioteca de interfaces de usuario
- **Vite**: Bundler rápido y moderno
- **React Router**: Navegación entre páginas
- **Axios**: Cliente HTTP para API calls
- **Heroicons**: Iconografía moderna
- **CSS Custom**: Estilos personalizados sin frameworks pesados

### Arquitectura
- **Component-Based**: Componentes reutilizables
- **Service Layer**: Capa de servicios para API
- **Custom Hooks**: Lógica reutilizable
- **Modal System**: Sistema de modales consistente

## 📁 Estructura del Proyecto

```
amplifica-frontend/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx          # Barra de navegación
│   ├── pages/
│   │   ├── Dashboard.jsx       # Página principal
│   │   ├── Products.jsx        # Gestión de productos
│   │   ├── Orders.jsx          # Sistema de pedidos
│   │   └── Shipping.jsx        # Cotización de envíos
│   ├── services/
│   │   └── api.js              # Servicios para consumir API
│   ├── App.jsx                 # Componente raíz
│   ├── App.css                 # Estilos globales
│   └── main.jsx               # Punto de entrada
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Configuración de la API

### Endpoints Consumidos

El frontend consume los siguientes endpoints de la API:

```javascript
// Productos
GET    /api/v1/products           # Listar productos
POST   /api/v1/products           # Crear producto
PUT    /api/v1/products/{id}      # Actualizar producto
DELETE /api/v1/products/{id}      # Eliminar producto

// Pedidos
GET    /api/v1/orders             # Listar pedidos
POST   /api/v1/orders             # Crear pedido
GET    /api/v1/orders/{id}        # Ver pedido
DELETE /api/v1/orders/{id}        # Eliminar pedido

// Cotización
POST   /api/v1/cotizar-envio      # Cotizar envío
```

### CORS Configuration

Asegúrate de que tu API tenga CORS configurado para permitir requests desde `http://localhost:5173`:

```php
// En tu API Laravel - config/cors.php
'allowed_origins' => ['*'], // o ['http://localhost:5173']
```

## 🧪 Comandos Disponibles

```bash
# Desarrollo
npm run dev              # Servidor de desarrollo

# Producción
npm run build           # Build para producción
npm run preview         # Preview del build

# Linting
npm run lint            # Verificar código
```

## 🚀 Despliegue

### Build para Producción

```bash
npm run build
```

El build generará los archivos en la carpeta `dist/` listos para servir desde cualquier servidor web estático.

## 📱 Responsive Design

El frontend está optimizado para:
- ✅ **Desktop** (1024px+)
- ✅ **Tablet** (768px - 1023px)  
- ✅ **Mobile** (320px - 767px)

---

**✨ Desarrollado como complemento del Test Técnico de Amplifica**  
**🚀 Tecnologías:** React 18, Vite, React Router, Axios  
**📱 Responsive:** Desktop, Tablet, Mobile  
**🔗 API Backend:** [Repositorio API](https://github.com/sebacoma/PruebaTecnica)
